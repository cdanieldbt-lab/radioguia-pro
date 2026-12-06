import React from 'react';
import { DiagramType } from '../types/radiology';

interface PositioningDiagramProps {
  type: DiagramType;
  angulationDegrees: number;
  angulationLabel: string;
  sidCm: number;
  shortName: string;
}

/**
 * Diagrama técnico SVG claro que ilustra:
 * - Posición del tubo de rayos X
 * - Dirección y angulación exacta del Rayo Central (RC)
 * - Posición anatómica del paciente
 * - Orientación del receptor de imagen (Detector/Bucky)
 * - Distancia Foco-Imagen (DFI / SID) activa según el equipo seleccionado
 */
export const PositioningDiagram: React.FC<PositioningDiagramProps> = ({
  type,
  angulationDegrees,
  angulationLabel,
  sidCm,
  shortName,
}) => {
  const isHorizontalBeam =
    type === 'torax-pa' ||
    type === 'torax-lat' ||
    type === 'torax-lordotica' ||
    type === 'abdomen-bipe' ||
    type === 'cervical-lat' ||
    type === 'hombro-y' ||
    type === 'cadera-axial' ||
    type === 'waters' ||
    type === 'craneo-caldwell';

  // Ángulo visual limitado para legibilidad en SVG
  const visualAngle = Math.max(-28, Math.min(28, angulationDegrees));

  return (
    <div className="diagram-card">
      <div className="diagram-header">
        <span className="diagram-badge">ESQUEMA DE POSICIONAMIENTO Y ANGULACIÓN</span>
        <span className="diagram-sid">DFI: {sidCm} cm</span>
      </div>

      <svg
        viewBox="0 0 360 196"
        className="diagram-svg"
        role="img"
        aria-label={`Diagrama de posicionamiento para ${shortName}`}
      >
        <defs>
          <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="beamGradV" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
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

        {/* Fondo con rejilla técnica sutil */}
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
          /* ================= DISPOSICIÓN RAYO HORIZONTAL (BIPEDESTACIÓN / MURAL / CROSS-TABLE) ================= */
          <g>
            {/* Piso */}
            <line x1="20" y1="176" x2="340" y2="176" stroke="#243b55" strokeWidth="2" />

            {/* Bucky / Receptor Mural (derecha) */}
            <rect x="292" y="34" width="14" height="118" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
            <rect x="288" y="42" width="4" height="102" rx="1.5" fill="#22d3ee" />
            <text x="300" y="25" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="600">
              RECEPTOR
            </text>

            {/* Tubo de Rayos X (izquierda) con rotación según ángulo */}
            <g transform={`translate(56, ${94 - visualAngle * 1.1}) rotate(${-visualAngle})`}>
              <rect x="-26" y="-16" width="42" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
              <rect x="16" y="-11" width="12" height="22" rx="2" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
              <circle cx="-5" cy="0" r="6" fill="#38bdf8" opacity="0.25" />
              <circle cx="-5" cy="0" r="2.5" fill="#38bdf8" />
            </g>
            <text x="54" y="25" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="600">
              TUBO RX
            </text>

            {/* Cono del haz de radiación */}
            <polygon
              points={`84,${94 - visualAngle * 1.1} 288,52 288,136`}
              fill="url(#beamGrad)"
            />

            {/* Línea del Rayo Central (RC) */}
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

            {/* Indicador de ángulo si es != 0 */}
            {angulationDegrees !== 0 && (
              <g>
                <line x1="84" y1="94" x2="180" y2="94" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
                <rect x="108" y="102" width="92" height="18" rx="9" fill="#0c2542" stroke="#38bdf8" strokeWidth="1" />
                <text x="154" y="114" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="700">
                  RC {Math.abs(angulationDegrees)}° {angulationDegrees > 0 ? 'Cefálica' : 'Caudal'}
                </text>
              </g>
            )}

            {/* Silueta del paciente según proyección */}
            {type === 'waters' || type === 'craneo-caldwell' || type === 'cervical-lat' ? (
              <g>
                {/* Cabeza y cuello */}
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
                {/* Nariz / mentón apuntando al receptor en PA/Waters */}
                {type !== 'cervical-lat' && (
                  <path d="M273 74 L283 78 L274 86" fill="none" stroke="#93c5fd" strokeWidth="1.8" />
                )}
                {/* Cuello y hombros */}
                <rect x="247" y="94" width="16" height="22" rx="4" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.5" />
                <path d="M230 116 Q255 110 278 118 L276 174 L232 174 Z" fill="#172d4a" stroke="#60a5fa" strokeWidth="1.5" />
                {/* Punto RC */}
                <circle cx="262" cy="94" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
              </g>
            ) : type === 'torax-lordotica' ? (
              <g>
                {/* Paciente inclinado hacia atrás (lordótica) */}
                <circle cx="264" cy="48" r="13" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.8" />
                <path d="M258 63 L276 70 L254 128 L234 122 Z" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.8" />
                <line x1="244" y1="126" x2="226" y2="175" stroke="#60a5fa" strokeWidth="7" strokeLinecap="round" />
                <circle cx="256" cy="94" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
              </g>
            ) : type === 'cadera-axial' ? (
              <g>
                {/* Mesa y paciente supino con rayo horizontal cross-table */}
                <rect x="200" y="138" width="90" height="10" rx="3" fill="#334155" />
                <ellipse cx="246" cy="120" rx="34" ry="16" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.8" />
                {/* Pierna sana elevada */}
                <line x1="230" y1="112" x2="210" y2="74" stroke="#60a5fa" strokeWidth="7" strokeLinecap="round" />
                <circle cx="252" cy="116" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
              </g>
            ) : (
              <g>
                {/* Paciente en bipedestación estándar (PA / Lateral / Bipe / Y) */}
                <circle cx="256" cy="44" r="13" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.8" />
                {/* Tronco */}
                <rect
                  x={type === 'torax-lat' || type === 'hombro-y' ? '245' : '240'}
                  y="60"
                  width={type === 'torax-lat' || type === 'hombro-y' ? '22' : '32'}
                  height="64"
                  rx="10"
                  fill="#1e3a5f"
                  stroke="#93c5fd"
                  strokeWidth="1.8"
                />
                {/* Brazos elevados en tórax lateral */}
                {type === 'torax-lat' && (
                  <path d="M256 66 L266 36 L252 24" fill="none" stroke="#93c5fd" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                )}
                {/* Piernas */}
                <line x1="250" y1="124" x2="248" y2="174" stroke="#60a5fa" strokeWidth="7" strokeLinecap="round" />
                <line x1="262" y1="124" x2="264" y2="174" stroke="#60a5fa" strokeWidth="7" strokeLinecap="round" />
                {/* Punto RC */}
                <circle cx="256" cy={type === 'abdomen-bipe' ? '106' : '94'} r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
              </g>
            )}

            {/* Barra inferior de DFI */}
            <line x1="68" y1="164" x2="288" y2="164" stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="178" y="160" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="600">
              DFI = {sidCm} cm · {angulationLabel}
            </text>
          </g>
        ) : (
          /* ================= DISPOSICIÓN RAYO VERTICAL (MESA / SUPINO / PORTÁTIL / EXTREMIDADES) ================= */
          <g>
            {/* Mesa radiográfica / Cama */}
            <rect x="44" y="148" width="272" height="12" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            {/* Receptor sobre/bajo mesa */}
            <rect x="116" y="142" width="128" height="6" rx="2" fill="#22d3ee" />
            <text x="180" y="176" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="600">
              RECEPTOR / MESA · DFI {sidCm} cm
            </text>

            {/* Tubo de Rayos X (arriba) con ángulo */}
            <g transform={`translate(${180 - visualAngle * 1.4}, 32) rotate(${visualAngle})`}>
              <rect x="-22" y="-14" width="44" height="24" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
              <rect x="-12" y="10" width="24" height="10" rx="2" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
              <circle cx="0" cy="-2" r="3" fill="#38bdf8" />
            </g>
            <text x="64" y="28" fill="#7dd3fc" fontSize="9" fontWeight="600">
              TUBO RX
            </text>

            {/* Cono del haz */}
            <polygon
              points={`${180 - visualAngle * 1.4},52 126,142 234,142`}
              fill="url(#beamGradV)"
            />

            {/* Rayo Central (RC) */}
            <line
              x1={180 - visualAngle * 1.4}
              y1="52"
              x2="180"
              y2="134"
              stroke="#38bdf8"
              strokeWidth="2.2"
              strokeDasharray="6 4"
              markerEnd="url(#rcArrow)"
            />

            {/* Etiqueta de angulación */}
            <rect x="234" y="54" width="114" height="22" rx="11" fill="#0c2542" stroke="#38bdf8" strokeWidth="1" />
            <text x="291" y="68" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontWeight="700">
              {angulationDegrees === 0
                ? 'RC 0° (Perpendicular)'
                : `RC ${Math.abs(angulationDegrees)}° ${angulationDegrees > 0 ? 'Cefálica' : 'Caudal'}`}
            </text>

            {/* Región anatómica sobre la mesa */}
            {type === 'mano-pa' || type === 'muneca-pa' || type === 'escafoides' || type === 'codo-ap' ? (
              <g>
                {/* Antebrazo y mano sobre receptor */}
                <rect x="96" y="126" width="96" height="15" rx="7" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.7" />
                <ellipse cx="204" cy="133" rx="22" ry="9" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.7" />
                <circle cx="180" cy="133" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
              </g>
            ) : type === 'pie-ap' || type === 'tobillo-mortaja' ? (
              <g>
                {/* Pierna y pie */}
                <path
                  d={type === 'pie-ap' ? 'M116 92 L134 132 L212 136 L212 141 L126 141 L106 96 Z' : 'M94 124 L196 126 L202 104 L214 108 L206 140 L94 140 Z'}
                  fill="#1e3a5f"
                  stroke="#93c5fd"
                  strokeWidth="1.7"
                />
                <circle cx="180" cy="132" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
              </g>
            ) : type === 'rotula-axial' ? (
              <g>
                {/* Rodilla flexionada para axial */}
                <path d="M98 140 L168 104 L232 140" fill="none" stroke="#93c5fd" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="176" cy="108" r="7" fill="#1e3a5f" stroke="#facc15" strokeWidth="2" />
              </g>
            ) : (
              <g>
                {/* Paciente en decúbito supino / lateral sobre mesa */}
                <circle cx="96" cy="126" r="14" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.7" />
                <rect x="114" y="114" width="104" height="27" rx="12" fill="#1e3a5f" stroke="#93c5fd" strokeWidth="1.7" />
                <line x1="218" y1="128" x2="294" y2="128" stroke="#60a5fa" strokeWidth="10" strokeLinecap="round" />
                {/* Punto RC */}
                <circle cx="180" cy="126" r="4.5" fill="#facc15" stroke="#07101e" strokeWidth="1.5" />
              </g>
            )}
          </g>
        )}
      </svg>

      <div className="diagram-legend">
        <span><i className="dot dot-rc" /> Rayo Central (RC)</span>
        <span><i className="dot dot-entry" /> Punto de entrada</span>
        <span><i className="dot dot-ir" /> Receptor (Detector)</span>
      </div>
    </div>
  );
};
