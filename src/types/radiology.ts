export type BodyHabitus = 'pediatrico' | 'delgado' | 'estandar' | 'sobrepeso' | 'obeso';

export type RegionId =
  | 'torax'
  | 'abdomen'
  | 'columna'
  | 'extremidad-superior'
  | 'extremidad-inferior'
  | 'pelvis-cadera'
  | 'craneo-cara';

export type DetectorType = 'DR-CsI' | 'DR-Gadox' | 'CR-400' | 'Pelicula-400';

export type EquipmentCategory = 'personal' | 'portatil' | 'sala-fija' | 'cr-convencional';

export interface XRayEquipment {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: EquipmentCategory;
  isPersonal?: boolean;
  detector: DetectorType;
  generatorType: string;
  powerKw: string;
  kvRange: [number, number];
  masRange: [number, number];
  hasBucky: boolean;
  gridRatio: string;
  /** Factor aplicado al kVp en proyecciones de tórax (bajo kV portátil vs alto kV con Bucky) */
  chestKvMode: 'low-kv-portable' | 'mid-kv-portable' | 'high-kv-bucky';
  /** Desplazamiento base de kVp respecto a referencia estándar DR */
  kvOffset: number;
  /** Multiplicador base de mAs respecto a referencia estándar DR */
  masMultiplier: number;
  /** Ajuste específico opcional por ID de proyección para calibración exacta */
  calibrationOverrides?: Record<
    string,
    {
      baseKvStandard: number;
      baseMasStandard: number;
      sidCm?: number;
      gridNote?: string;
    }
  >;
  eiTarget: string;
  sharpnessTip: string;
  notes: string;
  calibrationNote?: string;
}

export interface CustomCalibration {
  kvOffsetDelta: number;
  masMultiplierFactor: number;
  customNote?: string;
}

export type DiagramType =
  | 'torax-pa'
  | 'torax-lat'
  | 'torax-ap-portatil'
  | 'torax-lordotica'
  | 'abdomen-ap'
  | 'abdomen-bipe'
  | 'cervical-ap'
  | 'cervical-lat'
  | 'odontoides'
  | 'dorsal-ap'
  | 'lumbar-ap'
  | 'lumbar-lat'
  | 'lumbar-oblicua'
  | 'mano-pa'
  | 'muneca-pa'
  | 'escafoides'
  | 'codo-ap'
  | 'hombro-ap'
  | 'hombro-y'
  | 'pie-ap'
  | 'tobillo-mortaja'
  | 'rodilla-ap'
  | 'rodilla-lat'
  | 'rotula-axial'
  | 'pelvis-ap'
  | 'cadera-axial'
  | 'craneo-caldwell'
  | 'craneo-lat'
  | 'waters'
  | 'huesos-nasales';

export interface RadiographicProjection {
  id: string;
  regionId: RegionId;
  name: string;
  shortName: string;
  code: string;
  /** Categoría para lógica de rejilla / alto kV */
  exposureProfile: 'chest-frontal' | 'chest-lateral' | 'abdomen-pelvis' | 'spine' | 'extremity-small' | 'extremity-large' | 'skull';
  /** Valores base de referencia en sala DR fija estándar (paciente normolíneo) */
  referenceTechnique: {
    kvp: number;
    mas: number;
    sidCm: number;
    portableSidCm?: number;
    useGridInFixedRoom: boolean;
    focalSpot: 'Fino (0.6 mm)' | 'Grueso (1.2 mm)';
    receptorSize: string;
    orientation: 'Vertical (Longitudinal)' | 'Horizontal (Transversal)';
  };
  /** Parámetros de posicionamiento y angulación */
  positioning: {
    patientPosition: string;
    partPosition: string;
    centralRay: string;
    angulation: string;
    angulationDegrees: number; // positivo = cefálica, negativo = caudal, 0 = perpendicular
    angulationDirection: 'Perpendicular (0°)' | 'Cefálica (Craneal)' | 'Caudal' | 'Tangencial / Especial';
    respiration: string;
    collimation: string;
    protection: string;
  };
  /** Qué se debe apreciar en la imagen (Criterios de Evaluación Radiográfica) */
  evaluationCriteria: {
    anatomyShown: string[];
    positioningChecks: string[];
    exposureSharpness: string[];
    commonErrors: { error: string; correction: string }[];
  };
  /** Referencia clínica actualizada */
  clinicalIndications: string[];
  diagramType: DiagramType;
  proTip: string;
}

export interface CalculatedTechnique {
  kvp: number;
  mas: number;
  sidCm: number;
  gridRecommendation: string;
  focalSpot: string;
  eiTarget: string;
  sharpnessAdvice: string;
  isCalibratedAnchor?: boolean;
}
