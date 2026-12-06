import React, { useState } from 'react';
import { CollimationTargetSpec, DiagramType, ExamMode, RegionId } from '../types/radiology';
import { EXAM_MODE_LABELS } from '../utils/techniqueCalculator';

interface PositioningDiagramProps {
  type: DiagramType;
  regionId: RegionId;
  examMode: ExamMode;
  angulationDegrees: number;
  angulationLabel: string;
  sidCm: number;
  shortName: string;
  collimationTarget?: CollimationTargetSpec;
}

/**
 * Ilustración clínica SVG de doble vista:
 * 1. "Colimación y Rayo (RC)": Muestra anatomía específica (ej. cabeza con LOM, Nasión, Acantión, CAE),
 *    el cuadro luminoso exacto de colimación, el punto exacto del Rayo Central y la DFI.
 * 2. "Posición y Tubo": Muestra cómo va el paciente (De Pie con Bucky Mural, En Mesa con Bucky o En Cama
 *    con Flat Panel), la angulación exacta del tubo y la distancia DFI en cm.
 */
export const PositioningDiagram: React.FC<PositioningDiagramProps> = ({
  type,
  regionId,
  examMode,
  angulationDegrees,
  angulationLabel,
  sidCm,
  shortName,
  collimationTarget,
}) => {
  const [viewMode, setViewMode] = useState<'collimacion' | 'posicion'>('collimacion');

  const isHorizontalBeam =
    examMode === 'de-pie' ||
    type === 'cadera-axial' ||
    (examMode === 'cama' && (type === 'cervical-lat' || type === 'craneo-lat' || type === 'torax-lat'));

  const visualAngle = Math.max(-28, Math.min(28, angulationDegrees));

  const renderCollimationAnatomy = () => {
    // 1. CRÁNEO Y CARA (Cabeza con referencias exactas: LOM, Nasión, Acantión, CAE)
    if (regionId === 'craneo-cara') {
      const isLateralHead = type === 'craneo-lat' || type === 'huesos-nasales';
      const isNasal = type === 'huesos-nasales';
      const isWaters = type === 'waters';

      if (isLateralHead) {
        return (
          <g>
            {/* Silueta lateral de cráneo y cara */}
            <path
              d="M150 42 C112 42 94 74 96 108 C98 134 114 150 134 156 L138 176 L192 176 L194 156 L220 152 C228 150 232 142 228 134 L224 126 L236 116 L222 102 C224 88 220 74 212 62 C198 46 176 42 150 42 Z"
              fill="#132642"
              stroke="#93c5fd"
              strokeWidth="2"
            />
            {/* Bóveda interna y silla turca */}
            <path
              d="M148 52 C118 52 106 78 108 104 C110 124 124 138 148 140 C172 142 198 130 206 104 C210 80 186 52 148 52 Z"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.7"
            />
            {/* Órbita */}
            <ellipse cx="204" cy="96" rx="9" ry="7" fill="#07101e" stroke="#60a5fa" strokeWidth="1.4" />
            {/* CAE (Conducto Auditivo Externo) */}
            <circle cx="158" cy="116" r="5" fill="#07101e" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="150" y="132" textAnchor="middle" fill="#7dd3fc" fontSize="8.5" fontWeight="700">
              CAE
            </text>
            {/* Línea LIOM */}
            <line x1="126" y1="116" x2="226" y2="104" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
            <text x="118" y="124" fill="#94a3b8" fontSize="8">
              LIOM
            </text>

            {/* Cuadro luminoso de colimación */}
            {isNasal ? (
              <g>
                <rect
                  x="206"
                  y="84"
                  width="36"
                  height="38"
                  rx="2"
                  fill="rgba(250, 204, 21, 0.14)"
                  stroke="#facc15"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
                {/* Cruz del Rayo Central */}
                <line x1="210" y1="103" x2="238" y2="103" stroke="#38bdf8" strokeWidth="1.6" />
                <line x1="224" y1="88" x2="224" y2="118" stroke="#38bdf8" strokeWidth="1.6" />
                <circle cx="224" cy="103" r="4" fill="#facc15" stroke="#07101e" strokeWidth="1.4" />
                <text x="292" y="96" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="700">
                  Colimación 5×5 cm
                </text>
                <text x="292" y="109" textAnchor="middle" fill="#7dd3fc" fontSize="8.5">
                  RC: 1.25 cm bajo Nasión
                </text>
              </g>
            ) : (
              <g>
                <rect
                  x="86"
                  y="32"
                  width="156"
                  height="136"
                  rx="3"
                  fill="rgba(250, 204, 21, 0.1)"
                  stroke="#facc15"
                  strokeWidth="2"
                  strokeDasharray="6 3"
                />
                {/* Cruz del Rayo Central: 5 cm superior al CAE */}
                <line x1="138" y1="86" x2="178" y2="86" stroke="#38bdf8" strokeWidth="1.8" />
                <line x1="158" y1="66" x2="158" y2="106" stroke="#38bdf8" strokeWidth="1.8" />
                <circle cx="158" cy="86" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
                {/* Flecha 5 cm sobre CAE */}
                <line x1="158" y1="110" x2="158" y2="92" stroke="#facc15" strokeWidth="1.4" />
                <text x="294" y="72" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="700">
                  RC: 5 cm sobre CAE
                </text>
                <text x="294" y="85" textAnchor="middle" fill="#94a3b8" fontSize="8">
                  LIP ⊥ RI · DFI {sidCm} cm
                </text>
              </g>
            )}
          </g>
        );
      }

      // Cráneo frontal (Caldwell 15° / Waters)
      return (
        <g>
          {/* Contorno frontal cabeza */}
          <ellipse cx="164" cy="96" rx="52" ry="64" fill="#132642" stroke="#93c5fd" strokeWidth="2" />
          {/* Órbitas */}
          <ellipse cx="144" cy="88" rx="13" ry="9" fill="#07101e" stroke="#60a5fa" strokeWidth="1.5" />
          <ellipse cx="184" cy="88" rx="13" ry="9" fill="#07101e" stroke="#60a5fa" strokeWidth="1.5" />
          {/* Pirámide nasal y maxilar */}
          <path d="M164 84 L158 108 L170 108 Z" fill="none" stroke="#93c5fd" strokeWidth="1.4" />
          {/* Boca */}
          <path d="M150 128 Q164 134 178 128" fill="none" stroke="#60a5fa" strokeWidth="1.5" />

          {/* Cuadro luminoso de colimación */}
          <rect
            x={isWaters ? 104 : 102}
            y={isWaters ? 48 : 26}
            width={isWaters ? 120 : 124}
            height={isWaters ? 116 : 140}
            rx="3"
            fill="rgba(250, 204, 21, 0.11)"
            stroke="#facc15"
            strokeWidth="2"
            strokeDasharray="6 3"
          />

          {/* Cruz del Rayo Central: Nasión (Caldwell) o Acantión (Waters) */}
          <line x1="142" y1={isWaters ? 110 : 86} x2="186" y2={isWaters ? 110 : 86} stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="164" y1={isWaters ? 88 : 64} x2="164" y2={isWaters ? 132 : 108} stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="164" cy={isWaters ? 110 : 86} r="4.8" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />

          {/* Etiquetas anatómicas */}
          <text x="292" y="64" textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="700">
            {isWaters ? 'RC: Acantión' : 'RC: Nasión'}
          </text>
          <text x="292" y="78" textAnchor="middle" fill="#7dd3fc" fontSize="8.5">
            {isWaters ? 'LOM 37° · LMM ⊥ RI' : examMode === 'cama' ? 'AP 15° Cefálico' : 'PA 15° Caudal'}
          </text>
          <text x="292" y="92" textAnchor="middle" fill="#94a3b8" fontSize="8">
            DFI: {sidCm} cm
          </text>
        </g>
      );
    }

    // 2. TÓRAX
    if (regionId === 'torax') {
      return (
        <g>
          {/* Cabeza y cuello */}
          <circle cx="164" cy="24" r="14" fill="#132642" stroke="#60a5fa" strokeWidth="1.6" />
          {/* Silueta hombros y tronco */}
          <path
            d="M112 52 Q164 40 216 52 L212 164 L116 164 Z"
            fill="#132642"
            stroke="#93c5fd"
            strokeWidth="1.8"
          />
          {/* Pulmones estilizados */}
          <path d="M158 64 C136 66 126 98 128 136 Q144 132 158 136 Z" fill="#0c1f38" stroke="#38bdf8" strokeWidth="1.3" />
          <path d="M170 64 C192 66 202 98 200 136 Q184 132 170 136 Z" fill="#0c1f38" stroke="#38bdf8" strokeWidth="1.3" />
          {/* Clavículas */}
          <path d="M126 58 Q145 54 160 60 M202 58 Q183 54 168 60" stroke="#bae6fd" strokeWidth="2" fill="none" />

          {/* Cuadro luminoso de colimación */}
          <rect
            x="104"
            y="38"
            width="120"
            height="122"
            rx="3"
            fill="rgba(250, 204, 21, 0.1)"
            stroke="#facc15"
            strokeWidth="2"
            strokeDasharray="6 3"
          />

          {/* Cruz RC en T7 */}
          <line x1="138" y1="98" x2="190" y2="98" stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="164" y1="74" x2="164" y2="122" stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="164" cy="98" r="5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />

          {/* Etiquetas */}
          <text x="292" y="54" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="700">
            Sup: 4–5 cm s/hombros
          </text>
          <text x="292" y="98" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
            RC: Nivel T7
          </text>
          <text x="292" y="112" textAnchor="middle" fill="#94a3b8" fontSize="8">
            DFI: {sidCm} cm
          </text>
          <text x="292" y="152" textAnchor="middle" fill="#fde047" fontSize="8.5">
            Inf: bajo costofrénicos
          </text>
        </g>
      );
    }

    // 3. ABDOMEN / PELVIS / COLUMNA
    if (regionId === 'abdomen' || regionId === 'pelvis-cadera' || regionId === 'columna') {
      const isSpine = regionId === 'columna';
      const isPelvis = regionId === 'pelvis-cadera';
      return (
        <g>
          {/* Tronco / Pelvis */}
          <path
            d="M116 32 L212 32 L218 118 L206 168 L174 168 L164 138 L154 168 L122 168 L110 118 Z"
            fill="#132642"
            stroke="#93c5fd"
            strokeWidth="1.8"
          />
          {/* Columna vertebral */}
          <rect x="157" y="34" width="14" height="92" rx="4" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="1.2" />
          {/* Crestas ilíacas / Pelvis */}
          <path d="M124 102 Q164 114 204 102" fill="none" stroke="#bae6fd" strokeWidth="2" strokeDasharray="4 2" />

          {/* Cuadro luminoso de colimación */}
          <rect
            x={isSpine ? 132 : 104}
            y={isPelvis ? 82 : 34}
            width={isSpine ? 64 : 120}
            height={isPelvis ? 84 : 126}
            rx="3"
            fill="rgba(250, 204, 21, 0.11)"
            stroke="#facc15"
            strokeWidth="2"
            strokeDasharray="6 3"
          />

          {/* Cruz RC */}
          <line x1="140" y1={isPelvis ? 124 : 96} x2="188" y2={isPelvis ? 124 : 96} stroke="#38bdf8" strokeWidth="1.8" />
          <line x1="164" y1={isPelvis ? 100 : 72} x2="164" y2={isPelvis ? 148 : 120} stroke="#38bdf8" strokeWidth="1.8" />
          <circle cx="164" cy={isPelvis ? 124 : 96} r="5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />

          <text x="292" y="76" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="700">
            {isSpine ? 'Colimación Estrecha' : isPelvis ? '5 cm bajo EIAS' : 'Crestas Ilíacas'}
          </text>
          <text x="292" y="92" textAnchor="middle" fill="#7dd3fc" fontSize="8.5">
            {collimationTarget?.fieldSizeCm ?? '35 × 43 cm'}
          </text>
          <text x="292" y="108" textAnchor="middle" fill="#94a3b8" fontSize="8.5">
            DFI: {sidCm} cm
          </text>
        </g>
      );
    }

    // 4. EXTREMIDADES (Superior e Inferior)
    return (
      <g>
        {/* Hueso articular estilizado (superior + inferior + interlínea articular) */}
        <path
          d="M150 28 L178 28 L182 84 C188 90 184 96 164 96 C144 96 140 90 146 84 Z"
          fill="#132642"
          stroke="#93c5fd"
          strokeWidth="1.8"
        />
        <path
          d="M146 104 C140 110 144 116 150 118 L152 170 L176 170 L178 118 C184 116 188 110 182 104 Z"
          fill="#132642"
          stroke="#93c5fd"
          strokeWidth="1.8"
        />

        {/* Cuadro luminoso de colimación */}
        <rect
          x="118"
          y="34"
          width="92"
          height="130"
          rx="3"
          fill="rgba(250, 204, 21, 0.11)"
          stroke="#facc15"
          strokeWidth="2"
          strokeDasharray="6 3"
        />

        {/* Cruz RC exactamente sobre la interlínea articular */}
        <line x1="136" y1="100" x2="192" y2="100" stroke="#38bdf8" strokeWidth="1.8" />
        <line x1="164" y1="72" x2="164" y2="128" stroke="#38bdf8" strokeWidth="1.8" />
        <circle cx="164" cy="100" r="5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />

        <text x="290" y="76" textAnchor="middle" fill="#fde047" fontSize="9" fontWeight="700">
          RC en Interlínea
        </text>
        <text x="290" y="92" textAnchor="middle" fill="#7dd3fc" fontSize="8.5">
          {collimationTarget?.fieldSizeCm ?? '18 × 24 cm'}
        </text>
        <text x="290" y="108" textAnchor="middle" fill="#94a3b8" fontSize="8.5">
          Foco Fino · DFI {sidCm} cm
        </text>
      </g>
    );
  };

  return (
    <div className="diagram-card">
      <div className="diagram-header">
        <div className="diagram-tabs">
          <button
            type="button"
            className={`diag-tab ${viewMode === 'collimacion' ? 'active' : ''}`}
            onClick={() => setViewMode('collimacion')}
          >
            Colimación y RC
          </button>
          <button
            type="button"
            className={`diag-tab ${viewMode === 'posicion' ? 'active' : ''}`}
            onClick={() => setViewMode('posicion')}
          >
            Posición y Tubo
          </button>
        </div>
        <span className="diagram-sid">DFI: {sidCm} cm</span>
      </div>

      {viewMode === 'collimacion' ? (
        <>
          <svg
            viewBox="0 0 360 192"
            className="diagram-svg"
            role="img"
            aria-label={`Esquema de colimación y rayo central para ${shortName}`}
          >
            <rect x="0" y="0" width="360" height="192" rx="12" fill="#07101e" />
            <g stroke="#13233a" strokeWidth="1">
              <line x1="0" y1="48" x2="360" y2="48" />
              <line x1="0" y1="96" x2="360" y2="96" />
              <line x1="0" y1="144" x2="360" y2="144" />
              <line x1="90" y1="0" x2="90" y2="192" />
              <line x1="180" y1="0" x2="180" y2="192" />
              <line x1="270" y1="0" x2="270" y2="192" />
            </g>

            {/* Etiqueta superior izquierda */}
            <text x="12" y="18" fill="#7dd3fc" fontSize="8.5" fontWeight="700">
              {EXAM_MODE_LABELS[examMode].short.toUpperCase()} · {shortName.toUpperCase()}
            </text>

            {renderCollimationAnatomy()}
          </svg>

          {collimationTarget && (
            <div className="collimation-specs-box">
              <div className="col-spec-row">
                <span className="col-dot rc" />
                <span>
                  <strong>Rayo Central (RC):</strong> {collimationTarget.rcPointLabel}
                </span>
              </div>
              <div className="col-spec-row">
                <span className="col-dot box" />
                <span>
                  <strong>Colimación:</strong> Sup: {collimationTarget.topBorder} · Inf:{' '}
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
        </>
      ) : (
        <svg
          viewBox="0 0 360 196"
          className="diagram-svg"
          role="img"
          aria-label={`Diagrama de posicionamiento para ${shortName}`}
        >
          <defs>
            <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="beamGradV" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
            </linearGradient>
            <marker
              id="rcArrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
            </marker>
          </defs>

          <rect x="0" y="0" width="360" height="196" rx="12" fill="#07101e" />
          <g stroke="#13233a" strokeWidth="1">
            <line x1="0" y1="48" x2="360" y2="48" />
            <line x1="0" y1="98" x2="360" y2="98" />
            <line x1="0" y1="148" x2="360" y2="148" />
            <line x1="90" y1="0" x2="90" y2="196" />
            <line x1="180" y1="0" x2="180" y2="196" />
            <line x1="270" y1="0" x2="270" y2="196" />
          </g>

          {isHorizontalBeam ? (
            <g>
              <line x1="20" y1="176" x2="340" y2="176" stroke="#243b55" strokeWidth="2" />
              <rect x="292" y="34" width="14" height="118" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
              <rect x="288" y="42" width="4" height="102" rx="1.5" fill="#22d3ee" />
              <text x="300" y="25" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="600">
                {examMode === 'cama' ? 'FLAT PANEL' : 'BUCKY MURAL'}
              </text>

              <g transform={`translate(56, ${94 - visualAngle * 1.1}) rotate(${-visualAngle})`}>
                <rect x="-26" y="-16" width="42" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
                <rect x="16" y="-11" width="12" height="22" rx="2" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
                <circle cx="-5" cy="0" r="3" fill="#38bdf8" />
              </g>
              <text x="54" y="25" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="600">
                TUBO RX
              </text>

              <polygon points={`84,${94 - visualAngle * 1.1} 288,52 288,136`} fill="url(#beamGrad)" />
              <line
                x1="84"
                y1={94 - visualAngle * 1.1}
                x2="282"
                y2="94"
                stroke="#38bdf8"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                markerEnd="url(#rcArrow)"
              />

              {/* Paciente de pie o cabeza */}
              {regionId === 'craneo-cara' ? (
                <g>
                  <ellipse
                    cx="256"
                    cy="74"
                    rx="18"
                    ry="21"
                    transform={type === 'waters' ? 'rotate(-22 256 74)' : undefined}
                    fill="#1e3a5f"
                    stroke="#93c5fd"
                    strokeWidth="1.8"
                  />
                  <rect x="247" y="94" width="16" height="22" rx="4" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.5" />
                  <path d="M230 116 Q255 110 278 118 L276 174 L232 174 Z" fill="#172d4a" stroke="#60a5fa" strokeWidth="1.5" />
                  <circle cx="262" cy="94" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
                </g>
              ) : (
                <g>
                  <circle cx="256" cy="44" r="13" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.8" />
                  <rect x="240" y="60" width="32" height="64" rx="10" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.8" />
                  <line x1="250" y1="124" x2="248" y2="174" stroke="#60a5fa" strokeWidth="7" strokeLinecap="round" />
                  <line x1="262" y1="124" x2="264" y2="174" stroke="#60a5fa" strokeWidth="7" strokeLinecap="round" />
                  <circle cx="256" cy="94" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
                </g>
              )}

              <line x1="68" y1="164" x2="288" y2="164" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />
              <text x="178" y="160" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="600">
                DFI = {sidCm} cm · {angulationLabel}
              </text>
            </g>
          ) : (
            <g>
              {/* Mesa Radiológica o Cama Hospitalaria */}
              {examMode === 'cama' ? (
                <g>
                  {/* Cabecera y colchón de cama */}
                  <rect x="34" y="106" width="12" height="58" rx="3" fill="#334155" />
                  <rect x="46" y="142" width="270" height="16" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                  <rect x="116" y="136" width="128" height="6" rx="2" fill="#22d3ee" />
                  <text x="180" y="176" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="700">
                    CAMA · FLAT PANEL LIBRE · DFI {sidCm} cm
                  </text>
                </g>
              ) : (
                <g>
                  <rect x="44" y="148" width="272" height="12" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                  <rect x="116" y="142" width="128" height="6" rx="2" fill="#22d3ee" />
                  <text x="180" y="176" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">
                    MESA RADIOLÓGICA + BUCKY · DFI {sidCm} cm
                  </text>
                </g>
              )}

              {/* Tubo RX arriba */}
              <g transform={`translate(${180 - visualAngle * 1.4}, 32) rotate(${visualAngle})`}>
                <rect x="-22" y="-14" width="44" height="24" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
                <rect x="-12" y="10" width="24" height="10" rx="2" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
                <circle cx="0" cy="-2" r="3" fill="#38bdf8" />
              </g>
              <text x="64" y="28" fill="#7dd3fc" fontSize="9" fontWeight="600">
                TUBO RX
              </text>

              <polygon points={`${180 - visualAngle * 1.4},52 126,138 234,138`} fill="url(#beamGradV)" />
              <line
                x1={180 - visualAngle * 1.4}
                y1="52"
                x2="180"
                y2="128"
                stroke="#38bdf8"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                markerEnd="url(#rcArrow)"
              />

              <rect x="234" y="50" width="116" height="22" rx="11" fill="#0c2542" stroke="#38bdf8" strokeWidth="1" />
              <text x="292" y="64" textAnchor="middle" fill="#e0f2fe" fontSize="8.8" fontWeight="700">
                {angulationDegrees === 0
                  ? 'RC 0° (Perpendicular)'
                  : `RC ${Math.abs(angulationDegrees)}° ${angulationDegrees > 0 ? 'Cefálica' : 'Caudal'}`}
              </text>

              {/* Paciente supino en mesa/cama */}
              <circle cx="96" cy="122" r="14" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.7" />
              <rect x="114" y="110" width="104" height="26" rx="12" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.7" />
              <line x1="218" y1="124" x2="294" y2="124" stroke="#60a5fa" strokeWidth="10" strokeLinecap="round" />
              <circle cx="180" cy="122" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
            </g>
          )}
        </svg>
      )}

      <div className="diagram-legend">
        <span><i className="dot dot-rc" /> Rayo Central (RC)</span>
        <span><i className="dot dot-entry" /> Colimación / Entrada</span>
        <span><i className="dot dot-ir" /> Bucky / Flat Panel</span>
      </div>
    </div>
  );
};
