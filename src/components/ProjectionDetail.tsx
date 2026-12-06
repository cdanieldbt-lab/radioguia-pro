import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Star,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Crosshair,
  ShieldCheck,
  Wind,
  Maximize2,
  SlidersHorizontal,
  Info,
  UserRound,
  BedDouble,
  PersonStanding,
  RectangleHorizontal,
} from 'lucide-react';
import {
  CustomCalibration,
  ExamMode,
  PatientProfile,
  RadiographicProjection,
  XRayEquipment,
} from '../types/radiology';
import {
  calculatePatientTechnique,
  EXAM_MODE_LABELS,
} from '../utils/techniqueCalculator';
import { Positioning3DViewer } from './Positioning3DViewer';

interface ProjectionDetailProps {
  projection: RadiographicProjection;
  equipment: XRayEquipment;
  patient: PatientProfile;
  onPatientChange: (p: PatientProfile) => void;
  calibration?: CustomCalibration;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  onOpenEquipmentTab: () => void;
}

export const ProjectionDetail: React.FC<ProjectionDetailProps> = ({
  projection,
  equipment,
  patient,
  onPatientChange,
  calibration,
  isFavorite,
  onToggleFavorite,
  onBack,
  onOpenEquipmentTab,
}) => {
  const [activeSection, setActiveSection] = useState<'posicionamiento' | 'evaluacion'>('posicionamiento');
  const [examMode, setExamMode] = useState<ExamMode>(projection.defaultMode);

  useEffect(() => {
    setExamMode(projection.defaultMode);
  }, [projection.id, projection.defaultMode]);

  const tech = calculatePatientTechnique(projection, equipment, patient, examMode, calibration);
  const modeVariant = projection.modeVariants?.[examMode];

  const effectiveAngulationLabel =
    modeVariant?.angulationOverride ?? projection.positioning.angulation;
  const effectiveAngulationDeg =
    modeVariant?.angulationDegreesOverride ?? projection.positioning.angulationDegrees;

  const getModeIcon = (m: ExamMode) => {
    if (m === 'de-pie') return <PersonStanding size={15} />;
    if (m === 'mesa') return <RectangleHorizontal size={15} />;
    return <BedDouble size={15} />;
  };

  return (
    <div className="detail-view">
      {/* Barra superior iOS */}
      <div className="detail-topbar">
        <button className="ios-back-btn" onClick={onBack} type="button">
          <ArrowLeft size={20} />
          <span>Guía</span>
        </button>
        <span className="detail-code">{projection.code}</span>
        <button
          className={`icon-btn ${isFavorite ? 'is-fav' : ''}`}
          onClick={onToggleFavorite}
          type="button"
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
        >
          <Star size={20} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="detail-scroll">
        {/* Título y equipo activo */}
        <div className="detail-hero">
          <h1>{projection.name}</h1>
          <button className="equipment-pill-inline" onClick={onOpenEquipmentTab} type="button">
            <SlidersHorizontal size={14} />
            <span>
              {equipment.isPersonal ? '★ Mi Equipo: ' : 'Equipo: '}
              <strong>{equipment.name}</strong>
            </span>
            <span className="pill-change">Cambiar</span>
          </button>
        </div>

        {/* Selector de modalidad: De Pie / En Mesa / En Cama */}
        {projection.availableModes.length > 1 && (
          <div className="mode-selector-card">
            <div className="strip-label">Modalidad del estudio (ajusta DFI, Bucky y posición)</div>
            <div
              className="mode-pills"
              style={{ gridTemplateColumns: `repeat(${projection.availableModes.length}, 1fr)` }}
            >
              {projection.availableModes.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`mode-pill ${examMode === m ? 'active' : ''}`}
                  onClick={() => setExamMode(m)}
                >
                  {getModeIcon(m)}
                  <span>{EXAM_MODE_LABELS[m].short}</span>
                </button>
              ))}
            </div>
            {modeVariant && <div className="mode-variant-sub">{modeVariant.label}</div>}
          </div>
        )}

        {/* Calculadora Antropométrica del Paciente (Peso, Altura, Edad, Sexo) */}
        <div className="patient-calc-card">
          <div className="patient-calc-head">
            <div className="patient-calc-title">
              <UserRound size={15} className="text-sky" />
              <span>Calculadora del Paciente</span>
            </div>
            <span className="bmi-badge">
              IMC {tech.bmi} · {tech.bmiCategory?.split(' ')[0]}
            </span>
          </div>

          <div className="patient-inputs-grid">
            <label>
              <span>Peso (kg)</span>
              <input
                type="number"
                inputMode="decimal"
                min={2}
                max={250}
                value={patient.weightKg}
                onChange={(e) =>
                  onPatientChange({ ...patient, weightKg: Math.max(2, Number(e.target.value) || 2) })
                }
              />
            </label>
            <label>
              <span>Altura (cm)</span>
              <input
                type="number"
                inputMode="numeric"
                min={45}
                max={230}
                value={patient.heightCm}
                onChange={(e) =>
                  onPatientChange({ ...patient, heightCm: Math.max(45, Number(e.target.value) || 45) })
                }
              />
            </label>
            <label>
              <span>Edad (años)</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={110}
                value={patient.ageYears}
                onChange={(e) =>
                  onPatientChange({ ...patient, ageYears: Math.max(0, Number(e.target.value) || 0) })
                }
              />
            </label>
            <div className="sex-toggle-wrap">
              <span>Sexo</span>
              <div className="sex-toggle">
                <button
                  type="button"
                  className={patient.sex === 'M' ? 'active' : ''}
                  onClick={() => onPatientChange({ ...patient, sex: 'M' })}
                >
                  M
                </button>
                <button
                  type="button"
                  className={patient.sex === 'F' ? 'active' : ''}
                  onClick={() => onPatientChange({ ...patient, sex: 'F' })}
                >
                  F
                </button>
              </div>
            </div>
          </div>

          {/* Presets rápidos de prueba */}
          <div className="preset-row">
            <button
              type="button"
              onClick={() => onPatientChange({ weightKg: 22, heightCm: 118, ageYears: 6, sex: 'M' })}
            >
              Niño (22 kg)
            </button>
            <button
              type="button"
              onClick={() => onPatientChange({ weightKg: 70, heightCm: 170, ageYears: 40, sex: 'M' })}
            >
              Estándar (70 kg)
            </button>
            <button
              type="button"
              onClick={() => onPatientChange({ weightKg: 98, heightCm: 162, ageYears: 73, sex: 'F' })}
            >
              Ref. Obeso (73a F)
            </button>
          </div>
        </div>

        {/* Alertas clínicas automáticas (Embarazo FUM, Pediatría ALARA, Adulto mayor, Rejilla en cama) */}
        {tech.alerts.length > 0 && (
          <div className="alerts-stack">
            {tech.alerts.map((al, i) => (
              <div key={i} className={`safety-alert alert-${al.level}`}>
                <AlertTriangle size={15} />
                <div>
                  <strong>{al.title}</strong>
                  <p>{al.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tarjeta de técnica recomendada dinámica */}
        <div className="technique-box">
          <div className="technique-grid">
            <div className="tech-metric primary">
              <span className="metric-label">kVp</span>
              <span className="metric-value">{tech.kvp}</span>
              <span className="metric-unit">kilovoltios</span>
            </div>
            <div className="tech-metric primary">
              <span className="metric-label">mAs</span>
              <span className="metric-value">{tech.mas}</span>
              <span className="metric-unit">miliamperios·s</span>
            </div>
            <div className="tech-metric">
              <span className="metric-label">DFI / SID</span>
              <span className="metric-value">{tech.sidCm}</span>
              <span className="metric-unit">cm</span>
            </div>
          </div>

          {tech.isCalibratedAnchor && (
            <div className="calibrated-banner">
              <Sparkles size={15} />
              <span>
                <strong>Calibración exacta activa:</strong> coincide con tu referencia clínica real en{' '}
                {equipment.name} (73a F · Obeso · 63 kVp · 4.4 mAs · EI ~103).
              </span>
            </div>
          )}

          <div className="tech-meta-list">
            <div className="tech-meta-row">
              <span>Bucky / Rejilla:</span>
              <strong>{tech.gridRecommendation}</strong>
            </div>
            <div className="tech-meta-row">
              <span>Foco / Receptor:</span>
              <strong>
                {tech.focalSpot} · {projection.referenceTechnique.receptorSize}
              </strong>
            </div>
            <div className="tech-meta-row">
              <span>Índice Exposición:</span>
              <strong>{tech.eiTarget}</strong>
            </div>
          </div>

          <div className="sharpness-note">
            <Info size={15} />
            <span>
              <strong>Nitidez en {equipment.name}:</strong> {tech.sharpnessAdvice}
            </span>
          </div>
        </div>

        {/* Modelo 3D interactivo: Posición, Tubo, Colimación y Punto Exacto de Disparo */}
        <Positioning3DViewer
          type={projection.diagramType}
          regionId={projection.regionId}
          examMode={examMode}
          angulationDegrees={effectiveAngulationDeg}
          angulationLabel={effectiveAngulationLabel}
          sidCm={tech.sidCm}
          shortName={projection.shortName}
          collimationTarget={projection.collimationTarget}
        />

        {/* Segment control estilo iOS */}
        <div className="ios-segmented">
          <button
            type="button"
            className={activeSection === 'posicionamiento' ? 'active' : ''}
            onClick={() => setActiveSection('posicionamiento')}
          >
            Posicionamiento y RC
          </button>
          <button
            type="button"
            className={activeSection === 'evaluacion' ? 'active' : ''}
            onClick={() => setActiveSection('evaluacion')}
          >
            Qué se debe apreciar
          </button>
        </div>

        {activeSection === 'posicionamiento' ? (
          <div className="section-stack">
            <div className="info-card highlight-rc">
              <div className="info-card-title">
                <Crosshair size={16} />
                <span>Rayo Central (RC) y Angulación ({EXAM_MODE_LABELS[examMode].short})</span>
              </div>
              <div className="angle-chip">{effectiveAngulationLabel}</div>
              <p>{modeVariant?.centralRayNote ?? projection.positioning.centralRay}</p>
            </div>

            <div className="info-card">
              <div className="info-card-title">
                Posición del paciente ({EXAM_MODE_LABELS[examMode].short})
              </div>
              <p>{modeVariant?.patientSetup ?? projection.positioning.patientPosition}</p>
            </div>

            <div className="info-card">
              <div className="info-card-title">Alineación de la parte anatómica</div>
              <p>{projection.positioning.partPosition}</p>
            </div>

            <div className="info-card-grid">
              <div className="info-card compact">
                <div className="info-card-title">
                  <Wind size={15} />
                  <span>Respiración</span>
                </div>
                <p>{projection.positioning.respiration}</p>
              </div>
              <div className="info-card compact">
                <div className="info-card-title">
                  <Maximize2 size={15} />
                  <span>Colimación</span>
                </div>
                <p>{modeVariant?.collimationNote ?? projection.positioning.collimation}</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-card-title">
                <ShieldCheck size={16} />
                <span>Radioprotección (ALARA)</span>
              </div>
              <p>{projection.positioning.protection}</p>
            </div>

            <div className="pro-tip-card">
              <div className="pro-tip-header">
                <Sparkles size={16} />
                <span>Consejo Clínico Actualizado</span>
              </div>
              <p>{projection.proTip}</p>
            </div>
          </div>
        ) : (
          <div className="section-stack">
            <div className="info-card">
              <div className="info-card-title">
                <CheckCircle2 size={16} className="text-emerald" />
                <span>Anatomía que debe apreciarse</span>
              </div>
              <ul className="criteria-list">
                {projection.evaluationCriteria.anatomyShown.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="info-card">
              <div className="info-card-title">
                <CheckCircle2 size={16} className="text-sky" />
                <span>Criterios de posicionamiento correcto</span>
              </div>
              <ul className="criteria-list">
                {projection.evaluationCriteria.positioningChecks.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="info-card">
              <div className="info-card-title">
                <Sparkles size={16} className="text-amber" />
                <span>Criterios de exposición y nitidez</span>
              </div>
              <ul className="criteria-list">
                {projection.evaluationCriteria.exposureSharpness.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="info-card">
              <div className="info-card-title">
                <AlertTriangle size={16} className="text-rose" />
                <span>Errores frecuentes y cómo corregirlos</span>
              </div>
              <div className="errors-list">
                {projection.evaluationCriteria.commonErrors.map((err, idx) => (
                  <div className="error-item" key={idx}>
                    <div className="error-problem">✕ {err.error}</div>
                    <div className="error-fix">✓ {err.correction}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-card">
              <div className="info-card-title">Indicaciones clínicas frecuentes</div>
              <div className="tag-wrap">
                {projection.clinicalIndications.map((ind, idx) => (
                  <span className="clinical-tag" key={idx}>
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
