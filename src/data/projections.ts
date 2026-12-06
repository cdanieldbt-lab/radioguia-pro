import { RadiographicProjection, RegionId } from '../types/radiology';

export interface RegionInfo {
  id: RegionId;
  name: string;
  shortName: string;
  subtitle: string;
  accent: string;
}

export const REGIONS: RegionInfo[] = [
  {
    id: 'torax',
    name: 'Tórax',
    shortName: 'Tórax',
    subtitle: 'PA, Lateral, AP Portátil, Lordótica',
    accent: '#38bdf8',
  },
  {
    id: 'abdomen',
    name: 'Abdomen',
    shortName: 'Abdomen',
    subtitle: 'AP Supino, Bipedestación',
    accent: '#fb923c',
  },
  {
    id: 'columna',
    name: 'Columna Vertebral',
    shortName: 'Columna',
    subtitle: 'Cervical, Odontoides, Dorsal, Lumbar',
    accent: '#a78bfa',
  },
  {
    id: 'extremidad-superior',
    name: 'Extremidad Superior',
    shortName: 'Ext. Sup.',
    subtitle: 'Mano, Muñeca, Escafoides, Codo, Hombro',
    accent: '#34d399',
  },
  {
    id: 'extremidad-inferior',
    name: 'Extremidad Inferior',
    shortName: 'Ext. Inf.',
    subtitle: 'Pie, Tobillo Mortaja, Rodilla, Rótula',
    accent: '#f472b6',
  },
  {
    id: 'pelvis-cadera',
    name: 'Pelvis y Cadera',
    shortName: 'Pelvis',
    subtitle: 'Pelvis AP, Cadera Axial Trauma',
    accent: '#fbbf24',
  },
  {
    id: 'craneo-cara',
    name: 'Cráneo y Cara',
    shortName: 'Cráneo',
    subtitle: 'Caldwell, Lateral, Waters, Nasales',
    accent: '#22d3ee',
  },
];

export const PROJECTIONS: RadiographicProjection[] = [
  // ===================== TÓRAX =====================
  {
    id: 'torax-pa',
    regionId: 'torax',
    name: 'Tórax Posteroanterior (PA)',
    shortName: 'Tórax PA',
    code: 'TX-PA',
    exposureProfile: 'chest-frontal',
    referenceTechnique: {
      kvp: 110,
      mas: 2.0,
      sidCm: 180,
      portableSidCm: 150,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Bipedestación, pecho pegado al receptor, peso repartido en ambos pies.',
      partPosition:
        'Mentón elevado apoyado en el borde superior; dorso de las manos en las caderas y hombros rotados hacia adelante para desplazar las escápulas fuera de los campos pulmonares.',
      centralRay: 'Perpendicular al receptor, centrado en el plano sagital medio a nivel de T7 (7–8 cm debajo de la vértebra prominente C7 / ángulo inferior de la escápula).',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Exposición al final de la SEGUNDA inspiración profunda sostenida.',
      collimation: '4 lados: desde 4 cm sobre los hombros hasta debajo de los ángulos costofrénicos; bordes laterales a la piel.',
      protection: 'Delantal plomado abdominal/gonadal posterior sin tapar los senos costofrénicos.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Ambos pulmones completos desde vértices hasta ángulos costofrénicos laterales y posteriores.',
        'Tráquea llena de aire centrada en la línea media.',
        'Silueta cardíaca, botón aórtico y vasos hiliares bien definidos sin borrosidad por movimiento.',
        'Escápulas completamente fuera de los campos pulmonares.',
      ],
      positioningChecks: [
        'Sin rotación: extremos esternales de ambas clavículas equidistantes de las apófisis espinosas.',
        'Inspiración adecuada: al menos 10 arcos costales posteriores (o 6 anteriores) visibles sobre el diafragma.',
        'Borde superior del receptor ~4–5 cm por encima de los hombros para no cortar vértices.',
      ],
      exposureSharpness: [
        'Contornos nítidos de diafragma, silueta cardíaca y trama vascular pulmonar periférica.',
        'Vértebras torácicas superiores y silueta de columna detrás del corazón apenas perceptibles (penetración óptima).',
        'En pacientes obesos, vigilar que la sombra mamaria/tejido blando no subexponga las bases pulmonares.',
      ],
      commonErrors: [
        {
          error: 'Escápulas superpuestas sobre los pulmones',
          correction: 'Rotar más los hombros y codos hacia adelante rodeando el detector.',
        },
        {
          error: 'Rotación del tórax (clavículas asimétricas)',
          correction: 'Alinear ambos hombros y caderas paralelos al plano del receptor.',
        },
        {
          error: 'Inspiración insuficiente (< 9 costillas posteriores)',
          correction: 'Ensayar la respiración con el paciente y disparar en la segunda inspiración profunda.',
        },
      ],
    },
    clinicalIndications: ['Neumonía', 'Derrame pleural', 'Neumotórax', 'Cardiomegalia', 'Control preoperatorio y EPOC'],
    diagramType: 'torax-pa',
    proTip:
      'En pacientes con hábito obeso, la orientación transversal (horizontal) del detector 35×43 cm evita cortar los ángulos costofrénicos laterales.',
  },
  {
    id: 'torax-lat',
    regionId: 'torax',
    name: 'Tórax Lateral Izquierdo',
    shortName: 'Tórax Lateral',
    code: 'TX-LAT',
    exposureProfile: 'chest-lateral',
    referenceTechnique: {
      kvp: 120,
      mas: 4.5,
      sidCm: 180,
      portableSidCm: 150,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Bipedestación en lateral estricta con el costado IZQUIERDO apoyado contra el receptor (minimiza la magnificación cardíaca).',
      partPosition:
        'Brazos elevados por encima de la cabeza agarrando la barra o cruzando antebrazos sobre la cabeza; plano coronal perpendicular al receptor.',
      centralRay: 'Perpendicular al receptor, entrando por la línea medioaxilar a nivel de T7 (plano medio del tórax).',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Segunda inspiración profunda sostenida.',
      collimation: 'Desde vértices pulmonares hasta ángulos costofrénicos posteriores; bordes anterior y posterior al contorno torácico.',
      protection: 'Protección gonadal alrededor de la cintura sin obstruir senos costofrénicos.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Vértices pulmonares, esternón de perfil, espacio retroesternal y espacio retrocardíaco abiertos.',
        'Hilio pulmonar en el centro aproximado de la radiografía.',
        'Senos costofrénicos posteriores completamente incluidos.',
      ],
      positioningChecks: [
        'Lateral estricta sin rotación: arcos costales posteriores superpuestos (separación < 1 cm).',
        'Brazos y tejidos blandos humerales fuera de los vértices pulmonares.',
        'Esternón visto de perfil verdadero sin inclinación.',
      ],
      exposureSharpness: [
        'Penetración suficiente para visualizar vasos pulmonares detrás del corazón y cuerpos vertebrales torácicos progresivamente más oscuros hacia abajo.',
        'Diafragma derecho ligeramente más alto que el izquierdo (burbuja gástrica debajo del izquierdo).',
      ],
      commonErrors: [
        {
          error: 'Costillas posteriores muy separadas (> 1.5 cm)',
          correction: 'Corregir la rotación de hombros y pelvis para dejar el plano coronal a 90° exactos del detector.',
        },
        {
          error: 'Húmeros superpuestos en vértices',
          correction: 'Elevar completamente los brazos y el mentón.',
        },
      ],
    },
    clinicalIndications: ['Localización de nódulos/masas', 'Derrame pleural pequeño (seno posterior)', 'Atelectasia lobar', 'Evaluación retrocardíaca'],
    diagramType: 'torax-lat',
    proTip:
      'Pide al paciente que lleve los hombros ligeramente hacia atrás con los brazos arriba para abrir bien el espacio retroesternal.',
  },
  {
    id: 'torax-ap-portatil',
    regionId: 'torax',
    name: 'Tórax AP Portátil / Cama (UCI)',
    shortName: 'Tórax AP Portátil',
    code: 'TX-AP',
    exposureProfile: 'chest-frontal',
    referenceTechnique: {
      kvp: 90,
      mas: 2.8,
      sidCm: 130,
      portableSidCm: 130,
      useGridInFixedRoom: false,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Horizontal (Transversal)',
    },
    positioning: {
      patientPosition: 'Semisentado (Fowler 45°–75° si es posible) o decúbito supino en cama/camilla.',
      partPosition:
        'Detector envuelto en funda protectora centrado detrás de la espalda, borde superior 4–5 cm sobre los hombros; rotar hombros hacia adelante si el paciente colabora.',
      centralRay: 'Perpendicular al plano del receptor (generalmente 5° caudal respecto al eje del paciente semisentado para evitar efecto lordótico). Entra 8–10 cm debajo de la escotadura yugular.',
      angulation: '5° Caudal (paralelo a la inclinación del detector)',
      angulationDegrees: -5,
      angulationDirection: 'Caudal',
      respiration: 'Inspiración profunda sostenida (en ventilación mecánica, coordinar con pico inspiratorio).',
      collimation: 'Ajustada estrictamente a los 4 lados del tórax para reducir dispersión al no usar rejilla física.',
      protection: 'Delantal plomado sobre pelvis del paciente; operador a ≥ 2 metros o detrás de mampara.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Campos pulmonares completos, vértices y senos costofrénicos visibles.',
        'Correcta visualización de puntas de tubos endotraqueales (3–5 cm sobre carina), catéteres centrales (CVC) y sondas nasogástricas.',
      ],
      positioningChecks: [
        'Clavículas sin proyección excesivamente alta (evitar aspecto lordótico usando ligera angulación caudal).',
        'Simetría de extremos claviculares internos respecto a apófisis espinosas.',
        'Ausencia de artefactos de cables de ECG, sábana doblada o tubos sobre áreas críticas si pueden moverse.',
      ],
      exposureSharpness: [
        'Tiempo de exposición lo más corto posible (< 30–50 ms) para evitar borrosidad cardíaca y respiratoria.',
        'Contraste nítido de la trama pulmonar sin velamiento por radiación dispersa.',
        'Nota: la silueta cardíaca se ve ligeramente magnificada respecto a una PA a 180 cm.',
      ],
      commonErrors: [
        {
          error: 'Imagen lordótica (clavículas por encima de los vértices)',
          correction: 'Angular el tubo 5°–10° caudal para que quede perpendicular al eje largo del esternón y al detector.',
        },
        {
          error: 'Imagen grisácea / falta de nitidez por dispersión',
          correction: 'Cerrar colimación al tamaño exacto del tórax y verificar que el detector esté nivelado.',
        },
      ],
    },
    clinicalIndications: ['Control de UCI/Urgencias', 'Verificación de tubo endotraqueal y catéteres', 'Paciente encamado o politraumatizado'],
    diagramType: 'torax-ap-portatil',
    proTip:
      'En portátil, lograr la mayor DFI posible (mínimo 120–150 cm) reduce notablemente la magnificación cardíaca y mejora la nitidez geométrica.',
  },
  {
    id: 'torax-lordotica',
    regionId: 'torax',
    name: 'Tórax AP Lordótica (Ápices)',
    shortName: 'Lordótica Apical',
    code: 'TX-LORD',
    exposureProfile: 'chest-frontal',
    referenceTechnique: {
      kvp: 110,
      mas: 2.5,
      sidCm: 180,
      portableSidCm: 150,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Bipedestación de espaldas al detector, pies 30 cm hacia adelante y hombros/espalda superior apoyados en el Bucky (inclinación posterior ~30°).',
      partPosition: 'Manos en las caderas con palmas hacia afuera, hombros rotados hacia adelante.',
      centralRay: 'Perpendicular al receptor a nivel de la parte media del esternón (9 cm debajo de la escotadura yugular). Si el paciente no puede inclinarse: supino con RC 15°–20° cefálico.',
      angulation: '0° en bipedestación (o 15°–20° Cefálica en supino)',
      angulationDegrees: 15,
      angulationDirection: 'Cefálica (Craneal)',
      respiration: 'Segunda inspiración profunda sostenida.',
      collimation: 'Desde 5 cm sobre los hombros hasta porción media-inferior torácica.',
      protection: 'Delantal plomado gonadal anterior.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Vértices pulmonares completamente despejados por debajo de las clavículas.',
        'Lóbulo medio derecho y língula evaluables.',
      ],
      positioningChecks: [
        'Clavículas proyectadas por encima de los ápices pulmonares y horizontales.',
        'Extremos esternales claviculares simétricos (sin rotación).',
      ],
      exposureSharpness: [
        'Detalle claro de lesiones apicales (calcificaciones, cavitaciones o nódulos ocultos detrás de la 1ª costilla/clavícula).',
      ],
      commonErrors: [
        {
          error: 'Clavículas siguen cubriendo los ápices',
          correction: 'Aumentar la inclinación posterior del paciente o angular el rayo 15°–20° cefálico.',
        },
      ],
    },
    clinicalIndications: ['Descartar tuberculosis apical', 'Masas o nódulos en vértices pulmonares (tumor de Pancoast)', 'Colapso del lóbulo medio'],
    diagramType: 'torax-lordotica',
    proTip:
      'Si el paciente es mayor o inestable, es mucho más seguro realizarla en decúbito supino o sentado con 15°–20° de angulación cefálica.',
  },

  // ===================== ABDOMEN =====================
  {
    id: 'abdomen-ap-supino',
    regionId: 'abdomen',
    name: 'Abdomen AP Decúbito Supino (KUB)',
    shortName: 'Abdomen Supino',
    code: 'ABD-AP',
    exposureProfile: 'abdomen-pelvis',
    referenceTechnique: {
      kvp: 80,
      mas: 20,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Decúbito supino sobre la mesa con el plano sagital medio centrado a la línea media.',
      partPosition: 'Brazos a los costados separados del cuerpo; almohada pequeña bajo las rodillas para relajar la pared abdominal.',
      centralRay: 'Perpendicular al receptor, centrado a nivel de las crestas ilíacas (L4–L5) en la línea media.',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Exposición al final de la ESPIRACIÓN suspendida (esperar 1 segundo tras espirar para detener peristalsis/movimiento).',
      collimation: 'Desde margen superior hepático hasta sínfisis del pubis; lateralmente hasta la piel.',
      protection: 'Protección gonadal en varones (borde superior en sínfisis púbica); en mujeres solo si no oculta patología pélvica.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Contornos de hígado, bazo, siluetas renales, márgenes laterales de los músculos psoas.',
        'Sínfisis del pubis incluida en el borde inferior.',
        'Patrón de gas intestinal, columna lumbar inferior y pelvis ósea.',
      ],
      positioningChecks: [
        'Sin rotación: alas ilíacas simétricas y apófisis espinosas centradas en los cuerpos vertebrales.',
        'Sínfisis púbica visible en el margen inferior (esencial en estudio renal/KUB).',
      ],
      exposureSharpness: [
        'Contraste suficiente (75–85 kVp) para diferenciar densidades de tejidos blandos (psoas, grasa preperitoneal) y cálculos radiopacos.',
        'Sin borrosidad respiratoria en las costillas inferiores ni en el gas intestinal.',
      ],
      commonErrors: [
        {
          error: 'Sínfisis púbica cortada en la parte inferior',
          correction: 'Centrar exactamente a nivel de crestas ilíacas (no demasiado alto).',
        },
        {
          error: 'Imagen lavada sin contraste de psoas',
          correction: 'Evitar kVp excesivamente altos (> 90 kVp) y asegurar buena colimación y rejilla.',
        },
      ],
    },
    clinicalIndications: ['Litiasis renal/ureteral', 'Obstrucción intestinal', 'Masas abdominales', 'Cuerpos extraños', 'Control de sondas'],
    diagramType: 'abdomen-ap',
    proTip:
      'En pacientes altos o largos, incluye siempre la sínfisis púbica en el KUB; si se necesita ver el diafragma, haz una segunda placa alta o de bipedestación.',
  },
  {
    id: 'abdomen-bipe',
    regionId: 'abdomen',
    name: 'Abdomen AP en Bipedestación',
    shortName: 'Abdomen de Pie',
    code: 'ABD-BIPE',
    exposureProfile: 'abdomen-pelvis',
    referenceTechnique: {
      kvp: 82,
      mas: 24,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Bipedestación de espaldas al Bucky mural (mantener al paciente de pie 5 minutos previos si es posible para que ascienda el aire libre).',
      partPosition: 'Peso distribuido en ambos pies, brazos ligeramente separados de los costados.',
      centralRay: 'Horizontal y perpendicular al receptor, centrado 5 cm POR ENCIMA de las crestas ilíacas para garantizar la inclusión de ambos hemidiafragmas.',
      angulation: '0° (Rayo horizontal perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Espiración suspendida.',
      collimation: 'Incluir obligatoriamente ambos hemidiafragmas en el borde superior.',
      protection: 'Protector gonadal si no interfiere con la región evaluada.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Ambos hemidiafragmas completamente visibles (crítico para detectar neumoperitoneo / aire libre subdiafragmático).',
        'Niveles hidroaéreos en asas intestinales y cámara gástrica.',
      ],
      positioningChecks: [
        'Columna centrada, sin rotación ni inclinación lateral.',
        'Marcador de "BIPEDESTACIÓN" visible.',
      ],
      exposureSharpness: [
        'Nitidez diafragmática y buena visualización del contraste aire-líquido.',
      ],
      commonErrors: [
        {
          error: 'Diafragmas cortados en el borde superior',
          correction: 'Subir el centrado 5 cm por encima de las crestas ilíacas.',
        },
      ],
    },
    clinicalIndications: ['Abdomen agudo', 'Sospecha de perforación de víscera hueca (neumoperitoneo)', 'Íleo / obstrucción intestinal (niveles hidroaéreos)'],
    diagramType: 'abdomen-bipe',
    proTip:
      'Si el paciente no puede ponerse de pie, sustitúyela por Decúbito Lateral Izquierdo con rayo horizontal (dejarlo 5–10 min de lado para ver aire libre sobre el hígado).',
  },

  // ===================== COLUMNA VERTEBRAL =====================
  {
    id: 'cervical-ap',
    regionId: 'columna',
    name: 'Columna Cervical AP Axial',
    shortName: 'Cervical AP',
    code: 'COL-C-AP',
    exposureProfile: 'spine',
    referenceTechnique: {
      kvp: 75,
      mas: 12,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Bipedestación o decúbito supino, plano sagital medio perpendicular al receptor.',
      partPosition: 'Elevar ligeramente el mentón para que la línea entre plano oclusal superior y base del cráneo (mastoides) quede perpendicular al receptor.',
      centralRay: 'Angulado 15° a 20° CEFÁLICO, entrando en el borde inferior del cartílago tiroides (nivel de C4).',
      angulation: '15° – 20° Cefálica',
      angulationDegrees: 15,
      angulationDirection: 'Cefálica (Craneal)',
      respiration: 'Suspender respiración durante la exposición (no tragar).',
      collimation: 'Estrecha lateralmente al cuello; superiormente desde base del cráneo hasta T2.',
      protection: 'Delantal plomado abdominal/gonadal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Cuerpos vertebrales de C3 a T2, espacios discales intervertebrales abiertos y apófisis unciformes.',
        'Columna aérea traqueal centrada.',
      ],
      positioningChecks: [
        'Mandíbula y base del occipucio superpuestas sobre C1–C2 sin tapar C3.',
        'Apófisis espinosas equidistantes de los pedículos (sin rotación).',
        'Espacios intervertebrales abiertos gracias a la angulación cefálica de 15°–20°.',
      ],
      exposureSharpness: [
        'Trabeculado óseo nítido en cuerpos vertebrales y bordes de las apófisis espinosas.',
      ],
      commonErrors: [
        {
          error: 'Mandíbula tapa C3 y C4',
          correction: 'Elevar ligeramente el mentón y verificar los 15°–20° de angulación cefálica.',
        },
        {
          error: 'Espacios discales cerrados',
          correction: 'Confirmar que la angulación sea cefálica (hacia la cabeza) y no perpendicular.',
        },
      ],
    },
    clinicalIndications: ['Cervicalgia', 'Trauma cervical', 'Espondilosis / discopatía', 'Rectificación cervical'],
    diagramType: 'cervical-ap',
    proTip:
      'La angulación cefálica de 15°–20° sigue exactamente la inclinación natural de los discos intervertebrales cervicales.',
  },
  {
    id: 'cervical-lat',
    regionId: 'columna',
    name: 'Columna Cervical Lateral',
    shortName: 'Cervical Lateral',
    code: 'COL-C-LAT',
    exposureProfile: 'spine',
    referenceTechnique: {
      kvp: 75,
      mas: 14,
      sidCm: 180,
      portableSidCm: 150,
      useGridInFixedRoom: true,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Bipedestación o sentado en lateral estricta con un hombro apoyado en el Bucky (en trauma: decúbito supino con rayo horizontal sin mover el cuello).',
      partPosition:
        'Bajar ambos hombros al máximo (puede sostener pesas de 2–4 kg en cada mano si no hay trauma); elevar ligeramente el mentón para despejar ramas mandibulares de C1–C2.',
      centralRay: 'Perpendicular al receptor, entrando a nivel de C4 (borde superior del cartílago tiroides). Usar DFI de 180 cm para compensar la gran distancia objeto-receptor.',
      angulation: '0° (Perpendicular · DFI 180 cm)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Exposición en ESPIRACIÓN completa (ayuda a descender aún más los hombros).',
      collimation: 'Desde conducto auditivo externo (CAE) hasta T1; bordes anterior y posterior al cuello.',
      protection: 'Delantal plomado abdominal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Las SIETE vértebras cervicales (C1 a C7) y obligatoriamente la unión cervicotorácica C7–T1.',
        'Articulaciones cigapofisarias, espacios discales, apófisis espinosas y espacio retrofaríngeo/prevertebral.',
      ],
      positioningChecks: [
        'Ramas mandibulares superpuestas y sin cubrir C1–C2.',
        'Articulaciones cigapofisarias superpuestas (lateral verdadera sin inclinación ni rotación).',
        'C7–T1 completamente visible (si los hombros la ocultan, complementar con proyección del Nadador).',
      ],
      exposureSharpness: [
        'Alta nitidez geométrica gracias a la DFI de 180 cm.',
        'Visualización simultánea de tejidos blandos prevertebrales y densidad ósea de C7.',
      ],
      commonErrors: [
        {
          error: 'No se visualiza C7–T1 (hombros superpuestos)',
          correction: 'Traccionar suavemente los brazos hacia abajo en espiración o realizar proyección del Nadador.',
        },
      ],
    },
    clinicalIndications: ['Trauma cervical (descartar fractura/luxación)', 'Rectificación o inversión de lordosis', 'Estenosis del canal', 'Espondilolistesis'],
    diagramType: 'cervical-lat',
    proTip:
      'Usar 180 cm de DFI es clave en la cervical lateral porque el hombro separa el cuello del detector ~15–20 cm; a 100 cm la imagen saldría magnificada y borrosa.',
  },
  {
    id: 'odontoides',
    regionId: 'columna',
    name: 'Cervical AP Boca Abierta (Odontoides C1–C2)',
    shortName: 'Odontoides C1–C2',
    code: 'COL-ODON',
    exposureProfile: 'spine',
    referenceTechnique: {
      kvp: 75,
      mas: 12,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '18 × 24 cm (8 × 10")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Supino o bipedestación con cabeza neutra y plano sagital medio perpendicular al receptor.',
      partPosition:
        'Alinear la línea desde el borde inferior de los incisivos superiores hasta la base del cráneo (punta de mastoides) perpendicular al receptor. Abrir la boca al máximo justo antes del disparo.',
      centralRay: 'Perpendicular al receptor dirigido al centro de la boca abierta.',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Apnea (el paciente puede pronunciar suavemente "ahhh" para bajar la lengua).',
      collimation: 'Colimación muy cerrada (10 × 10 cm) centrada en C1–C2 para máxima nitidez.',
      protection: 'Delantal plomado abdominal/tiroideo bajo si no tapa C2.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Apófisis odontoides (diente del axis) completa, masas laterales de C1 y articulaciones atlantoaxiales (C1–C2).',
      ],
      positioningChecks: [
        'Incisivos superiores y base del occipucio superpuestos exactamente al mismo nivel, dejando libre la punta de la odontoides.',
        'Sin rotación: distancias simétricas entre la odontoides y las masas laterales de C1.',
      ],
      exposureSharpness: [
        'Cortical de la odontoides nítida sin sombra dental ni lingual superpuesta.',
      ],
      commonErrors: [
        {
          error: 'Incisivos superiores tapan la punta de la odontoides',
          correction: 'Elevar ligeramente el mentón (extender un poco la cabeza).',
        },
        {
          error: 'Base del cráneo tapa la odontoides',
          correction: 'Bajar ligeramente el mentón (flexionar un poco la cabeza).',
        },
      ],
    },
    clinicalIndications: ['Fractura de odontoides', 'Fractura de Jefferson (C1)', 'Subluxación atlantoaxial'],
    diagramType: 'odontoides',
    proTip:
      'Nunca flexiones ni extiendas el cuello si hay sospecha de trauma cervical inestable: en ese caso, inclina el rayo central para alinearlo con los incisivos y la base del cráneo.',
  },
  {
    id: 'dorsal-ap',
    regionId: 'columna',
    name: 'Columna Dorsal / Torácica AP',
    shortName: 'Dorsal AP',
    code: 'COL-D-AP',
    exposureProfile: 'spine',
    referenceTechnique: {
      kvp: 80,
      mas: 25,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Decúbito supino (o bipedestación para escoliosis), centrado a la línea media.',
      partPosition: 'Flexionar caderas y rodillas (en supino) para reducir la cifosis dorsal y acercar la columna a la mesa; usar el efecto talón del ánodo (cátodo hacia los pies, ánodo hacia la cabeza).',
      centralRay: 'Perpendicular al receptor, entrando a nivel de T7 (8–10 cm debajo de la escotadura yugular).',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Espiración suspendida (reduce el volumen aéreo pulmonar y homogeneiza la densidad de T1 a T12).',
      collimation: 'Estrecha lateralmente (~18 cm de ancho) desde C7 hasta L1.',
      protection: 'Protector gonadal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Los 12 cuerpos vertebrales torácicos (T1 a T12), espacios discales, pedículos y articulaciones costovertebrales.',
      ],
      positioningChecks: [
        'Apófisis espinosas en la línea media de los cuerpos vertebrales; articulaciones esternoclaviculares equidistantes.',
      ],
      exposureSharpness: [
        'Densidad uniforme desde T1 (menos gruesa) hasta T12 (más densa) aprovechando el efecto talón del ánodo.',
      ],
      commonErrors: [
        {
          error: 'T1–T4 muy oscuras y T9–T12 subexpuestas',
          correction: 'Orientar el cátodo del tubo hacia los pies (región inferior más gruesa) y exponer en espiración.',
        },
      ],
    },
    clinicalIndications: ['Dorsalgia', 'Fracturas por compresión/osteoporosis', 'Escoliosis', 'Cifosis'],
    diagramType: 'dorsal-ap',
    proTip:
      'Colimar estrechamente a la columna dorsal mejora dramáticamente el contraste al eliminar radiación dispersa de ambos pulmones.',
  },
  {
    id: 'lumbar-ap',
    regionId: 'columna',
    name: 'Columna Lumbar AP',
    shortName: 'Lumbar AP',
    code: 'COL-L-AP',
    exposureProfile: 'spine',
    referenceTechnique: {
      kvp: 82,
      mas: 28,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Decúbito supino centrado en la mesa (o bipedestación si el protocolo pide carga).',
      partPosition: 'Flexionar caderas y rodillas apoyando las plantas de los pies en la mesa para aplanar la lordosis lumbar y abrir los espacios intervertebrales.',
      centralRay: 'Perpendicular al receptor: a nivel de las crestas ilíacas (L4–L5) para incluir L1–S1 (o 4 cm arriba de crestas en detector 35×43 cm para incluir T12–sacro).',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Espiración suspendida.',
      collimation: 'Estrecha lateralmente (~20–24 cm) incluyendo articulaciones sacroilíacas y músculos psoas.',
      protection: 'Protección gonadal en varones.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Cuerpos vertebrales de T12 a S1, espacios discales, apófisis transversas, pedículos, láminas y articulaciones sacroilíacas.',
      ],
      positioningChecks: [
        'Sin rotación: apófisis espinosas centradas, alas ilíacas y articulaciones sacroilíacas simétricas.',
        'Espacios intervertebrales abiertos gracias a la flexión de rodillas.',
      ],
      exposureSharpness: [
        'Trabeculado óseo y bordes corticales nítidos incluso en pacientes robustos.',
      ],
      commonErrors: [
        {
          error: 'Espacios discales cerrados por hiperlordosis',
          correction: 'Flexionar rodillas y caderas en decúbito supino.',
        },
      ],
    },
    clinicalIndications: ['Lumbalgia', 'Hernia discal / pinzamiento', 'Espondiloartrosis', 'Escoliosis lumbar', 'Trauma'],
    diagramType: 'lumbar-ap',
    proTip:
      'En pacientes con lordosis marcada, la flexión de rodillas puede mejorar la apertura de espacios discales tanto como una angulación.',
  },
  {
    id: 'lumbar-lat',
    regionId: 'columna',
    name: 'Columna Lumbar Lateral',
    shortName: 'Lumbar Lateral',
    code: 'COL-L-LAT',
    exposureProfile: 'spine',
    referenceTechnique: {
      kvp: 90,
      mas: 52,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Decúbito lateral izquierdo estricto sobre la mesa, rodillas flexionadas con almohada entre ellas.',
      partPosition:
        'Colocar una almohadilla radiolúcida bajo la cintura si la pelvis es ancha (frecuente en mujeres) para mantener el eje largo de la columna paralelo a la mesa.',
      centralRay: 'Perpendicular al eje de la columna a nivel de la cresta ilíaca (L4), ~5 cm posterior a la línea medioaxilar. Si la columna cae hacia la mesa, angular 5°–8° caudal.',
      angulation: '0° (o 5°–8° Caudal si no hay soporte bajo cintura)',
      angulationDegrees: -5,
      angulationDirection: 'Caudal',
      respiration: 'Espiración suspendida.',
      collimation: 'Colimación muy ajustada al contorno anterior y posterior de la columna lumbar (reduce enormemente la dispersión).',
      protection: 'Colocar banda plomada en el borde posterior detrás del paciente para absorber dispersión.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Cuerpos vertebrales de T12 a S1 de perfil, agujeros intervertebrales (de conjunción) L1–L4 abiertos, apófisis espinosas y espacio L5–S1.',
      ],
      positioningChecks: [
        'Sin rotación: bordes posteriores de los cuerpos vertebrales y crestas ilíacas superpuestos.',
        'Espacios discales abiertos y paralelos al haz.',
      ],
      exposureSharpness: [
        'Corticales y espacios discales bien definidos, sin sobreexponer las apófisis espinosas ni subexponer L5–S1.',
      ],
      commonErrors: [
        {
          error: 'Doble contorno posterior en los cuerpos vertebrales',
          correction: 'Alinear hombros y caderas estrictamente perpendiculares a la mesa.',
        },
        {
          error: 'Espacios discales cerrados',
          correction: 'Colocar soporte radiolúcido en la cintura o angular 5°–8° caudal.',
        },
      ],
    },
    clinicalIndications: ['Espondilolistesis (deslizamiento vertebral)', 'Fractura por aplastamiento', 'Pinzamiento discal', 'Estenosis foraminal'],
    diagramType: 'lumbar-lat',
    proTip:
      'Colimar estrechamente en la lumbar lateral es el truco #1 para obtener imágenes cristalinas: el abdomen genera muchísima radiación dispersa.',
  },
  {
    id: 'lumbar-oblicua',
    regionId: 'columna',
    name: 'Columna Lumbar Oblicua (OPD / OPI)',
    shortName: 'Lumbar Oblicua',
    code: 'COL-L-OBL',
    exposureProfile: 'spine',
    referenceTechnique: {
      kvp: 85,
      mas: 32,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '30 × 35 cm (11 × 14")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Semisupino rotado 45° hacia el lado a estudiar (OPD / OPI demuestran las articulaciones cigapofisarias inferiores).',
      partPosition: 'Cuña de espuma de 45° detrás de la espalda; flexionar la rodilla elevada para estabilidad.',
      centralRay: 'Perpendicular al receptor, entrando 5 cm medial a la EIAS elevada a nivel de L3 (3–4 cm sobre la cresta ilíaca).',
      angulation: '0° (Paciente rotado 45°)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Espiración suspendida.',
      collimation: 'Estrecha lateralmente a los cuerpos lumbares; de T12 a S1.',
      protection: 'Protector gonadal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Signo del "Perrito de Lachapelle" (Scotty Dog): hocico = apófisis transversa, ojo = pedículo, oreja = apófisis articular superior, cuello = pars interarticularis, pata = apófisis articular inferior.',
        'Articulaciones cigapofisarias abiertas del lado apoyado (en OPD/OPI).',
      ],
      positioningChecks: [
        'Pedículo ("ojo del perro") centrado en el cuerpo vertebral: si está muy anterior falta rotación (< 45°), si está muy posterior hay exceso de rotación (> 45°).',
      ],
      exposureSharpness: [
        'Pars interarticularis ("cuello del perro") nítida para descartar collar de espondilólisis.',
      ],
      commonErrors: [
        {
          error: 'No se distingue el "perrito" ni las articulaciones cigapofisarias',
          correction: 'Verificar exactamente 45° de rotación corporal (30° para L5–S1, 50° para L1–L2).',
        },
      ],
    },
    clinicalIndications: ['Espondilólisis (fractura de pars interarticularis)', 'Artrosis facetaria', 'Espondilolistesis'],
    diagramType: 'lumbar-oblicua',
    proTip:
      'Regla mnemotécnica infalible: el "collar" roto en el cuello del perrito de Lachapelle indica fractura de la pars interarticularis (espondilólisis).',
  },

  // ===================== EXTREMIDAD SUPERIOR =====================
  {
    id: 'mano-pa',
    regionId: 'extremidad-superior',
    name: 'Mano PA y Oblicua',
    shortName: 'Mano PA / Obl.',
    code: 'SUP-MANO',
    exposureProfile: 'extremity-small',
    referenceTechnique: {
      kvp: 52,
      mas: 2.2,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Sentado al extremo de la mesa, codo flexionado a 90° con antebrazo y mano apoyados planos sobre el receptor.',
      partPosition: 'En PA: palma plana, dedos ligeramente separados. En Oblicua: rotar mano 45° externamente usando cuña escalonada para mantener dedos paralelos al receptor.',
      centralRay: 'Perpendicular al receptor, centrado en la 3ª articulación metacarpofalángica (MCF).',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'No aplica (inmovilizar mano).',
      collimation: 'A los 4 lados incluyendo punta de los dedos hasta 2.5 cm proximal de la muñeca (radio/cúbito distal).',
      protection: 'Delantal plomado sobre el regazo del paciente.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Todas las falanges, metacarpianos, huesos del carpo y extremos distales de radio y cúbito.',
        'Espacios articulares interfalángicos (IF) y metacarpofalángicos (MCF) abiertos.',
      ],
      positioningChecks: [
        'En PA: concavidades simétricas en ambos lados de las diáfisis metacarpianas y falángicas (sin rotación).',
        'En Oblicua 45°: mínima superposición de bases de 3º–5º metacarpianos y separación de cabezas metacarpianas.',
      ],
      exposureSharpness: [
        'Foco fino (0.6 mm) imprescindible: trabeculado fino y partes blandas periarticulares (almohadillas grasas) visibles.',
      ],
      commonErrors: [
        {
          error: 'Espacios interfalángicos cerrados en oblicua',
          correction: 'Usar bloque de espuma en abanico/escalera para que los dedos queden paralelos al detector.',
        },
      ],
    },
    clinicalIndications: ['Fractura del boxeador (5º MTC)', 'Artritis reumatoide', 'Cuerpos extraños', 'Edad ósea'],
    diagramType: 'mano-pa',
    proTip:
      'Nunca uses rejilla antidifusora en mano o muñeca (< 10 cm de espesor): solo aumentaría innecesariamente la dosis sin ganar contraste.',
  },
  {
    id: 'muneca-pa',
    regionId: 'extremidad-superior',
    name: 'Muñeca PA y Lateral',
    shortName: 'Muñeca PA / Lat.',
    code: 'SUP-MUN',
    exposureProfile: 'extremity-small',
    referenceTechnique: {
      kvp: 55,
      mas: 2.8,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '18 × 24 cm (8 × 10")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Sentado al lado de la mesa, hombro, codo y muñeca al mismo nivel (codo a 90°).',
      partPosition:
        'En PA: pronación y ligera flexión de los dedos (arqueando la mano) para pegar el carpo al receptor. En Lateral: lado cubital apoyado, radio y cúbito superpuestos.',
      centralRay: 'Perpendicular al receptor, centrado en la región mediocarpiana (entre apófisis estiloides radial y cubital).',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'No aplica.',
      collimation: 'Desde mitad de metacarpianos hasta tercio distal de antebrazo.',
      protection: 'Delantal plomado sobre el regazo.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Carpo completo, bases de los 5 metacarpianos y radio/cúbito distales.',
        'En Lateral: alineación longitudinal de radio, semilunar, hueso grande y 3º metacarpiano.',
      ],
      positioningChecks: [
        'En Lateral estricta: cabeza del cúbito superpuesta sobre el radio distal y pisiforme anterior al polo distal del escafoides.',
      ],
      exposureSharpness: [
        'Corticales nítidas y visualización de la línea grasa del pronador cuadrado en la lateral (signo de fractura oculta).',
      ],
      commonErrors: [
        {
          error: 'Radio y cúbito separados en proyección lateral',
          correction: 'Rotar suavemente la muñeca (generalmente 5°–10° hacia supinación) manteniendo el codo a 90° en la mesa.',
        },
      ],
    },
    clinicalIndications: ['Fractura de Colles / Smith', 'Luxación perilunar', 'Fractura de estiloides', 'Artrosis radiocarpiana'],
    diagramType: 'muneca-pa',
    proTip:
      'Flexionar suavemente los dedos en la PA de muñeca elimina el espacio de aire debajo del carpo y abre las articulaciones intercarpianas.',
  },
  {
    id: 'escafoides',
    regionId: 'extremidad-superior',
    name: 'Escafoides PA con Desviación Cubital',
    shortName: 'Escafoides (Desv. Cubital)',
    code: 'SUP-ESCAF',
    exposureProfile: 'extremity-small',
    referenceTechnique: {
      kvp: 56,
      mas: 3.0,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '18 × 24 cm (8 × 10")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Sentado en el extremo de la mesa igual que en muñeca PA.',
      partPosition: 'Muñeca en pronación y desviación CUBITAL máxima (inclinar la mano hacia el meñique) sin mover el antebrazo.',
      centralRay: 'Angulado 10° a 15° PROXIMAL (hacia el codo) centrado directamente sobre la tabaquera anatómica / escafoides.',
      angulation: '10° – 15° Proximal (hacia el codo)',
      angulationDegrees: 15,
      angulationDirection: 'Cefálica (Craneal)',
      respiration: 'No aplica.',
      collimation: 'Muy ajustada alrededor del carpo (10 × 12 cm).',
      protection: 'Delantal plomado sobre el regazo.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Escafoides completamente elongado y desplegado sin acortamiento ni superposición.',
        'Espacios articulares adyacentes al escafoides abiertos.',
      ],
      positioningChecks: [
        'Desviación cubital evidente (eje de los metacarpianos desviado hacia el cúbito).',
      ],
      exposureSharpness: [
        'Máxima resolución con foco fino para detectar líneas de fractura no desplazadas en la cintura del escafoides.',
      ],
      commonErrors: [
        {
          error: 'Escafoides acortado / superpuesto',
          correction: 'Combinar desviación cubital máxima con 15° de angulación proximal del rayo.',
        },
      ],
    },
    clinicalIndications: ['Caída sobre mano extendida (FOOSH)', 'Dolor en tabaquera anatómica', 'Descartar fractura oculta o necrosis avascular de escafoides'],
    diagramType: 'escafoides',
    proTip:
      'El escafoides tiene inclinación palmar anatómica: sin la desviación cubital y la angulación de 15° hacia el codo, una fractura de cintura puede pasar totalmente desapercibida.',
  },
  {
    id: 'codo-ap',
    regionId: 'extremidad-superior',
    name: 'Codo AP y Lateral',
    shortName: 'Codo AP / Lat.',
    code: 'SUP-CODO',
    exposureProfile: 'extremity-small',
    referenceTechnique: {
      kvp: 58,
      mas: 4.0,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Sentado bajo al extremo de la mesa para que hombro, codo y muñeca estén en el mismo plano horizontal.',
      partPosition:
        'AP: extensión completa y mano en supinación. Lateral: flexión exacta a 90°, pulgar hacia arriba (mano en lateral verdadera).',
      centralRay: 'Perpendicular al receptor, centrado en el punto medio de la articulación del codo (2 cm distal a la línea interepicondílea).',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'No aplica.',
      collimation: 'Tercio distal del húmero y tercio proximal de radio y cúbito.',
      protection: 'Delantal plomado sobre el regazo.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'AP: epicóndilos humerales de perfil, espacio articular humerorradial y humerocubital abiertos, ligera superposición de cabeza radial sobre cúbito.',
        'Lateral: olécranon de perfil, 3 arcos concéntricos (tróclea/cóndilo) superpuestos y almohadillas grasas anterior/posterior.',
      ],
      positioningChecks: [
        'En Lateral: la flexión exacta de 90° es obligatoria para evaluar el signo de la almohadilla grasa (derrame articular / fractura oculta).',
      ],
      exposureSharpness: [
        'Contraste óptimo para ver tanto el hueso trabecular como las almohadillas grasas radiolúcidas en partes blandas.',
      ],
      commonErrors: [
        {
          error: 'Falsa negatividad del signo de la almohadilla grasa',
          correction: 'Asegurar flexión a 90° exactos (no sobreextender ni hiperflexionar) y mano en lateral estricta con pulgar arriba.',
        },
      ],
    },
    clinicalIndications: ['Fractura de cabeza radial', 'Fractura supracondílea (pediatría)', 'Luxación de codo', 'Signo de la vela (derrame)'],
    diagramType: 'codo-ap',
    proTip:
      'En trauma pediátrico, la almohadilla grasa posterior visible SIEMPRE es patológica e indica hemartrosis / fractura oculta hasta demostrar lo contrario.',
  },
  {
    id: 'hombro-ap',
    regionId: 'extremidad-superior',
    name: 'Hombro AP (Rotación Externa / Neutra)',
    shortName: 'Hombro AP',
    code: 'SUP-HOMB',
    exposureProfile: 'extremity-large',
    referenceTechnique: {
      kvp: 72,
      mas: 12,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Horizontal (Transversal)',
    },
    positioning: {
      patientPosition: 'Bipedestación o supino, ligeramente rotado ~5°–10° hacia el lado afectado para apoyar la escápula.',
      partPosition:
        'Sin trauma: mano en supinación (rotación externa, muestra troquíter de perfil) o rotación interna (muestra troquín). CON TRAUMA: mantener brazo en posición neutra sin forzar rotación.',
      centralRay: 'Perpendicular al receptor, centrado 2.5 cm inferior a la apófisis coracoides.',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Suspender respiración durante el disparo.',
      collimation: 'Incluir articulación acromioclavicular, tercio proximal del húmero, clavícula lateral y escápula superior.',
      protection: 'Delantal plomado abdominal/gonadal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Cabeza humeral, cuello quirúrgico/anatómico, cavidad glenoidea, acromion y clavícula distal.',
        'En rotación externa: tubérculo mayor (troquíter) visto de perfil lateral.',
      ],
      positioningChecks: [
        'Superposición parcial normal de la cabeza humeral con la glena (para espacio glenohumeral abierto usar Grashey 35°–45° oblicua).',
      ],
      exposureSharpness: [
        'Trabeculado de la cabeza humeral y partes blandas del manguito rotador (posibles calcificaciones tendinosas) bien definidos.',
      ],
      commonErrors: [
        {
          error: 'No se distingue si hay luxación anterior o posterior',
          correction: 'Complementar siempre con proyección ortogonal: Axial Y de Escápula o Axilar.',
        },
      ],
    },
    clinicalIndications: ['Luxación glenohumeral', 'Fractura de húmero proximal o clavícula', 'Tendinitis calcificante', 'Lesión de Hill-Sachs'],
    diagramType: 'hombro-ap',
    proTip:
      'Para ver el espacio articular glenohumeral completamente abierto (sin superposición), rota al paciente 35°–45° hacia el lado afectado (proyección de Grashey).',
  },
  {
    id: 'hombro-y',
    regionId: 'extremidad-superior',
    name: 'Hombro Lateral — Y de Escápula (Neer)',
    shortName: 'Y de Escápula',
    code: 'SUP-HOMB-Y',
    exposureProfile: 'extremity-large',
    referenceTechnique: {
      kvp: 75,
      mas: 16,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Bipedestación en oblicua anterior (OAD/OAI) con el hombro afectado apoyado en el Bucky, rotando el cuerpo 45°–60°.',
      partPosition: 'Palpar el borde escapular y el acromion para que el cuerpo de la escápula quede exactamente perpendicular al receptor. Brazo colgando relajado (sin mover en trauma).',
      centralRay: 'Perpendicular (o 10°–15° caudal para salida del supraespinoso/Neer), centrado en la articulación escapulohumeral.',
      angulation: '0° (Trauma) / 10°–15° Caudal (Salida Neer)',
      angulationDegrees: -10,
      angulationDirection: 'Caudal',
      respiration: 'Suspender respiración.',
      collimation: 'Desde arriba del hombro hasta ángulo inferior escapular.',
      protection: 'Delantal plomado abdominal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Escápula formando una "Y" perfecta: rama posterior = acromion, rama anterior = coracoides, tallo inferior = cuerpo escapular.',
        'Cabeza humeral centrada exactamente sobre la intersección de la "Y" (cavidad glenoidea).',
      ],
      positioningChecks: [
        'Cuerpo de la escápula de perfil libre de superposición con las costillas.',
        'En luxación anterior la cabeza humeral se ve debajo de la coracoides; en posterior debajo del acromion.',
      ],
      exposureSharpness: [
        'Contornos del acromion, coracoides y cabeza humeral nítidos.',
      ],
      commonErrors: [
        {
          error: 'Escápula superpuesta sobre la parrilla costal',
          correction: 'Ajustar la rotación del tronco entre 45° y 60° palpando directamente la escápula.',
        },
      ],
    },
    clinicalIndications: ['Confirmar dirección de luxación (anterior vs posterior)', 'Fractura escapular', 'Pinzamiento subacromial (Neer)'],
    diagramType: 'hombro-y',
    proTip:
      'Es la proyección ideal en trauma agudo de hombro porque no requiere abducir ni rotar el brazo doloroso.',
  },

  // ===================== EXTREMIDAD INFERIOR =====================
  {
    id: 'pie-ap',
    regionId: 'extremidad-inferior',
    name: 'Pie AP Axial (Dorsoplantar) y Oblicua',
    shortName: 'Pie AP / Obl.',
    code: 'INF-PIE',
    exposureProfile: 'extremity-small',
    referenceTechnique: {
      kvp: 56,
      mas: 3.0,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Supino o sentado sobre la mesa, rodilla flexionada y planta del pie apoyada plana sobre el receptor.',
      partPosition: 'En AP: pie plano sin rotación. En Oblicua Medial: rotar la pierna y pie 30°–40° medialmente.',
      centralRay: 'Angulado 10° POSTERIOR (hacia el talón) para quedar perpendicular a los metatarsianos; centrado en la base del 3º metatarsiano.',
      angulation: '10° Posterior (hacia el talón)',
      angulationDegrees: 10,
      angulationDirection: 'Cefálica (Craneal)',
      respiration: 'No aplica.',
      collimation: 'Desde falanges distales hasta talón (tarsometatarsianas y mediotarso completos).',
      protection: 'Delantal plomado gonadal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Falanges, los 5 metatarsianos, cuñas, cuboides y escafoides tarsiano.',
        'Articulación de Lisfranc (tarsometatarsiana) bien abierta.',
      ],
      positioningChecks: [
        'En Oblicua 30°–40°: bases del 3º al 5º metatarsiano libres de superposición y tuberosidad del 5º metatarsiano despejada.',
      ],
      exposureSharpness: [
        'Densidad equilibrada desde falanges hasta tarso sin quemar los dedos.',
      ],
      commonErrors: [
        {
          error: 'Articulaciones tarsometatarsianas cerradas en AP',
          correction: 'Aplicar la angulación de 10° hacia el talón (perpendicular al arco dorsal del pie).',
        },
      ],
    },
    clinicalIndications: ['Fractura de base de 5º metatarsiano (Jones)', 'Lesión de Lisfranc', 'Hallux valgus', 'Cuerpos extraños'],
    diagramType: 'pie-ap',
    proTip:
      'La angulación de 10° hacia el calcáneo compensa la inclinación natural del arco longitudinal y abre las articulaciones tarsometatarsianas.',
  },
  {
    id: 'tobillo-mortaja',
    regionId: 'extremidad-inferior',
    name: 'Tobillo AP Mortaja (15°–20° Rot. Interna) y Lateral',
    shortName: 'Tobillo Mortaja',
    code: 'INF-TOB',
    exposureProfile: 'extremity-small',
    referenceTechnique: {
      kvp: 60,
      mas: 4.5,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Supino o sentado con la pierna extendida sobre la mesa.',
      partPosition:
        'Para Mortaja: rotar internamente TODA la pierna y el pie 15°–20° hasta que la línea bimaleolar quede paralela al receptor; dorsiflexión suave (90°).',
      centralRay: 'Perpendicular al receptor, centrado en el punto medio entre ambos maléolos.',
      angulation: '0° (Pierna rotada 15°–20° internamente)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'No aplica.',
      collimation: 'Tercio distal de tibia/peroné hasta base del 5º metatarsiano.',
      protection: 'Delantal plomado gonadal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Mortaja tibioperoneoastragalina completamente abierta y uniforme (espacio medial, superior y lateral simétricos).',
        'Maléolo medial, maléolo lateral, cúpula astragalina y sindesmosis tibioperonea distal.',
      ],
      positioningChecks: [
        'Espacio claro tibioperoneo y espacio entre maléolo lateral y astrágalo completamente despejados.',
        'En Lateral: cúpula astragalina superpuesta, peroné distal proyectado sobre la mitad posterior de la tibia y base del 5º metatarsiano incluida.',
      ],
      exposureSharpness: [
        'Trabeculado óseo nítido y tejidos blandos perimaleolares visibles (edema lateral/medial).',
      ],
      commonErrors: [
        {
          error: 'Peroné superpuesto sobre el astrágalo',
          correction: 'Rotar internamente 15°–20° desde la cadera/pierna completa, no solo girando el pie.',
        },
      ],
    },
    clinicalIndications: ['Esguince severo / fractura bimaleolar o trimaleolar', 'Lesión de sindesmosis', 'Fractura osteocondral de astrágalo'],
    diagramType: 'tobillo-mortaja',
    proTip:
      'Incluye siempre la base del 5º metatarsiano en la lateral de tobillo: las fracturas por avulsión del peroneo corto suelen presentarse como "esguince de tobillo".',
  },
  {
    id: 'rodilla-ap',
    regionId: 'extremidad-inferior',
    name: 'Rodilla AP (Con o Sin Carga)',
    shortName: 'Rodilla AP',
    code: 'INF-ROD-AP',
    exposureProfile: 'extremity-large',
    referenceTechnique: {
      kvp: 66,
      mas: 7.5,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Decúbito supino (trauma) o bipedestación con carga bilateral (artrosis/gonartrosis).',
      partPosition: 'Pierna extendida, rotar suavemente hacia adentro 3°–5° para dejar la línea interepicondílea paralela al receptor.',
      centralRay:
        'Centrado 1.25 cm distal al vértice (polo inferior) de la rótula. Angulación según espesor del muslo (distancia EIAS a mesa): <19 cm = 3°–5° caudal; 19–24 cm = 0°; >24 cm = 3°–5° cefálica.',
      angulation: '0° (o ±5° según espesor del muslo)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'No aplica.',
      collimation: 'Tercio distal de fémur y tercio proximal de tibia/peroné.',
      protection: 'Delantal plomado gonadal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Espacio articular femorotibial completamente abierto y simétrico, cóndilos femorales, mesetas tibiales, espinas tibiales y cabeza del peroné.',
      ],
      positioningChecks: [
        'Rótula centrada sobre el fémur distal (sin rotación).',
        'Ligera superposición normal (~0.5 cm) de la cabeza del peroné con la tibia proximal.',
      ],
      exposureSharpness: [
        'Bordes de mesetas tibiales nítidos y sombra rotuliana visible a través del fémur distal.',
      ],
      commonErrors: [
        {
          error: 'Espacio articular cerrado',
          correction: 'Ajustar 5° cefálica en pacientes robustos o 5° caudal en delgados para quedar paralelo a la meseta tibial.',
        },
      ],
    },
    clinicalIndications: ['Gonartrosis (pedir con carga bilateral)', 'Fractura de meseta tibial', 'Trauma ligamentario', 'Control de prótesis'],
    diagramType: 'rodilla-ap',
    proTip:
      'Para evaluar artrosis real del cartílago, la rodilla AP DEBE hacerse en bipedestación con carga; en supino el espacio articular puede parecer falsamente normal.',
  },
  {
    id: 'rodilla-lat',
    regionId: 'extremidad-inferior',
    name: 'Rodilla Lateral (Mediolateral)',
    shortName: 'Rodilla Lateral',
    code: 'INF-ROD-LAT',
    exposureProfile: 'extremity-large',
    referenceTechnique: {
      kvp: 65,
      mas: 7.0,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Decúbito lateral sobre el lado afectado (o rayo horizontal en trauma agudo sin mover la pierna).',
      partPosition: 'Flexionar la rodilla 20°–30° (máximo 10° si se sospecha fractura de rótula); colocar soporte bajo el tobillo si es necesario para nivelar la tibia.',
      centralRay: 'Angulado 5° a 7° CEFÁLICO, entrando 2.5 cm distal al epicóndilo medial (compensa que el cóndilo medial es más largo que el lateral).',
      angulation: '5° – 7° Cefálica',
      angulationDegrees: 5,
      angulationDirection: 'Cefálica (Craneal)',
      respiration: 'No aplica.',
      collimation: 'Desde fémur distal y bolsa suprarrotuliana hasta tibia proximal.',
      protection: 'Delantal plomado gonadal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Rótula de perfil con espacio femororrotuliano abierto, cóndilos femorales superpuestos, mesetas tibiales y bursa suprarrotuliana.',
      ],
      positioningChecks: [
        'Superposición exacta de los bordes posteriores e inferiores de ambos cóndilos femorales.',
        'Cabeza del peroné ligeramente superpuesta en la tibia posterior.',
      ],
      exposureSharpness: [
        'Visualización clara de partes blandas suprarrotulianas para detectar derrame o lipohemartrosis (nivel grasa-líquido con rayo horizontal).',
      ],
      commonErrors: [
        {
          error: 'Cóndilos femorales desalineados verticalmente',
          correction: 'Confirmar la angulación cefálica de 5°–7° para superponer el cóndilo medial sobre el lateral.',
        },
      ],
    },
    clinicalIndications: ['Derrame articular / lipohemartrosis', 'Fractura de rótula', 'Osgood-Schlatter', 'Valoración femororrotuliana'],
    diagramType: 'rodilla-lat',
    proTip:
      'En trauma agudo de rodilla, haz la lateral con RAYO HORIZONTAL en supino: es la única forma de ver el nivel grasa-líquido (lipohemartrosis) signo de fractura intraarticular.',
  },
  {
    id: 'rotula-axial',
    regionId: 'extremidad-inferior',
    name: 'Rótula Axial Tangencial (Sunrise / Merchant)',
    shortName: 'Rótula Axial',
    code: 'INF-ROT-AX',
    exposureProfile: 'extremity-small',
    referenceTechnique: {
      kvp: 62,
      mas: 5.5,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Horizontal (Transversal)',
    },
    positioning: {
      patientPosition: 'Supino o sentado al borde de la mesa (Merchant: rodillas flexionadas 40° sobre soporte; Skyline/Settegast: flexión 45°–60° sosteniendo receptor sobre muslo o tibia).',
      partPosition: 'Músculos cuádriceps relajados, piernas paralelas sin rotación de los pies.',
      centralRay: 'Tangencial al espacio femororrotuliano (en Merchant: 30° caudal desde la horizontal hacia el receptor apoyado en las tibias).',
      angulation: '30° Caudal (Tangencial femororrotuliana)',
      angulationDegrees: -30,
      angulationDirection: 'Tangencial / Especial',
      respiration: 'No aplica.',
      collimation: 'Centrada a ambas articulaciones femororrotulianas.',
      protection: 'Delantal plomado pélvico.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Rótula en perfil axial, surco intercondíleo (tróclea femoral) y espacio articular femororrotuliano completamente abierto.',
      ],
      positioningChecks: [
        'Sin superposición de la tibia sobre la rótula; comparación bilateral simultánea ideal para evaluar subluxación.',
      ],
      exposureSharpness: [
        'Cortical posterior de la rótula y facetas medial/lateral nítidas.',
      ],
      commonErrors: [
        {
          error: 'Rótula proyectada sobre los cóndilos femorales',
          correction: 'Ajustar el ángulo tangencial del rayo paralelo a la cara posterior rotuliana.',
        },
      ],
    },
    clinicalIndications: ['Subluxación o luxación rotuliana', 'Condromalacia / artrosis femororrotuliana', 'Fractura vertical de rótula'],
    diagramType: 'rotula-axial',
    proTip:
      'El método de Merchant a 40° de flexión es el estándar actual porque permite detectar subluxaciones sutiles que desaparecen con flexiones forzadas > 90°.',
  },

  // ===================== PELVIS Y CADERA =====================
  {
    id: 'pelvis-ap',
    regionId: 'pelvis-cadera',
    name: 'Pelvis AP',
    shortName: 'Pelvis AP',
    code: 'PEL-AP',
    exposureProfile: 'abdomen-pelvis',
    referenceTechnique: {
      kvp: 82,
      mas: 24,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '35 × 43 cm (14 × 17")',
      orientation: 'Horizontal (Transversal)',
    },
    positioning: {
      patientPosition: 'Decúbito supino centrado en la línea media de la mesa.',
      partPosition:
        'SIN TRAUMA: rotar internamente ambas piernas y pies 15°–20° (juntar dedos gordos) para desenrollar los cuellos femorales. CON SOSPECHA DE FRACTURA DE CADERA: NO rotar la pierna afectada.',
      centralRay: 'Perpendicular al receptor, en el punto medio entre las EIAS y la sínfisis del pubis (~5 cm inferior a las EIAS).',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Suspender respiración.',
      collimation: 'Desde crestas ilíacas completas hasta por debajo de los trocánteres menores.',
      protection: 'Protector gonadal solo si no oculta el anillo pélvico o patología en estudio.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Anillo pélvico completo: ilion, isquion, pubis, sacro, articulaciones sacroilíacas, acetábulos y tercio proximal de ambos fémures.',
      ],
      positioningChecks: [
        'Sin rotación: alas ilíacas y agujeros obturadores completamente simétricos.',
        'Cuellos femorales en toda su longitud sin acortamiento; trocánteres menores apenas visibles en el borde medial (señal de rotación interna correcta de 15°–20°).',
      ],
      exposureSharpness: [
        'Líneas iliopectínea, ilioisquiática y arcos de Shenton nítidos.',
      ],
      commonErrors: [
        {
          error: 'Trocánteres menores muy prominentes y cuellos femorales acortados',
          correction: 'Rotar internamente ambas extremidades 15°–20° (solo si se ha descartado fractura aguda).',
        },
      ],
    },
    clinicalIndications: ['Fractura de cadera/pelvis', 'Coxartrosis', 'Displasia de cadera', 'Evaluación de prótesis total de cadera'],
    diagramType: 'pelvis-ap',
    proTip:
      'Si el paciente refiere traumatismo de cadera y ves el pie en rotación externa y acortado, NUNCA lo rotes internamente para la placa: podrías desplazar una fractura impactada.',
  },
  {
    id: 'cadera-axial',
    regionId: 'pelvis-cadera',
    name: 'Cadera Axiolateral de Trauma (Danelius-Miller)',
    shortName: 'Cadera Axial Trauma',
    code: 'PEL-CAD-AX',
    exposureProfile: 'abdomen-pelvis',
    referenceTechnique: {
      kvp: 86,
      mas: 42,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Grueso (1.2 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Decúbito supino sobre la mesa (sin mover la cadera lesionada).',
      partPosition:
        'Flexionar y elevar la pierna SANA apoyándola en un soporte fuera del trayecto del haz. Colocar receptor vertical con rejilla apoyado contra la cresta ilíaca del lado afectado, paralelo al cuello femoral (~45°).',
      centralRay: 'Horizontal, perpendicular al cuello femoral y al receptor (entra por la cara medial del muslo afectado).',
      angulation: '0° Horizontal (perpendicular al cuello femoral)',
      angulationDegrees: 0,
      angulationDirection: 'Tangencial / Especial',
      respiration: 'Suspender respiración.',
      collimation: 'Ajustada a la cabeza, cuello femoral y acetábulo para reducir radiación dispersa.',
      protection: 'Protección gonadal cuidadosa sin tapar cuello femoral.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Cabeza femoral, cuello femoral en perfil verdadero, trocánter mayor/menor y acetábulo sin superposición de la pierna contralateral.',
      ],
      positioningChecks: [
        'Sin corte de rejilla (grid cutoff): rayo exactamente perpendicular al plano del receptor vertical.',
        'Cuello femoral completamente despejado.',
      ],
      exposureSharpness: [
        'Penetración suficiente (85–90 kVp) para definir la cortical del cuello femoral y el ángulo de anteversión.',
      ],
      commonErrors: [
        {
          error: 'Imagen subexpuesta o con bandas por corte de rejilla',
          correction: 'Alinear rigurosamente el tubo horizontal perpendicular al receptor vertical con rejilla.',
        },
      ],
    },
    clinicalIndications: ['Fractura de cuello femoral (desplazamiento anteroposterior)', 'Control postoperatorio de clavo/prótesis de cadera'],
    diagramType: 'cadera-axial',
    proTip:
      'Elevar la pelvis afectada 3–5 cm sobre una almohadilla radiolúcida evita que la parte posterior de la cabeza femoral quede cortada por el borde de la mesa.',
  },

  // ===================== CRÁNEO Y CARA =====================
  {
    id: 'craneo-caldwell',
    regionId: 'craneo-cara',
    name: 'Cráneo PA Axial (Caldwell 15°)',
    shortName: 'Cráneo PA / Caldwell',
    code: 'CRA-CALD',
    exposureProfile: 'skull',
    referenceTechnique: {
      kvp: 76,
      mas: 18,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Bipedestación sentado o decúbito prono apoyando frente y nariz sobre el receptor.',
      partPosition: 'Línea orbitomeatal (LOM) estrictamente PERPENDICULAR al receptor; plano sagital medio sin rotación ni inclinación.',
      centralRay: 'Angulado 15° CAUDAL, saliendo exactamente por el nasión.',
      angulation: '15° Caudal',
      angulationDegrees: -15,
      angulationDirection: 'Caudal',
      respiration: 'Suspender respiración.',
      collimation: 'Incluir todo el contorno craneal (o colimar a senos frontales/etmoidales si el estudio es de SPN).',
      protection: 'Delantal plomado abdominal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Senos frontales y etmoidales anteriores, rebordes orbitarios, fisuras orbitarias superiores, crista galli y bóveda craneal.',
      ],
      positioningChecks: [
        'Sin rotación: distancia simétrica desde los rebordes orbitarios laterales hasta los bordes laterales del cráneo.',
        'Peñascos (crestas petrosas) proyectados exactamente en el TERCIO INFERIOR de las órbitas (confirma LOM perpendicular + 15° caudal).',
      ],
      exposureSharpness: [
        'Bordes orbitarios y senos frontales nítidos sin borrosidad de movimiento.',
      ],
      commonErrors: [
        {
          error: 'Peñascos demasiado altos cubriendo las órbitas',
          correction: 'Verificar que la LOM esté perpendicular al detector y que la angulación sea 15° caudal (hacia los pies).',
        },
      ],
    },
    clinicalIndications: ['Sinusitis frontal y etmoidal', 'Trauma craneofacial', 'Evaluación de órbitas'],
    diagramType: 'craneo-caldwell',
    proTip:
      'Regla de oro de los peñascos: en Caldwell 15° deben caer en el tercio inferior de las órbitas; si haces 0° (PA pura) llenan toda la órbita.',
  },
  {
    id: 'craneo-lat',
    regionId: 'craneo-cara',
    name: 'Cráneo Lateral',
    shortName: 'Cráneo Lateral',
    code: 'CRA-LAT',
    exposureProfile: 'skull',
    referenceTechnique: {
      kvp: 72,
      mas: 14,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Horizontal (Transversal)',
    },
    positioning: {
      patientPosition: 'Semiprono o sentado con el lado de interés pegado al receptor.',
      partPosition: 'Plano sagital medio estrictamente PARALELO al receptor; línea interpupilar PERPENDICULAR al receptor; línea infraorbitomeatal paralela al borde transversal.',
      centralRay: 'Perpendicular al receptor, entrando 5 cm superior al conducto auditivo externo (CAE).',
      angulation: '0° (Perpendicular)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Suspender respiración.',
      collimation: 'Bóveda craneal completa desde vértex hasta mandíbula/C1.',
      protection: 'Delantal plomado.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Bóveda craneal completa, silla turca de perfil, seno esfenoidal, techos orbitarios y articulaciones temporomandibulares.',
      ],
      positioningChecks: [
        'Lateral verdadera: techos orbitarios, ramas mandibulares, alas mayores del esfenoides y conductos auditivos exactamente superpuestos.',
        'Silla turca sin rotación (apófisis clinoides anteriores y posteriores superpuestas).',
      ],
      exposureSharpness: [
        'Tablas interna y externa del cráneo y patrón vascular diploico bien definidos.',
      ],
      commonErrors: [
        {
          error: 'Techos orbitarios separados verticalmente (inclinación)',
          correction: 'Nivelar la línea interpupilar perpendicular al detector.',
        },
      ],
    },
    clinicalIndications: ['Fractura craneal', 'Evaluación de silla turca y seno esfenoidal', 'Cuerpos extraños', 'Estudio de senos paranasales'],
    diagramType: 'craneo-lat',
    proTip:
      'En trauma craneal agudo, realizar siempre con rayo horizontal para detectar niveles hidroaéreos en el seno esfenoidal (signo indirecto de fractura de base de cráneo).',
  },
  {
    id: 'waters',
    regionId: 'craneo-cara',
    name: 'Waters (Parietoacantial — Senos Maxilares y Cara)',
    shortName: 'Waters (SPN / Cara)',
    code: 'CRA-WAT',
    exposureProfile: 'skull',
    referenceTechnique: {
      kvp: 76,
      mas: 18,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: true,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '24 × 30 cm (10 × 12")',
      orientation: 'Vertical (Longitudinal)',
    },
    positioning: {
      patientPosition: 'Bipedestación sentado frente al Bucky mural (OBLIGATORIO en bipedestación para ver niveles hidroaéreos en senos maxilares).',
      partPosition: 'Extender el cuello apoyando SOLO el mentón contra el receptor, de modo que la línea mentomeatal (LMM) quede perpendicular y la LOM forme 37° con el receptor.',
      centralRay: 'Horizontal y perpendicular al receptor, saliendo exactamente por el acantión (base de la nariz).',
      angulation: '0° Horizontal (Cabeza extendida 37°)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Suspender respiración.',
      collimation: 'Ajustada a la región facial y senos paranasales.',
      protection: 'Delantal plomado abdominal.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Senos maxilares completamente despejados, rebordes orbitarios inferiores, huesos malares (cigomáticos), arcos cigomáticos y tabique nasal.',
      ],
      positioningChecks: [
        'Peñascos proyectados justo POR DEBAJO de los pisos de los senos maxilares (confirma extensión exacta de 37°).',
        'Sin rotación: simetría de arcos cigomáticos y distancias órbita-borde craneal.',
      ],
      exposureSharpness: [
        'Contraste nítido para identificar engrosamiento mucoso, velamiento o niveles hidroaéreos en senos maxilares.',
      ],
      commonErrors: [
        {
          error: 'Peñascos tapan la mitad inferior de los senos maxilares',
          correction: 'Extender un poco más el cuello (subir la frente) hasta que la LOM forme 37°.',
        },
      ],
    },
    clinicalIndications: ['Sinusitis maxilar (niveles hidroaéreos)', 'Fractura de piso de órbita (blow-out)', 'Fractura de malar / arco cigomático (Le Fort)'],
    diagramType: 'waters',
    proTip:
      'Si el médico pide evaluar el seno esfenoidal en la misma placa, haz Waters con boca abierta para proyectar el seno esfenoidal a través de la cavidad oral.',
  },
  {
    id: 'huesos-nasales',
    regionId: 'craneo-cara',
    name: 'Huesos Propios de la Nariz (Lateral)',
    shortName: 'Huesos Nasales',
    code: 'CRA-NAS',
    exposureProfile: 'extremity-small',
    referenceTechnique: {
      kvp: 52,
      mas: 2.5,
      sidCm: 100,
      portableSidCm: 100,
      useGridInFixedRoom: false,
      focalSpot: 'Fino (0.6 mm)',
      receptorSize: '18 × 24 cm (8 × 10")',
      orientation: 'Horizontal (Transversal)',
    },
    positioning: {
      patientPosition: 'Sentado o semiprono en lateral estricta de la cabeza.',
      partPosition: 'Plano sagital medio paralelo al receptor, línea interpupilar perpendicular al receptor.',
      centralRay: 'Perpendicular al receptor, centrado 1.25 cm distal al nasión (puente nasal).',
      angulation: '0° (Perpendicular · Sin rejilla)',
      angulationDegrees: 0,
      angulationDirection: 'Perpendicular (0°)',
      respiration: 'Suspender respiración.',
      collimation: 'Colimación muy cerrada (8 × 10 cm) exclusivamente sobre los huesos nasales y espina nasal anterior.',
      protection: 'Delantal plomado.',
    },
    evaluationCriteria: {
      anatomyShown: [
        'Huesos propios nasales, sutura nasofrontal, espina nasal anterior y tejidos blandos de la pirámide nasal.',
      ],
      positioningChecks: [
        'Perfil lateral verdadero sin rotación.',
      ],
      exposureSharpness: [
        'Técnica blanda (50–55 kVp, foco fino, sin rejilla) para no quemar el hueso nasal delgado y apreciar fracturas lineales finas.',
      ],
      commonErrors: [
        {
          error: 'Huesos nasales quemados (sobreexpuestos)',
          correction: 'Usar técnica de extremidad pequeña sin rejilla (50–55 kVp, 2–3 mAs).',
        },
      ],
    },
    clinicalIndications: ['Trauma nasal', 'Sospecha de fractura de huesos propios de la nariz'],
    diagramType: 'huesos-nasales',
    proTip:
      'Se recomienda tomar ambos perfiles (derecho e izquierdo) para comparar desplazamientos y diferenciar líneas de fractura de surcos vasculares normales.',
  },
];
