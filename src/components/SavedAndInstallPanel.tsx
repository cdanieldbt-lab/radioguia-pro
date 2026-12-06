import React from 'react';
import { BookOpen, ChevronRight, Download, ShieldAlert, Smartphone, Star, WifiOff } from 'lucide-react';
import { BodyHabitus, CustomCalibration, RadiographicProjection, XRayEquipment } from '../types/radiology';
import { calculateTechnique } from '../utils/techniqueCalculator';

interface SavedAndInstallPanelProps {
  favorites: RadiographicProjection[];
  equipment: XRayEquipment;
  habitus: BodyHabitus;
  calibration?: CustomCalibration;
  onSelectProjection: (proj: RadiographicProjection) => void;
}

export const SavedAndInstallPanel: React.FC<SavedAndInstallPanelProps> = ({
  favorites,
  equipment,
  habitus,
  calibration,
  onSelectProjection,
}) => {
  return (
    <div className="panel-container">
      <div className="panel-header">
        <div>
          <h2>Guardados e Instalación iOS</h2>
          <p className="panel-subtitle">
            Acceso rápido a tus proyecciones frecuentes y guía de instalación en iPhone.
          </p>
        </div>
      </div>

      {/* Favoritos */}
      <div className="section-label">
        <Star size={14} className="text-amber" />
        <span>PROYECCIONES FAVORITAS ({favorites.length})</span>
      </div>

      {favorites.length === 0 ? (
        <div className="empty-card">
          <Star size={24} />
          <p>Aún no tienes favoritos guardados.</p>
          <span>Toca la estrella en cualquier proyección para tenerla siempre a mano en guardia.</span>
        </div>
      ) : (
        <div className="projection-list">
          {favorites.map((proj) => {
            const tech = calculateTechnique(proj, equipment, habitus, calibration);
            return (
              <button
                key={proj.id}
                type="button"
                className="projection-card"
                onClick={() => onSelectProjection(proj)}
              >
                <div className="proj-card-main">
                  <div className="proj-code">{proj.code}</div>
                  <h3>{proj.name}</h3>
                  <p className="proj-angle">{proj.positioning.angulation}</p>
                </div>
                <div className="proj-card-tech">
                  <span className="tech-pill">
                    {tech.kvp} kVp · {tech.mas} mAs
                  </span>
                  <ChevronRight size={16} className="chev" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Guía de instalación en iPhone */}
      <div className="section-label">
        <Smartphone size={14} className="text-sky" />
        <span>CÓMO INSTALAR EN TU IPHONE</span>
      </div>

      <div className="info-card">
        <div className="info-card-title">
          <Download size={16} className="text-sky" />
          <span>Instalación directa desde GitHub Pages (sin App Store)</span>
        </div>
        <ol className="install-steps">
          <li>
            Abre el enlace de tu repositorio publicado en <strong>GitHub Pages</strong> usando <strong>Safari</strong> en tu iPhone.
          </li>
          <li>
            Toca el botón <strong>Compartir</strong> (cuadro con flecha hacia arriba en la barra inferior de Safari).
          </li>
          <li>
            Desliza hacia abajo y selecciona <strong>“Agregar a pantalla de inicio”</strong>.
          </li>
          <li>
            Confirma el nombre <strong>RadioGuía Pro</strong> y toca <strong>Agregar</strong>.
          </li>
        </ol>
        <div className="offline-pill">
          <WifiOff size={14} />
          <span>Funciona 100% sin internet dentro de salas plomadas de rayos X.</span>
        </div>
      </div>

      {/* Referencias actualizadas y aviso clínico */}
      <div className="section-label">
        <BookOpen size={14} className="text-emerald" />
        <span>REFERENCIAS DE RADIOIMAGENOLOGÍA</span>
      </div>

      <div className="info-card">
        <ul className="criteria-list">
          <li>
            <strong>Bontrager’s Textbook of Radiographic Positioning and Related Anatomy</strong> (10ª / 11ª ed.).
          </li>
          <li>
            <strong>Merrill’s Atlas of Radiographic Positioning & Procedures</strong> (15ª ed.).
          </li>
          <li>
            <strong>Estándar IEC 62494-1</strong> — Índice de Exposición (EI) e Índice de Desviación (DI) en radiografía digital (DR).
          </li>
          <li>
            <strong>Principio ALARA</strong> — Optimización de dosis, colimación estricta y selección de foco fino/grueso.
          </li>
        </ul>
      </div>

      <div className="disclaimer-card">
        <ShieldAlert size={16} />
        <span>
          <strong>Uso de apoyo técnico:</strong> Los valores de kVp y mAs son orientativos y deben verificarse siempre según la calibración periódica del tubo, filtración, espesor anatómico real y protocolo institucional.
        </span>
      </div>
    </div>
  );
};
