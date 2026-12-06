export type BodyHabitus = 'pediatrico' | 'delgado' | 'estandar' | 'sobrepeso' | 'obeso';

export type PatientSex = 'M' | 'F';

export type ExamMode = 'de-pie' | 'mesa' | 'cama';

export interface PatientProfile {
  weightKg: number;
  heightCm: number;
  ageYears: number;
  sex: PatientSex;
}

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
  hasTableBucky?: boolean;
  hasWallBucky?: boolean;
  hasFreeFlatPanel?: boolean;
  gridRatio: string;
  chestKvMode: 'low-kv-portable' | 'mid-kv-portable' | 'high-kv-bucky';
  kvOffset: number;
  masMultiplier: number;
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

export interface ModePositioningVariant {
  mode: ExamMode;
  label: string;
  sidCm: number;
  useGrid: boolean;
  patientSetup: string;
  centralRayNote: string;
  collimationNote: string;
  angulationOverride?: string;
  angulationDegreesOverride?: number;
}

export interface CollimationTargetSpec {
  landmarkTitle: string;
  rcPointLabel: string;
  topBorder: string;
  bottomBorder: string;
  lateralBorders: string;
  fieldSizeCm: string;
  referenceLine?: string;
}

export interface RadiographicProjection {
  id: string;
  regionId: RegionId;
  name: string;
  shortName: string;
  code: string;
  exposureProfile:
    | 'chest-frontal'
    | 'chest-lateral'
    | 'abdomen-pelvis'
    | 'spine'
    | 'extremity-small'
    | 'extremity-large'
    | 'skull';
  defaultMode: ExamMode;
  availableModes: ExamMode[];
  modeVariants?: Partial<Record<ExamMode, ModePositioningVariant>>;
  collimationTarget?: CollimationTargetSpec;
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
  positioning: {
    patientPosition: string;
    partPosition: string;
    centralRay: string;
    angulation: string;
    angulationDegrees: number;
    angulationDirection: 'Perpendicular (0°)' | 'Cefálica (Craneal)' | 'Caudal' | 'Tangencial / Especial';
    respiration: string;
    collimation: string;
    protection: string;
  };
  evaluationCriteria: {
    anatomyShown: string[];
    positioningChecks: string[];
    exposureSharpness: string[];
    commonErrors: { error: string; correction: string }[];
  };
  clinicalIndications: string[];
  diagramType: DiagramType;
  proTip: string;
}

export interface SafetyAlert {
  level: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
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
  bmi?: number;
  bmiCategory?: string;
  alerts: SafetyAlert[];
}
