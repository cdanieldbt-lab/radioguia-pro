import * as THREE from 'three';
import { DiagramType, ExamMode, RegionId } from '../types/radiology';

export interface SceneBuildParams {
  diagramType: DiagramType;
  regionId: RegionId;
  examMode: ExamMode;
  angulationDegrees: number;
  sidCm: number;
}

export interface BuiltSceneHandles {
  root: THREE.Group;
  targetPulse: THREE.Mesh;
  focusPoint: THREE.Vector3;
  cameras: {
    threeQuarter: THREE.Vector3;
    tubeView: THREE.Vector3;
    sideView: THREE.Vector3;
  };
}

interface PosePreset {
  /** Postura del cuerpo */
  posture:
    | 'standing-facing-bucky' // PA (pecho/frente hacia Bucky en +Z)
    | 'standing-back-bucky' // AP (espalda hacia Bucky en +Z)
    | 'standing-left-bucky' // Lateral izquierdo contra Bucky
    | 'standing-lordotic' // Espalda inclinada atrás hacia Bucky
    | 'standing-oblique-45' // Oblicua 45° (Y escápula)
    | 'supine' // Decúbito supino (mesa o cama)
    | 'fowler' // Semisentado 45° en cama (Tórax AP UCI)
    | 'prone' // Decúbito prono (Caldwell/Waters en mesa)
    | 'lateral-decubitus' // Decúbito lateral izquierdo
    | 'oblique-supine' // Oblicua lumbar 45°
    | 'seated-hand'; // Sentado apoyando brazo/mano en mesa
  /** Punto exacto de impacto del Rayo Central en coordenadas locales del cuerpo (antes de moverlo) */
  localTarget: THREE.Vector3;
  /** Dirección desde donde viene el haz (vector unitario aproximado del punto de impacto HACIA el tubo) */
  beamFromDir: THREE.Vector3;
  /** Tamaño visual del rectángulo de colimación (ancho, alto en unidades 3D) */
  collimationSize: [number, number];
  /** Distancia de zoom de cámara para encuadrar bien la región (cabeza/mano más cerca, tórax/cuerpo más amplio) */
  cameraDistance: number;
  /** Elevación de brazos si aplica */
  armsMode?: 'hips' | 'raised' | 'sides' | 'extended-forward' | 'table-hand';
  /** Inclinación especial de cabeza (ej. Waters 37°) */
  headTiltX?: number;
  /** Flexión de rodillas (ej. Lumbar AP / Rótula) */
  kneesBent?: boolean;
  /** Detector vertical cross-table en cama */
  crossTableDetector?: boolean;
}

function getPosePreset(
  type: DiagramType,
  _regionId: RegionId,
  examMode: ExamMode
): PosePreset {
  const isStanding = examMode === 'de-pie';
  const isBed = examMode === 'cama';

  // ---------------- TÓRAX ----------------
  if (type === 'torax-pa') {
    if (isStanding) {
      return {
        posture: 'standing-facing-bucky',
        localTarget: new THREE.Vector3(0, 1.32, -0.11), // T7 posterior (entra por espalda en PA)
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: [0.42, 0.46],
        cameraDistance: 2.35,
        armsMode: 'hips',
      };
    }
    if (isBed) {
      return {
        posture: 'fowler',
        localTarget: new THREE.Vector3(0, 1.32, 0.12), // T7 anterior en AP semisentado
        beamFromDir: new THREE.Vector3(0, 0.65, 0.76),
        collimationSize: [0.42, 0.44],
        cameraDistance: 2.35,
        armsMode: 'sides',
      };
    }
    return {
      posture: 'supine',
      localTarget: new THREE.Vector3(0, 1.32, 0.12),
      beamFromDir: new THREE.Vector3(0, 1, 0),
      collimationSize: [0.42, 0.44],
      cameraDistance: 2.35,
      armsMode: 'sides',
    };
  }

  if (type === 'torax-ap-portatil') {
    return {
      posture: isBed ? 'fowler' : 'supine',
      localTarget: new THREE.Vector3(0, 1.32, 0.12),
      beamFromDir: isBed ? new THREE.Vector3(0, 0.65, 0.76) : new THREE.Vector3(0, 1, 0),
      collimationSize: [0.44, 0.42],
      cameraDistance: 2.35,
      armsMode: 'sides',
    };
  }

  if (type === 'torax-lat') {
    return {
      posture: isStanding ? 'standing-left-bucky' : 'supine',
      localTarget: isStanding
        ? new THREE.Vector3(0.14, 1.32, 0) // Entra por flanco derecho hacia Bucky en izq.
        : new THREE.Vector3(0.14, 1.32, 0),
      beamFromDir: new THREE.Vector3(0, 0, -1),
      collimationSize: [0.34, 0.46],
      cameraDistance: 2.35,
      armsMode: 'raised',
      crossTableDetector: isBed,
    };
  }

  if (type === 'torax-lordotica') {
    if (isStanding) {
      return {
        posture: 'standing-lordotic',
        localTarget: new THREE.Vector3(0, 1.36, 0.12),
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: [0.4, 0.36],
        cameraDistance: 2.3,
        armsMode: 'hips',
      };
    }
    return {
      posture: 'supine',
      localTarget: new THREE.Vector3(0, 1.36, 0.12),
      beamFromDir: new THREE.Vector3(0, 1, 0),
      collimationSize: [0.4, 0.36],
      cameraDistance: 2.3,
      armsMode: 'sides',
    };
  }

  // ---------------- ABDOMEN ----------------
  if (type === 'abdomen-ap' || type === 'abdomen-bipe') {
    if (isStanding) {
      return {
        posture: 'standing-back-bucky',
        localTarget: new THREE.Vector3(0, 1.12, 0.12), // 5 cm sobre crestas
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: [0.38, 0.48],
        cameraDistance: 2.35,
        armsMode: 'sides',
      };
    }
    if (isBed && type === 'abdomen-bipe') {
      return {
        posture: 'lateral-decubitus',
        localTarget: new THREE.Vector3(0, 1.12, 0.12),
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: [0.38, 0.46],
        cameraDistance: 2.35,
        armsMode: 'raised',
        crossTableDetector: true,
      };
    }
    return {
      posture: 'supine',
      localTarget: new THREE.Vector3(0, 1.06, 0.12), // Crestas ilíacas
      beamFromDir: new THREE.Vector3(0, 1, 0),
      collimationSize: [0.38, 0.48],
      cameraDistance: 2.35,
      armsMode: 'sides',
      kneesBent: true,
    };
  }

  // ---------------- COLUMNA ----------------
  if (type === 'cervical-ap' || type === 'odontoides') {
    return {
      posture: isStanding ? 'standing-back-bucky' : 'supine',
      localTarget: new THREE.Vector3(0, type === 'odontoides' ? 1.62 : 1.54, 0.08),
      beamFromDir: isStanding ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0),
      collimationSize: type === 'odontoides' ? [0.14, 0.14] : [0.22, 0.28],
      cameraDistance: 1.55,
      armsMode: 'sides',
    };
  }

  if (type === 'cervical-lat') {
    return {
      posture: isStanding ? 'standing-left-bucky' : 'supine',
      localTarget: new THREE.Vector3(0.08, 1.54, 0),
      beamFromDir: new THREE.Vector3(0, 0, -1),
      collimationSize: [0.24, 0.28],
      cameraDistance: 1.65,
      armsMode: 'sides',
      crossTableDetector: !isStanding,
    };
  }

  if (type === 'dorsal-ap' || type === 'lumbar-ap') {
    const yTarget = type === 'dorsal-ap' ? 1.32 : 1.08;
    return {
      posture: isStanding ? 'standing-back-bucky' : 'supine',
      localTarget: new THREE.Vector3(0, yTarget, 0.12),
      beamFromDir: isStanding ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0),
      collimationSize: [0.22, 0.46],
      cameraDistance: 2.2,
      armsMode: 'sides',
      kneesBent: !isStanding,
    };
  }

  if (type === 'lumbar-lat') {
    if (isStanding) {
      return {
        posture: 'standing-left-bucky',
        localTarget: new THREE.Vector3(0.14, 1.08, -0.02),
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: [0.24, 0.44],
        cameraDistance: 2.2,
        armsMode: 'raised',
      };
    }
    if (isBed) {
      return {
        posture: 'supine',
        localTarget: new THREE.Vector3(0.14, 1.08, 0),
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: [0.24, 0.44],
        cameraDistance: 2.2,
        armsMode: 'raised',
        crossTableDetector: true,
      };
    }
    return {
      posture: 'lateral-decubitus',
      localTarget: new THREE.Vector3(0, 1.08, 0.14),
      beamFromDir: new THREE.Vector3(0, 1, 0),
      collimationSize: [0.24, 0.44],
      cameraDistance: 2.2,
      armsMode: 'extended-forward',
      kneesBent: true,
    };
  }

  if (type === 'lumbar-oblicua') {
    return {
      posture: isStanding ? 'standing-oblique-45' : 'oblique-supine',
      localTarget: new THREE.Vector3(0.04, 1.1, 0.12),
      beamFromDir: isStanding ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0),
      collimationSize: [0.24, 0.42],
      cameraDistance: 2.2,
      armsMode: 'sides',
    };
  }

  // ---------------- PELVIS Y CADERA ----------------
  if (type === 'pelvis-ap') {
    return {
      posture: 'supine',
      localTarget: new THREE.Vector3(0, 0.94, 0.12), // 5 cm bajo EIAS
      beamFromDir: new THREE.Vector3(0, 1, 0),
      collimationSize: [0.44, 0.36],
      cameraDistance: 2.15,
      armsMode: 'sides',
    };
  }

  if (type === 'cadera-axial') {
    return {
      posture: 'supine',
      localTarget: new THREE.Vector3(0.11, 0.92, 0.06),
      beamFromDir: new THREE.Vector3(-0.75, 0.15, 0.65),
      collimationSize: [0.26, 0.28],
      cameraDistance: 2.0,
      armsMode: 'sides',
      crossTableDetector: true,
    };
  }

  // ---------------- CRÁNEO Y CARA ----------------
  if (type === 'craneo-caldwell' || type === 'waters') {
    const isWaters = type === 'waters';
    if (isStanding) {
      return {
        posture: 'standing-facing-bucky',
        localTarget: new THREE.Vector3(0, isWaters ? 1.66 : 1.71, -0.11), // Entra occipital, sale Nasión/Acantión
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: isWaters ? [0.22, 0.24] : [0.26, 0.28],
        cameraDistance: 1.35,
        headTiltX: isWaters ? -0.45 : 0, // Mentón apoyado en Waters (extensión 37°)
        armsMode: 'sides',
      };
    }
    if (isBed) {
      return {
        posture: 'supine',
        localTarget: new THREE.Vector3(0, isWaters ? 1.66 : 1.71, 0.11), // AP Inverso: entra directo en Nasión/Acantión
        beamFromDir: new THREE.Vector3(0, 1, 0),
        collimationSize: isWaters ? [0.22, 0.24] : [0.26, 0.28],
        cameraDistance: 1.35,
        armsMode: 'sides',
      };
    }
    return {
      posture: 'prone',
      localTarget: new THREE.Vector3(0, isWaters ? 1.66 : 1.71, -0.11),
      beamFromDir: new THREE.Vector3(0, 1, 0),
      collimationSize: isWaters ? [0.22, 0.24] : [0.26, 0.28],
      cameraDistance: 1.35,
      headTiltX: isWaters ? -0.45 : 0,
      armsMode: 'sides',
    };
  }

  if (type === 'craneo-lat' || type === 'huesos-nasales') {
    const isNasal = type === 'huesos-nasales';
    if (isStanding) {
      return {
        posture: 'standing-left-bucky',
        localTarget: new THREE.Vector3(0.09, isNasal ? 1.68 : 1.72, isNasal ? 0.08 : 0.01),
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: isNasal ? [0.1, 0.1] : [0.28, 0.26],
        cameraDistance: 1.3,
        armsMode: 'sides',
      };
    }
    if (isBed) {
      return {
        posture: 'supine',
        localTarget: new THREE.Vector3(0.09, isNasal ? 1.68 : 1.72, isNasal ? 0.08 : 0.01),
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: isNasal ? [0.1, 0.1] : [0.28, 0.26],
        cameraDistance: 1.3,
        armsMode: 'sides',
        crossTableDetector: true,
      };
    }
    return {
      posture: 'lateral-decubitus',
      localTarget: new THREE.Vector3(0.09, isNasal ? 1.68 : 1.72, isNasal ? 0.08 : 0.01),
      beamFromDir: new THREE.Vector3(0, 1, 0),
      collimationSize: isNasal ? [0.1, 0.1] : [0.28, 0.26],
      cameraDistance: 1.3,
      armsMode: 'sides',
    };
  }

  // ---------------- EXTREMIDAD SUPERIOR ----------------
  if (type === 'hombro-ap' || type === 'hombro-y') {
    const isY = type === 'hombro-y';
    return {
      posture: isStanding
        ? isY
          ? 'standing-oblique-45'
          : 'standing-back-bucky'
        : 'supine',
      localTarget: new THREE.Vector3(0.19, 1.43, 0.08), // Coracoides
      beamFromDir: isStanding ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0),
      collimationSize: [0.26, 0.28],
      cameraDistance: 1.65,
      armsMode: 'sides',
    };
  }

  if (type === 'mano-pa' || type === 'muneca-pa' || type === 'escafoides' || type === 'codo-ap') {
    const targetZ = type === 'codo-ap' ? 0.24 : type === 'mano-pa' ? 0.5 : 0.42;
    return {
      posture: 'seated-hand',
      localTarget: new THREE.Vector3(0.16, 0.9, targetZ),
      beamFromDir: new THREE.Vector3(0, 1, 0),
      collimationSize: type === 'escafoides' ? [0.12, 0.14] : [0.18, 0.24],
      cameraDistance: 1.35,
      armsMode: 'table-hand',
    };
  }

  // ---------------- EXTREMIDAD INFERIOR ----------------
  if (type === 'rodilla-ap' || type === 'rodilla-lat' || type === 'rotula-axial') {
    if (isStanding && type === 'rodilla-ap') {
      return {
        posture: 'standing-back-bucky',
        localTarget: new THREE.Vector3(0, 0.5, 0.08),
        beamFromDir: new THREE.Vector3(0, 0, -1),
        collimationSize: [0.3, 0.28],
        cameraDistance: 1.65,
        armsMode: 'sides',
      };
    }
    return {
      posture: type === 'rodilla-lat' && !isBed ? 'lateral-decubitus' : 'supine',
      localTarget: new THREE.Vector3(0.09, 0.5, 0.08),
      beamFromDir:
        type === 'rodilla-lat' && isBed
          ? new THREE.Vector3(0, 0, -1)
          : new THREE.Vector3(0, 1, 0),
      collimationSize: [0.24, 0.28],
      cameraDistance: 1.65,
      armsMode: 'sides',
      kneesBent: type === 'rotula-axial' || type === 'rodilla-lat',
      crossTableDetector: type === 'rodilla-lat' && isBed,
    };
  }

  // Pie / Tobillo
  return {
    posture: isStanding ? 'standing-back-bucky' : 'supine',
    localTarget: new THREE.Vector3(0.09, type === 'pie-ap' ? 0.08 : 0.14, 0.08),
    beamFromDir: isStanding ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0),
    collimationSize: [0.2, 0.24],
    cameraDistance: 1.45,
    armsMode: 'sides',
    kneesBent: type === 'pie-ap' && !isStanding,
  };
}

/** Construye un maniquí anatómico 3D articulado con referencias faciales y óseas sutiles */
function buildHumanMannequin(pose: PosePreset): THREE.Group {
  const human = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.45,
    metalness: 0.08,
  });
  const jointMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.4,
    metalness: 0.15,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.25,
    roughness: 0.3,
  });

  // Cabeza + cara (órbitas, nariz/nasión y orejas/CAE para orientación inequívoca)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.69, 0);
  if (pose.headTiltX) headGroup.rotation.x = pose.headTiltX;

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.105, 24, 20), skinMat);
  cranium.scale.set(0.88, 1.06, 0.96);
  headGroup.add(cranium);

  // Nariz (marca Nasión y Acantión hacia +Z frontal)
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.042, 12), skinMat);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, -0.006, 0.104);
  headGroup.add(nose);

  // Órbitas (ojos sutiles hacia +Z frontal)
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.3 });
  [-0.032, 0.032].forEach((x) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 12), eyeMat);
    eye.position.set(x, 0.015, 0.088);
    headGroup.add(eye);
  });

  // Orejas / CAE (izquierda y derecha en ±X)
  [-0.092, 0.092].forEach((x) => {
    const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.012, 12), accentMat);
    ear.rotation.z = Math.PI / 2;
    ear.position.set(x, -0.012, -0.005);
    headGroup.add(ear);
  });

  human.add(headGroup);

  // Cuello
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.11, 16), skinMat);
  neck.position.set(0, 1.54, 0);
  human.add(neck);

  // Tórax / Tronco superior
  const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.24, 12, 20), skinMat);
  chest.scale.set(1.22, 1.0, 0.72);
  chest.position.set(0, 1.32, 0);
  human.add(chest);

  // Abdomen / Cintura
  const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.148, 0.22, 20), skinMat);
  abdomen.scale.set(1.12, 1.0, 0.72);
  abdomen.position.set(0, 1.09, 0);
  human.add(abdomen);

  // Pelvis / Caderas
  const pelvis = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.1, 12, 20), skinMat);
  pelvis.rotation.z = Math.PI / 2;
  pelvis.scale.set(0.82, 1.0, 0.76);
  pelvis.position.set(0, 0.94, 0);
  human.add(pelvis);

  // Hombros y Brazos
  [-1, 1].forEach((side) => {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.056, 16, 16), jointMat);
    shoulder.position.set(side * 0.205, 1.43, 0);
    human.add(shoulder);

    const armGroup = new THREE.Group();
    armGroup.position.set(side * 0.205, 1.43, 0);

    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.22, 8, 14), skinMat);
    upperArm.position.set(0, -0.14, 0);
    armGroup.add(upperArm);

    const forearmGroup = new THREE.Group();
    forearmGroup.position.set(0, -0.28, 0);
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.21, 8, 14), skinMat);
    forearm.position.set(0, -0.13, 0);
    forearmGroup.add(forearm);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, 0.025), jointMat);
    hand.position.set(0, -0.28, 0);
    forearmGroup.add(hand);

    armGroup.add(forearmGroup);

    if (pose.armsMode === 'raised') {
      armGroup.rotation.x = -Math.PI * 0.88;
      forearmGroup.rotation.z = -side * 0.35;
    } else if (pose.armsMode === 'hips') {
      armGroup.rotation.z = side * 0.42;
      armGroup.rotation.x = -0.22;
      forearmGroup.rotation.z = -side * 0.85;
    } else if (pose.armsMode === 'extended-forward') {
      armGroup.rotation.x = -Math.PI * 0.48;
    } else if (pose.armsMode === 'table-hand' && side === 1) {
      armGroup.rotation.x = -Math.PI * 0.25;
      forearmGroup.rotation.x = -Math.PI * 0.25;
    } else {
      armGroup.rotation.z = side * 0.1;
    }

    human.add(armGroup);
  });

  // Piernas (articuladas en cadera y rodilla)
  [-1, 1].forEach((side) => {
    const legGroup = new THREE.Group();
    legGroup.position.set(side * 0.095, 0.88, 0);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.064, 0.32, 10, 16), skinMat);
    thigh.position.set(0, -0.2, 0);
    legGroup.add(thigh);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 14), jointMat);
    knee.position.set(0, -0.39, 0);
    legGroup.add(knee);

    const shinGroup = new THREE.Group();
    shinGroup.position.set(0, -0.39, 0);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.33, 10, 16), skinMat);
    shin.position.set(0, -0.2, 0);
    shinGroup.add(shin);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.05, 0.19), jointMat);
    foot.position.set(0, -0.4, 0.055);
    shinGroup.add(foot);

    legGroup.add(shinGroup);

    if (pose.kneesBent) {
      legGroup.rotation.x = -0.58;
      shinGroup.rotation.x = 1.05;
    }

    human.add(legGroup);
  });

  return human;
}

/** Construye el cabezal del tubo de rayos X + colimador */
function buildXRayTube(): THREE.Group {
  const tube = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.3,
    metalness: 0.4,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.45,
    metalness: 0.35,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.4,
  });

  // Carcasa cilíndrica del tubo
  const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.32, 20), bodyMat);
  housing.rotation.z = Math.PI / 2;
  tube.add(housing);

  // Colimador (apunta hacia -Y en espacio local del tubo)
  const collimator = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.15), darkMat);
  collimator.position.set(0, -0.12, 0);
  tube.add(collimator);

  // Ventana luminosa del colimador
  const windowGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), accentMat);
  windowGlow.rotation.x = Math.PI / 2;
  windowGlow.position.set(0, -0.181, 0);
  tube.add(windowGlow);

  return tube;
}

/** Construye Bucky Mural, Mesa Radiológica o Cama Hospitalaria + Flat Panel DR */
function buildApparatus(examMode: ExamMode, pose: PosePreset): THREE.Group {
  const app = new THREE.Group();

  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.5,
    metalness: 0.4,
  });
  const surfaceMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.6,
    metalness: 0.15,
  });
  const panelMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.25,
  });

  if (examMode === 'de-pie') {
    // Bucky Mural físico en Z = +0.26
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.05, 0.12), frameMat);
    stand.position.set(0, 1.025, 0.38);
    app.add(stand);

    const buckyBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.66, 0.08), surfaceMat);
    buckyBox.position.set(0, Math.max(0.45, Math.min(1.65, pose.localTarget.y)), 0.27);
    app.add(buckyBox);

    const activePanel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.54, 0.015), panelMat);
    activePanel.position.set(0, buckyBox.position.y, 0.225);
    app.add(activePanel);
  } else if (examMode === 'mesa') {
    // Mesa Radiológica con Bucky físico
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.72, 1.15), frameMat);
    base.position.set(0, 0.36, 0);
    app.add(base);

    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.06, 2.15), surfaceMat);
    tableTop.position.set(0, 0.75, 0);
    app.add(tableTop);

    // Bucky / Flat Panel bajo el tablero
    const buckyTray = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.03, 0.54), panelMat);
    buckyTray.position.set(0, 0.71, 0);
    app.add(buckyTray);
  } else {
    // Cama Hospitalaria + Flat Panel DR inalámbrico
    const mattressMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a5f,
      roughness: 0.85,
      metalness: 0.05,
    });
    const bedBase = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.12, 2.1), frameMat);
    bedBase.position.set(0, 0.6, 0);
    app.add(bedBase);

    // Patas de la cama
    [
      [-0.42, -0.95],
      [0.42, -0.95],
      [-0.42, 0.95],
      [0.42, 0.95],
    ].forEach(([x, z]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.56, 10), frameMat);
      leg.position.set(x, 0.28, z);
      app.add(leg);
    });

    // Cabecera
    const headboard = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.62, 0.06), frameMat);
    headboard.position.set(0, 0.9, -1.04);
    app.add(headboard);

    // Colchón
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 2.02), mattressMat);
    mattress.position.set(0, 0.72, 0);
    app.add(mattress);

    // Flat Panel DR inalámbrico libre
    const flatPanel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.025, 0.46), panelMat);
    if (pose.posture === 'fowler') {
      // Respaldo inclinado ~45° en cama UCI
      flatPanel.position.set(0, 1.02, -0.45);
      flatPanel.rotation.x = Math.PI * 0.28;
    } else if (pose.crossTableDetector) {
      flatPanel.position.set(-0.28, 1.05, -0.2);
      flatPanel.rotation.z = Math.PI / 2;
    } else {
      flatPanel.position.set(0, 0.8, 0);
    }
    app.add(flatPanel);
  }

  // Rejilla de piso sutil para referencia espacial
  const grid = new THREE.GridHelper(4.5, 18, 0x1e3a5f, 0x0f1f36);
  grid.position.y = 0;
  app.add(grid);

  return app;
}

export function buildRadiologyScene(params: SceneBuildParams): BuiltSceneHandles {
  const root = new THREE.Group();
  const pose = getPosePreset(params.diagramType, params.regionId, params.examMode);

  // 1. Aparato (Bucky Mural / Mesa / Cama)
  const apparatus = buildApparatus(params.examMode, pose);
  root.add(apparatus);

  // 2. Maniquí anatómico 3D posicionado según postura
  const human = buildHumanMannequin(pose);

  if (pose.posture === 'standing-facing-bucky') {
    human.position.set(0, 0, 0.04);
  } else if (pose.posture === 'standing-back-bucky') {
    human.rotation.y = Math.PI;
    human.position.set(0, 0, 0.04);
  } else if (pose.posture === 'standing-left-bucky') {
    human.rotation.y = Math.PI / 2;
    human.position.set(0, 0, 0.04);
  } else if (pose.posture === 'standing-lordotic') {
    human.rotation.y = Math.PI;
    human.rotation.x = 0.34;
    human.position.set(0, 0, -0.18);
  } else if (pose.posture === 'standing-oblique-45') {
    human.rotation.y = Math.PI * 0.72;
    human.position.set(0, 0, 0.04);
  } else if (pose.posture === 'supine') {
    human.rotation.x = -Math.PI / 2;
    human.position.set(0, params.examMode === 'cama' ? 0.92 : 0.9, 0.92);
  } else if (pose.posture === 'fowler') {
    human.rotation.x = -Math.PI * 0.25;
    human.position.set(0, 0.36, 0.45);
  } else if (pose.posture === 'prone') {
    human.rotation.x = Math.PI / 2;
    human.rotation.z = Math.PI;
    human.position.set(0, 0.9, -0.92);
  } else if (pose.posture === 'lateral-decubitus') {
    human.rotation.x = -Math.PI / 2;
    human.rotation.z = -Math.PI / 2;
    human.position.set(0, params.examMode === 'cama' ? 0.94 : 0.92, 0.92);
  } else if (pose.posture === 'oblique-supine') {
    human.rotation.x = -Math.PI / 2;
    human.rotation.z = -Math.PI / 4;
    human.position.set(0, 0.92, 0.92);
  } else if (pose.posture === 'seated-hand') {
    human.position.set(-0.22, 0.05, -0.45);
  }

  root.add(human);
  human.updateMatrixWorld(true);

  // 3. Calcular punto exacto de disparo (Rayo Central) en coordenadas de mundo
  const worldTarget = pose.localTarget.clone().applyMatrix4(human.matrixWorld);

  // 4. Calcular dirección y posición del Tubo de Rayos X aplicando la angulación exacta
  const beamDir = pose.beamFromDir.clone().normalize();
  const angleRad = THREE.MathUtils.degToRad(params.angulationDegrees);

  if (params.examMode === 'de-pie') {
    // En bipedestación, el haz viene desde -Z hacia +Z (Bucky mural).
    // Cefálica (+) = tubo más abajo apuntando hacia arriba; Caudal (-) = tubo más arriba apuntando hacia abajo.
    beamDir.set(0, -Math.sin(angleRad), -Math.cos(angleRad)).normalize();
  } else if (!pose.crossTableDetector) {
    // En mesa/cama vertical, el haz viene desde +Y hacia abajo (-Y).
    // Cefálica (+) = tubo desplazado hacia los pies (+Z) apuntando hacia la cabeza (-Z).
    beamDir.set(0, Math.cos(angleRad), Math.sin(angleRad)).normalize();
  }

  // Distancia visual proporcional a DFI (100 cm -> 0.85 u, 180 cm -> 1.25 u)
  const visualSid = 0.65 + (Math.min(200, Math.max(90, params.sidCm)) - 90) * 0.0055;
  const tubePos = worldTarget.clone().addScaledVector(beamDir, visualSid);

  // 5. Colocar Tubo de Rayos X apuntando exactamente al worldTarget
  const tube = buildXRayTube();
  tube.position.copy(tubePos);
  // Orientar eje -Y del tubo hacia worldTarget
  const downAxis = new THREE.Vector3(0, -1, 0);
  const toTargetDir = worldTarget.clone().sub(tubePos).normalize();
  tube.quaternion.setFromUnitVectors(downAxis, toTargetDir);
  root.add(tube);

  // 6. Haz luminoso de colimación 3D (pirámide translúcida amarilla) + Cuadro de colimación en el cuerpo
  const [colW, colH] = pose.collimationSize;
  const beamLength = tubePos.distanceTo(worldTarget);
  const coneRadius = Math.max(colW, colH) * 0.56;
  const coneGeo = new THREE.ConeGeometry(coneRadius, beamLength, 4, 1, true);
  coneGeo.rotateY(Math.PI / 4);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const coneMesh = new THREE.Mesh(coneGeo, coneMat);
  coneMesh.position.copy(tubePos).lerp(worldTarget, 0.5);
  coneMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), toTargetDir);
  root.add(coneMesh);

  // Cuadro luminoso de colimación (borde amarillo brillante sobre la zona de disparo)
  const frameGroup = new THREE.Group();
  frameGroup.position.copy(worldTarget).addScaledVector(beamDir, 0.015);
  frameGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), beamDir);

  const rectEdges = new THREE.EdgesGeometry(new THREE.PlaneGeometry(colW, colH));
  const rectLines = new THREE.LineSegments(
    rectEdges,
    new THREE.LineBasicMaterial({ color: 0xfacc15 })
  );
  frameGroup.add(rectLines);

  // Cruz láser del colimador dentro del cuadro
  const crossGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-colW * 0.48, 0, 0.002),
    new THREE.Vector3(colW * 0.48, 0, 0.002),
    new THREE.Vector3(0, -colH * 0.48, 0.002),
    new THREE.Vector3(0, colH * 0.48, 0.002),
  ]);
  const crossLines = new THREE.LineSegments(
    crossGeo,
    new THREE.LineBasicMaterial({ color: 0x38bdf8 })
  );
  frameGroup.add(crossLines);
  root.add(frameGroup);

  // 7. Rayo Central (RC) — línea láser cian brillante desde el tubo hasta el punto exacto de disparo
  const rcGeo = new THREE.BufferGeometry().setFromPoints([tubePos, worldTarget]);
  const rcLine = new THREE.Line(
    rcGeo,
    new THREE.LineBasicMaterial({ color: 0x38bdf8 })
  );
  root.add(rcLine);

  // 8. Punto exacto de disparo (esfera láser roja/dorada pulsante)
  const targetPulse = new THREE.Mesh(
    new THREE.SphereGeometry(0.028, 20, 20),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e })
  );
  targetPulse.position.copy(worldTarget).addScaledVector(beamDir, 0.018);
  root.add(targetPulse);

  const targetHalo = new THREE.Mesh(
    new THREE.RingGeometry(0.036, 0.052, 24),
    new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
    })
  );
  targetHalo.position.copy(worldTarget).addScaledVector(beamDir, 0.02);
  targetHalo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), beamDir);
  root.add(targetHalo);

  // 9. Presets de cámara inteligentes centrados en el punto exacto de disparo
  const dist = pose.cameraDistance;
  const focusPoint = worldTarget.clone();

  // Vista 3/4 (ideal para entender posición corporal + tubo + colimación)
  const threeQuarter = focusPoint
    .clone()
    .add(
      params.examMode === 'de-pie'
        ? new THREE.Vector3(dist * 0.72, dist * 0.25, -dist * 0.78)
        : new THREE.Vector3(dist * 0.75, dist * 0.58, dist * 0.48)
    );

  // Vista del Disparo (desde cerca del tubo mirando directo al punto exacto de entrada y colimación)
  const tubeView = focusPoint
    .clone()
    .addScaledVector(beamDir, dist * 0.72)
    .add(new THREE.Vector3(0.18, 0.14, 0.18));

  // Vista Lateral (para apreciar claramente la angulación del tubo y la DFI)
  const sideView = focusPoint
    .clone()
    .add(new THREE.Vector3(dist * 0.95, 0.15, params.examMode === 'de-pie' ? -0.15 : 0.15));

  return {
    root,
    targetPulse,
    focusPoint,
    cameras: {
      threeQuarter,
      tubeView,
      sideView,
    },
  };
}
