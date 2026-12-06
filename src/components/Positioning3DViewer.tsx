import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Crosshair, Eye, Rotate3d } from 'lucide-react';
import { CollimationTargetSpec, DiagramType, ExamMode, RegionId } from '../types/radiology';
import { buildRadiologyScene, BuiltSceneHandles } from '../scene3d/buildRadiologyScene';
import { EXAM_MODE_LABELS } from '../utils/techniqueCalculator';

interface Positioning3DViewerProps {
  type: DiagramType;
  regionId: RegionId;
  examMode: ExamMode;
  angulationDegrees: number;
  angulationLabel: string;
  sidCm: number;
  shortName: string;
  collimationTarget?: CollimationTargetSpec;
}

type CameraPreset = 'threeQuarter' | 'tubeView' | 'sideView';

export const Positioning3DViewer: React.FC<Positioning3DViewerProps> = ({
  type,
  regionId,
  examMode,
  angulationDegrees,
  angulationLabel,
  sidCm,
  shortName,
  collimationTarget,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const handlesRef = useRef<BuiltSceneHandles | null>(null);

  const [activePreset, setActivePreset] = useState<CameraPreset>('threeQuarter');
  const [webglError, setWebglError] = useState(false);

  const applyCameraPreset = (preset: CameraPreset) => {
    setActivePreset(preset);
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    const handles = handlesRef.current;
    if (!cam || !ctrl || !handles) return;

    cam.position.copy(handles.cameras[preset]);
    ctrl.target.copy(handles.focusPoint);
    ctrl.update();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 340;
    const height = 270;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x07101e, 1);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Iluminación médica limpia de 3 puntos
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.55);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xfef08a, 0.25);
    fillLight.position.set(0, -2, 3);
    scene.add(fillLight);

    // Construir modelo 3D exacto para esta proyección y modalidad
    const handles = buildRadiologyScene({
      diagramType: type,
      regionId,
      examMode,
      angulationDegrees,
      sidCm,
    });
    handlesRef.current = handles;
    scene.add(handles.root);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 30);
    camera.position.copy(handles.cameras.threeQuarter);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(handles.focusPoint);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 0.7;
    controls.maxDistance = 4.5;
    controls.maxPolarAngle = Math.PI * 0.85;
    controls.update();
    controlsRef.current = controls;
    setActivePreset('threeQuarter');

    // Animación suave del punto láser de disparo (pulso visual)
    let animId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const s = 1 + Math.sin(t * 4.2) * 0.22;
      handles.targetPulse.scale.set(s, s, s);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 340;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.LineSegments) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [type, regionId, examMode, angulationDegrees, sidCm]);

  return (
    <div className="diagram-card viewer-3d-card">
      <div className="diagram-header">
        <div className="viewer-title-row">
          <Rotate3d size={15} className="text-sky" />
          <span className="diagram-badge">MODELO 3D INTERACTIVO · {EXAM_MODE_LABELS[examMode].short.toUpperCase()}</span>
        </div>
        <span className="diagram-sid">DFI: {sidCm} cm</span>
      </div>

      {/* Selector de ángulo de cámara */}
      <div className="camera-presets">
        <button
          type="button"
          className={`cam-btn ${activePreset === 'threeQuarter' ? 'active' : ''}`}
          onClick={() => applyCameraPreset('threeQuarter')}
        >
          <Eye size={12} />
          <span>Vista 3/4</span>
        </button>
        <button
          type="button"
          className={`cam-btn ${activePreset === 'tubeView' ? 'active' : ''}`}
          onClick={() => applyCameraPreset('tubeView')}
        >
          <Crosshair size={12} />
          <span>Punto de Disparo</span>
        </button>
        <button
          type="button"
          className={`cam-btn ${activePreset === 'sideView' ? 'active' : ''}`}
          onClick={() => applyCameraPreset('sideView')}
        >
          <Rotate3d size={12} />
          <span>Vista Lateral</span>
        </button>
      </div>

      {/* Canvas 3D táctil */}
      <div className="viewer-3d-stage">
        {webglError ? (
          <div className="webgl-fallback">
            No se pudo inicializar WebGL 3D en este navegador.
          </div>
        ) : (
          <div
            ref={mountRef}
            className="viewer-3d-canvas"
            aria-label={`Modelo 3D de posicionamiento y disparo para ${shortName}`}
          />
        )}
        <div className="viewer-hud-bottom">
          <span className="hud-chip">RC: {angulationLabel}</span>
          <span className="hud-hint">Arrastra con 1 dedo para rotar 360°</span>
        </div>
      </div>

      {/* Ficha exacta del punto de disparo y colimación */}
      {collimationTarget && (
        <div className="collimation-specs-box">
          <div className="col-spec-row">
            <span className="col-dot shot" />
            <span>
              <strong>Punto exacto del disparo (RC):</strong> {collimationTarget.rcPointLabel}
            </span>
          </div>
          <div className="col-spec-row">
            <span className="col-dot box" />
            <span>
              <strong>Colimación ({collimationTarget.fieldSizeCm}):</strong> Sup: {collimationTarget.topBorder} · Inf:{' '}
              {collimationTarget.bottomBorder} · Lat: {collimationTarget.lateralBorders}
            </span>
          </div>
          {collimationTarget.referenceLine && (
            <div className="col-spec-row">
              <span className="col-dot ref" />
              <span>
                <strong>Línea de referencia:</strong> {collimationTarget.referenceLine}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="diagram-legend">
        <span><i className="dot dot-shot" /> Punto de disparo</span>
        <span><i className="dot dot-entry" /> Haz / Colimación</span>
        <span><i className="dot dot-rc" /> Rayo Central (RC)</span>
        <span><i className="dot dot-ir" /> Bucky / Flat Panel</span>
      </div>
    </div>
  );
};
