import React, { useState } from 'react';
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
} from 'lucide-react';
import {
  BodyHabitus,
  CustomCalibration,
  RadiographicProjection,
  XRayEquipment,
} from '../types/radiology';
import { calculateTechnique, HABITUS_META } from '../utils/techniqueCalculator';
import { PositioningDiagram } from './PositioningDiagram';

interface ProjectionDetailProps {
  projection: RadiographicProjection;
  equipment: XRayEquipment;
  habitus: BodyHabitus;
  onHabitusChange: (h: BodyHabitus) => void;
  calibration?: CustomCalibration;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  onOpenEquipmentTab: () => void;
}

const HABITUS_ORDER: BodyHabitus[] = ['pediatrico', 'delgado', 'estandar', 'sobrepeso', 'obeso'];

export const ProjectionDetail: React.FC<ProjectionDetailProps> = ({
  projection,
  equipment,
  habitus,
  onHabitusChange,
  calibration,
  isFavorite,
  onToggleFavorite,
  onBack,
  onOpenEquipmentTab,
}) => {
  const [activeSection, setActiveSection] = useState<'posicionamiento' | 'evaluacion'>('posicionamiento');
  const tech = calculateTechnique(projection, equipment, habitus, calibration);

  return (
    <div className="detail-view">
      {/* Barra superior de navegación iOS */}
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

        {/* Selector de biotipo del paciente */}
        <div className="habitus-strip">
          <div className="strip-label">Biotipo del paciente (ajusta kVp y mAs en vivo)</div>
          <div className="habitus-pills" role="radiogroup" aria-label="Biotipo del paciente">
            {HABITUS_ORDER.map((h) => (
              <button
                key={h}
                type="button"
                className={`habitus-pill ${habitus === h ? 'active' : ''}`}
                onClick={() => onHabitusChange(h)}
              >
                {HABITUS_META[h].shortLabel}
              </button>
            ))}
          </div>
        </div>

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
                {equipment.name} (Tórax obeso · 63 kVp · 4.4 mAs · EI ~103).
              </span>
            </div>
          )}

          <div className="tech-meta-list">
            <div className="tech-meta-row">
              <span>Rejilla / Bucky:</span>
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

        {/* Diagrama visual SVG de posicionamiento y angulación */}
        <PositioningDiagram
          type={projection.diagramType}
          angulationDegrees={projection.positioning.angulationDegrees}
          angulationLabel={projection.positioning.angulation}
          sidCm={tech.sidCm}
          shortName={projection.shortName}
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
                <span>Rayo Central (RC) y Angulación</span>
              </div>
              <div className="angle-chip">{projection.positioning.angulation}</div>
              <p>{projection.positioning.centralRay}</p>
            </div>

            <div className="info-card">
              <div className="info-card-title">Posición del paciente</div>
              <p>{projection.positioning.patientPosition}</p>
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
                <p>{projection.positioning.collimation}</p>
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
