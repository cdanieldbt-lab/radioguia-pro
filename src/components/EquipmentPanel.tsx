import React, { useState } from 'react';
import {
  Check,
  Cpu,
  Plus,
  RotateCcw,
  Sliders,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import {
  BodyHabitus,
  CustomCalibration,
  DetectorType,
  XRayEquipment,
} from '../types/radiology';
import { PROJECTIONS } from '../data/projections';
import { calculateTechnique } from '../utils/techniqueCalculator';

interface EquipmentPanelProps {
  equipmentList: XRayEquipment[];
  selectedEquipmentId: string;
  onSelectEquipment: (id: string) => void;
  calibrations: Record<string, CustomCalibration>;
  onUpdateCalibration: (equipmentId: string, cal: CustomCalibration) => void;
  onResetCalibration: (equipmentId: string) => void;
  onAddCustomEquipment: (eq: XRayEquipment) => void;
  onDeleteCustomEquipment: (id: string) => void;
  habitus: BodyHabitus;
}

export const EquipmentPanel: React.FC<EquipmentPanelProps> = ({
  equipmentList,
  selectedEquipmentId,
  onSelectEquipment,
  calibrations,
  onUpdateCalibration,
  onResetCalibration,
  onAddCustomEquipment,
  onDeleteCustomEquipment,
  habitus,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newBrand, setNewBrand] = useState('');
  const [newDetector, setNewDetector] = useState<DetectorType>('DR-CsI');
  const [newHasBucky, setNewHasBucky] = useState(false);

  const selectedEq =
    equipmentList.find((e) => e.id === selectedEquipmentId) ?? equipmentList[0];
  const currentCal = calibrations[selectedEq.id] ?? {
    kvOffsetDelta: 0,
    masMultiplierFactor: 1,
  };

  const personalEquipment = equipmentList.filter((e) => e.isPersonal);
  const commonEquipment = equipmentList.filter((e) => !e.isPersonal);

  // Vista previa rápida de 3 estudios clave para comparar en vivo
  const previewIds = ['torax-pa', 'abdomen-ap-supino', 'mano-pa'];
  const previewProjections = previewIds
    .map((id) => PROJECTIONS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const custom: XRayEquipment = {
      id: `custom-${Date.now()}`,
      name: newName.trim(),
      brand: newBrand.trim() || 'Personalizado',
      model: `${newName.trim()} (Personal)`,
      category: 'personal',
      isPersonal: true,
      detector: newDetector,
      generatorType: newHasBucky ? 'Sala Fija Alta Frecuencia' : 'Portátil Alta Frecuencia',
      powerKw: newHasBucky ? '50 kW' : '30 kW',
      kvRange: [40, 125],
      masRange: [0.3, 500],
      hasBucky: newHasBucky,
      gridRatio: newHasBucky ? 'Bucky 10:1 / 12:1' : 'Sin rejilla física',
      chestKvMode: newHasBucky ? 'high-kv-bucky' : 'mid-kv-portable',
      kvOffset: 0,
      masMultiplier: newDetector === 'CR-400' || newDetector === 'Pelicula-400' ? 1.5 : 1.0,
      eiTarget: newDetector.startsWith('DR') ? 'EI 100 – 250' : 'S-Value 200 – 400',
      sharpnessTip:
        'Ajusta los controles de calibración fina debajo según el rendimiento real de tu tubo y detector.',
      notes: 'Perfil personalizado agregado por el usuario.',
    };
    onAddCustomEquipment(custom);
    onSelectEquipment(custom.id);
    setNewName('');
    setNewBrand('');
    setShowAddForm(false);
  };

  return (
    <div className="panel-container">
      <div className="panel-header">
        <div>
          <h2>Equipos de Rayos X</h2>
          <p className="panel-subtitle">
            Al cambiar de equipo, toda la guía recalcula kVp, mAs, DFI y rejilla automáticamente.
          </p>
        </div>
        <button
          type="button"
          className="add-btn"
          onClick={() => setShowAddForm((v) => !v)}
        >
          <Plus size={16} />
          <span>Nuevo</span>
        </button>
      </div>

      {/* Formulario rápido para agregar equipo personal adicional */}
      {showAddForm && (
        <form className="custom-eq-form" onSubmit={handleCreateCustom}>
          <h3>Agregar otro equipo personal</h3>
          <div className="form-row">
            <label>Nombre del equipo</label>
            <input
              type="text"
              placeholder="Ej. Carestream DRX-Revolution Sala 2"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              required
            />
          </div>
          <div className="form-row">
            <label>Marca</label>
            <input
              type="text"
              placeholder="Ej. Shimadzu, GE, Siemens..."
              value={newBrand}
              onChange={(e) => setNewBrand(e.target.value)}
            />
          </div>
          <div className="form-grid-2">
            <div className="form-row">
              <label>Detector</label>
              <select
                value={newDetector}
                onChange={(e) => setNewDetector(e.target.value as DetectorType)}
              >
                <option value="DR-CsI">DR Panel Plano (CsI)</option>
                <option value="DR-Gadox">DR Panel Plano (Gadox)</option>
                <option value="CR-400">CR Digitalizado (400)</option>
                <option value="Pelicula-400">Película Convencional</option>
              </select>
            </div>
            <div className="form-row">
              <label>Bucky / Rejilla fija</label>
              <select
                value={newHasBucky ? 'si' : 'no'}
                onChange={(e) => setNewHasBucky(e.target.value === 'si')}
              >
                <option value="no">Portátil / Sin Bucky</option>
                <option value="si">Sala Fija con Bucky</option>
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setShowAddForm(false)}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary">
              Guardar equipo
            </button>
          </div>
        </form>
      )}

      {/* APARTADO PERSONAL */}
      <div className="section-label">
        <Star size={14} className="text-amber" />
        <span>MI EQUIPO PERSONAL (CALIBRADO)</span>
      </div>

      {personalEquipment.map((eq) => {
        const isSelected = eq.id === selectedEquipmentId;
        const isCustom = eq.id.startsWith('custom-');
        return (
          <div
            key={eq.id}
            className={`equipment-card personal ${isSelected ? 'selected' : ''}`}
            onClick={() => onSelectEquipment(eq.id)}
            role="button"
            tabIndex={0}
          >
            <div className="eq-card-top">
              <div>
                <div className="eq-badge-row">
                  <span className="badge-personal">MI EQUIPO</span>
                  <span className="badge-detector">{eq.detector}</span>
                </div>
                <h3>{eq.name}</h3>
                <p className="eq-model">{eq.generatorType} · {eq.powerKw}</p>
              </div>
              <div className="eq-right-actions">
                {isCustom && (
                  <button
                    type="button"
                    className="delete-eq-btn"
                    onClick={(ev) => {
                      ev.stopPropagation();
                      onDeleteCustomEquipment(eq.id);
                    }}
                    aria-label="Eliminar equipo personalizado"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
                <div className={`radio-check ${isSelected ? 'checked' : ''}`}>
                  {isSelected && <Check size={14} />}
                </div>
              </div>
            </div>

            {eq.calibrationNote && (
              <div className="eq-cal-note">
                <Sparkles size={14} />
                <span>{eq.calibrationNote}</span>
              </div>
            )}

            <div className="eq-specs-mini">
              <span>Rango: {eq.kvRange[0]}–{eq.kvRange[1]} kVp</span>
              <span>·</span>
              <span>{eq.gridRatio}</span>
            </div>
          </div>
        );
      })}

      {/* PANEL DE CALIBRACIÓN FINA DEL EQUIPO SELECCIONADO */}
      <div className="calibration-card">
        <div className="cal-header">
          <div className="cal-title">
            <Sliders size={16} />
            <span>Calibración fina: {selectedEq.name}</span>
          </div>
          {(currentCal.kvOffsetDelta !== 0 || currentCal.masMultiplierFactor !== 1) && (
            <button
              type="button"
              className="reset-link"
              onClick={() => onResetCalibration(selectedEq.id)}
            >
              <RotateCcw size={13} />
              <span>Restablecer</span>
            </button>
          )}
        </div>

        <div className="slider-group">
          <div className="slider-label-row">
            <span>Ajuste global de kVp</span>
            <strong>
              {currentCal.kvOffsetDelta > 0 ? `+${currentCal.kvOffsetDelta}` : currentCal.kvOffsetDelta} kVp
            </strong>
          </div>
          <input
            type="range"
            min={-12}
            max={12}
            step={1}
            value={currentCal.kvOffsetDelta}
            onChange={(e) =>
              onUpdateCalibration(selectedEq.id, {
                ...currentCal,
                kvOffsetDelta: Number(e.target.value),
              })
            }
          />
        </div>

        <div className="slider-group">
          <div className="slider-label-row">
            <span>Factor de mAs (tubo / detector)</span>
            <strong>{Math.round(currentCal.masMultiplierFactor * 100)}%</strong>
          </div>
          <input
            type="range"
            min={0.5}
            max={1.8}
            step={0.05}
            value={currentCal.masMultiplierFactor}
            onChange={(e) =>
              onUpdateCalibration(selectedEq.id, {
                ...currentCal,
                masMultiplierFactor: Number(e.target.value),
              })
            }
          />
        </div>

        {/* Comparativa en vivo */}
        <div className="live-preview-strip">
          <div className="preview-title">
            Vista previa en vivo ({habitus === 'obeso' ? 'Biotipo Obeso' : `Biotipo ${habitus}`}):
          </div>
          <div className="preview-grid">
            {previewProjections.map((proj) => {
              const t = calculateTechnique(proj, selectedEq, habitus, currentCal);
              return (
                <div className="preview-item" key={proj.id}>
                  <span className="preview-name">{proj.shortName}</span>
                  <strong>
                    {t.kvp} kVp · {t.mas} mAs
                  </strong>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* EQUIPOS MÁS USADOS EN RADIOLOGÍA */}
      <div className="section-label">
        <Cpu size={14} className="text-sky" />
        <span>EQUIPOS MÁS USADOS EN RADIOLOGÍA</span>
      </div>

      <div className="equipment-list">
        {commonEquipment.map((eq) => {
          const isSelected = eq.id === selectedEquipmentId;
          const sampleChest = calculateTechnique(
            PROJECTIONS[0],
            eq,
            habitus,
            calibrations[eq.id]
          );
          return (
            <div
              key={eq.id}
              className={`equipment-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectEquipment(eq.id)}
              role="button"
              tabIndex={0}
            >
              <div className="eq-card-top">
                <div>
                  <div className="eq-badge-row">
                    <span className={`badge-cat cat-${eq.category}`}>
                      {eq.category === 'sala-fija'
                        ? 'Sala Fija DR'
                        : eq.category === 'portatil'
                        ? 'Portátil DR'
                        : 'CR / Convencional'}
                    </span>
                    <span className="badge-detector">{eq.detector}</span>
                  </div>
                  <h3>{eq.name}</h3>
                  <p className="eq-model">{eq.model}</p>
                </div>
                <div className={`radio-check ${isSelected ? 'checked' : ''}`}>
                  {isSelected && <Check size={14} />}
                </div>
              </div>

              <div className="eq-specs-mini">
                <span>Tórax PA ({habitus}): <strong>{sampleChest.kvp} kVp · {sampleChest.mas} mAs</strong></span>
                <span>·</span>
                <span>DFI {sampleChest.sidCm} cm</span>
              </div>
              <p className="eq-notes">{eq.notes}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
