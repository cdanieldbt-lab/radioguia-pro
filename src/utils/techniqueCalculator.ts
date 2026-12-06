import {
  BodyHabitus,
  CalculatedTechnique,
  CustomCalibration,
  RadiographicProjection,
  XRayEquipment,
} from '../types/radiology';

export const HABITUS_META: Record<
  BodyHabitus,
  {
    label: string;
    shortLabel: string;
    description: string;
    kvDelta: number;
    masFactor: number;
  }
> = {
  pediatrico: {
    label: 'Pediátrico',
    shortLabel: 'Ped.',
    description: 'Niño / menor espesor corporal (< 12 años)',
    kvDelta: -10,
    masFactor: 0.45,
  },
  delgado: {
    label: 'Asténico / Delgado',
    shortLabel: 'Delgado',
    description: 'Complexión fina, menor tejido blando',
    kvDelta: -5,
    masFactor: 0.72,
  },
  estandar: {
    label: 'Normolíneo / Estándar',
    shortLabel: 'Estándar',
    description: 'Adulto promedio (~70 kg)',
    kvDelta: 0,
    masFactor: 1.0,
  },
  sobrepeso: {
    label: 'Robusto / Sobrepeso',
    shortLabel: 'Robusto',
    description: 'Mayor masa muscular o tejido adiposo',
    kvDelta: 5,
    masFactor: 1.22,
  },
  obeso: {
    label: 'Hiperesténico / Obeso',
    shortLabel: 'Obeso',
    description: 'Gran espesor toracoabdominal (> 95 kg)',
    kvDelta: 9,
    masFactor: 1.45,
  },
};

/** Redondea mAs a pasos realistas de consolas de rayos X (escala fina Shimadzu/DR) */
export function roundRealisticMas(value: number): number {
  if (value < 1) return Math.max(0.3, Math.round(value * 10) / 10);
  if (value < 10) return Math.round(value * 10) / 10;
  if (value < 25) return Math.round(value * 2) / 2;
  return Math.round(value);
}

export function calculateTechnique(
  projection: RadiographicProjection,
  equipment: XRayEquipment,
  habitus: BodyHabitus,
  calibration?: CustomCalibration
): CalculatedTechnique {
  const habitusInfo = HABITUS_META[habitus];
  const calKv = calibration?.kvOffsetDelta ?? 0;
  const calMas = calibration?.masMultiplierFactor ?? 1;

  // 1. Verificar si el equipo tiene calibración específica directa para esta proyección (ej. Shimadzu MobileArt Plus)
  const override = equipment.calibrationOverrides?.[projection.id];
  if (override) {
    const rawKv = override.baseKvStandard + habitusInfo.kvDelta + calKv;
    const rawMas = override.baseMasStandard * habitusInfo.masFactor * calMas;

    const clampedKv = Math.min(
      equipment.kvRange[1],
      Math.max(equipment.kvRange[0], Math.round(rawKv))
    );
    const clampedMas = Math.min(
      equipment.masRange[1],
      Math.max(equipment.masRange[0], roundRealisticMas(rawMas))
    );

    const isCalibratedAnchor =
      equipment.id === 'shimadzu-mobileart-plus-personal' &&
      (projection.id === 'torax-pa' || projection.id === 'torax-ap-portatil') &&
      habitus === 'obeso' &&
      calKv === 0 &&
      Math.abs(calMas - 1) < 0.01;

    return {
      kvp: clampedKv,
      mas: clampedMas,
      sidCm: override.sidCm ?? projection.referenceTechnique.portableSidCm ?? projection.referenceTechnique.sidCm,
      gridRecommendation: override.gridNote ?? equipment.gridRatio,
      focalSpot: projection.referenceTechnique.focalSpot,
      eiTarget: equipment.eiTarget,
      sharpnessAdvice: equipment.sharpnessTip,
      isCalibratedAnchor,
    };
  }

  // 2. Cálculo físico general por perfil de proyección y equipo
  let baseKv = projection.referenceTechnique.kvp;
  let baseMas = projection.referenceTechnique.mas;
  let sidCm = projection.referenceTechnique.sidCm;
  let gridRecommendation = projection.referenceTechnique.useGridInFixedRoom
    ? equipment.hasBucky
      ? `Con rejilla / ${equipment.gridRatio}`
      : 'Sin Bucky físico (usar rejilla acoplable o Virtual Grid en espesor >12 cm)'
    : 'Sin rejilla (directo sobre receptor / mesa)';

  // Ajuste automático de tórax en equipos portátiles sin Bucky
  if (projection.exposureProfile === 'chest-frontal' && !equipment.hasBucky) {
    sidCm = projection.referenceTechnique.portableSidCm ?? 130;
    if (equipment.chestKvMode === 'low-kv-portable') {
      baseKv = 62;
      baseMas = 3.2;
    } else if (equipment.chestKvMode === 'mid-kv-portable') {
      baseKv = 86;
      baseMas = 2.5;
    }
    gridRecommendation = 'Sin rejilla física (DFI portátil 120–150 cm · colimación estricta)';
  } else if (projection.exposureProfile === 'chest-lateral' && !equipment.hasBucky) {
    sidCm = projection.referenceTechnique.portableSidCm ?? 150;
    baseKv = equipment.chestKvMode === 'low-kv-portable' ? 72 : 95;
    baseMas = 5.5;
  } else if (!equipment.hasBucky && projection.referenceTechnique.useGridInFixedRoom) {
    // En abdomen, pelvis o columna sin rejilla fija, se requiere menos mAs que con Bucky 12:1 (factor ~0.55)
    baseMas = baseMas * 0.6;
    baseKv = baseKv - 4;
    sidCm = projection.referenceTechnique.portableSidCm ?? Math.min(sidCm, 110);
  }

  // Extremidades pequeñas varían menos con el biotipo general
  const isSmallExtremity = projection.exposureProfile === 'extremity-small';
  const effectiveKvDelta = isSmallExtremity ? Math.round(habitusInfo.kvDelta * 0.45) : habitusInfo.kvDelta;
  const effectiveMasFactor = isSmallExtremity
    ? 1 + (habitusInfo.masFactor - 1) * 0.45
    : habitusInfo.masFactor;

  const finalKv = Math.min(
    equipment.kvRange[1],
    Math.max(equipment.kvRange[0], Math.round(baseKv + equipment.kvOffset + effectiveKvDelta + calKv))
  );

  const finalMas = Math.min(
    equipment.masRange[1],
    Math.max(
      equipment.masRange[0],
      roundRealisticMas(baseMas * equipment.masMultiplier * effectiveMasFactor * calMas)
    )
  );

  return {
    kvp: finalKv,
    mas: finalMas,
    sidCm,
    gridRecommendation,
    focalSpot: projection.referenceTechnique.focalSpot,
    eiTarget: equipment.eiTarget,
    sharpnessAdvice: equipment.sharpnessTip,
  };
}

/** Utilidades para la Calculadora Técnica de Bolsillo */
export function applyFifteenPercentRule(kvp: number, mas: number, direction: 'up' | 'down') {
  if (direction === 'up') {
    return {
      newKvp: Math.round(kvp * 1.15),
      newMas: roundRealisticMas(mas / 2),
    };
  }
  return {
    newKvp: Math.round(kvp * 0.85),
    newMas: roundRealisticMas(mas * 2),
  };
}

export function applyInverseSquareLaw(oldMas: number, oldSidCm: number, newSidCm: number): number {
  if (oldSidCm <= 0 || newSidCm <= 0) return oldMas;
  const ratio = (newSidCm * newSidCm) / (oldSidCm * oldSidCm);
  return roundRealisticMas(oldMas * ratio);
}

export const GRID_FACTORS: { label: string; factor: number }[] = [
  { label: 'Sin rejilla (1:1)', factor: 1 },
  { label: 'Rejilla 5:1 / 6:1 (Portátil)', factor: 2 },
  { label: 'Rejilla 8:1', factor: 3.5 },
  { label: 'Rejilla 10:1', factor: 4.5 },
  { label: 'Rejilla 12:1 (Bucky Estándar)', factor: 5 },
  { label: 'Rejilla 16:1 (Alta relación)', factor: 6 },
];

export function convertGridMas(mas: number, fromFactor: number, toFactor: number): number {
  if (fromFactor <= 0) return mas;
  return roundRealisticMas(mas * (toFactor / fromFactor));
}
