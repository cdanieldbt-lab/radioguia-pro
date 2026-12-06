import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calculator,
  ChevronRight,
  Cpu,
  Moon,
  Search,
  SlidersHorizontal,
  Star,
  Sun,
  X,
} from 'lucide-react';
import { DEFAULT_EQUIPMENT_LIST } from './data/equipment';
import { PROJECTIONS, REGIONS } from './data/projections';
import {
  BodyHabitus,
  CustomCalibration,
  PatientProfile,
  RadiographicProjection,
  RegionId,
  XRayEquipment,
} from './types/radiology';
import {
  calculatePatientTechnique,
  HABITUS_META,
} from './utils/techniqueCalculator';
import { ProjectionDetail } from './components/ProjectionDetail';
import { EquipmentPanel } from './components/EquipmentPanel';
import { TechniqueCalculatorPanel } from './components/TechniqueCalculatorPanel';
import { SavedAndInstallPanel } from './components/SavedAndInstallPanel';

type TabId = 'guia' | 'equipos' | 'calculadora' | 'guardados';

const STORAGE_KEYS = {
  equipmentId: 'radioguia_selected_eq',
  customEquipments: 'radioguia_custom_eqs',
  calibrations: 'radioguia_calibrations',
  favorites: 'radioguia_favorites',
  habitus: 'radioguia_habitus',
  patient: 'radioguia_patient_profile',
  theme: 'radioguia_theme',
};

const HABITUS_ORDER: BodyHabitus[] = ['pediatrico', 'delgado', 'estandar', 'sobrepeso', 'obeso'];

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('guia');
  const [selectedRegion, setSelectedRegion] = useState<RegionId | 'todas'>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjection, setSelectedProjection] = useState<RadiographicProjection | null>(null);

  const [customEquipments, setCustomEquipments] = useState<XRayEquipment[]>(() =>
    loadJson<XRayEquipment[]>(STORAGE_KEYS.customEquipments, [])
  );
  const equipmentList = useMemo(
    () => [...DEFAULT_EQUIPMENT_LIST, ...customEquipments],
    [customEquipments]
  );

  const [selectedEquipmentId, setSelectedEquipmentId] = useState<string>(() =>
    loadJson<string>(STORAGE_KEYS.equipmentId, DEFAULT_EQUIPMENT_LIST[0].id)
  );
  const [calibrations, setCalibrations] = useState<Record<string, CustomCalibration>>(() =>
    loadJson<Record<string, CustomCalibration>>(STORAGE_KEYS.calibrations, {})
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.favorites, ['torax-pa', 'craneo-caldwell', 'waters'])
  );
  const [habitus, setHabitus] = useState<BodyHabitus>(() =>
    loadJson<BodyHabitus>(STORAGE_KEYS.habitus, 'estandar')
  );
  const [patient, setPatient] = useState<PatientProfile>(() =>
    loadJson<PatientProfile>(STORAGE_KEYS.patient, HABITUS_META.estandar.defaultProfile)
  );
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    loadJson<'dark' | 'light'>(STORAGE_KEYS.theme, 'dark')
  );

  const selectedEquipment = useMemo(
    () => equipmentList.find((e) => e.id === selectedEquipmentId) ?? equipmentList[0],
    [equipmentList, selectedEquipmentId]
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.equipmentId, JSON.stringify(selectedEquipmentId));
  }, [selectedEquipmentId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customEquipments, JSON.stringify(customEquipments));
  }, [customEquipments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.calibrations, JSON.stringify(calibrations));
  }, [calibrations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.habitus, JSON.stringify(habitus));
  }, [habitus]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.patient, JSON.stringify(patient));
  }, [patient]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleSelectHabitusPreset = (h: BodyHabitus) => {
    setHabitus(h);
    setPatient(HABITUS_META[h].defaultProfile);
  };

  const filteredProjections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTIONS.filter((p) => {
      const matchesRegion = selectedRegion === 'todas' || p.regionId === selectedRegion;
      if (!matchesRegion) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.positioning.angulation.toLowerCase().includes(q) ||
        p.clinicalIndications.some((ind) => ind.toLowerCase().includes(q))
      );
    });
  }, [selectedRegion, searchQuery]);

  const favoriteProjections = useMemo(
    () => PROJECTIONS.filter((p) => favoriteIds.includes(p.id)),
    [favoriteIds]
  );

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleUpdateCalibration = (eqId: string, cal: CustomCalibration) => {
    setCalibrations((prev) => ({ ...prev, [eqId]: cal }));
  };

  const handleResetCalibration = (eqId: string) => {
    setCalibrations((prev) => {
      const next = { ...prev };
      delete next[eqId];
      return next;
    });
  };

  const handleAddCustomEquipment = (eq: XRayEquipment) => {
    setCustomEquipments((prev) => [...prev, eq]);
  };

  const handleDeleteCustomEquipment = (id: string) => {
    setCustomEquipments((prev) => prev.filter((e) => e.id !== id));
    if (selectedEquipmentId === id) {
      setSelectedEquipmentId(DEFAULT_EQUIPMENT_LIST[0].id);
    }
  };

  return (
    <div className="app-shell">
      {!selectedProjection && (
        <header className="ios-header">
          <div className="header-top">
            <div className="brand-block">
              <div className="brand-logo" aria-hidden="true">
                Rx
              </div>
              <div>
                <div className="brand-title">RadioGuía Pro</div>
                <div className="brand-sub">Bucky · Mesa · Cama · Antropometría DR</div>
              </div>
            </div>
            <button
              type="button"
              className="theme-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label="Cambiar tema claro u oscuro"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <button
            type="button"
            className="active-eq-bar"
            onClick={() => setActiveTab('equipos')}
          >
            <div className="active-eq-left">
              <SlidersHorizontal size={15} className="text-sky" />
              <div className="active-eq-text">
                <span className="active-eq-label">
                  {selectedEquipment.isPersonal ? '★ MI EQUIPO ACTIVO' : 'EQUIPO ACTIVO'}
                </span>
                <strong>{selectedEquipment.name}</strong>
              </div>
            </div>
            <span className="active-eq-action">Cambiar</span>
          </button>
        </header>
      )}

      <main className="main-content">
        {selectedProjection ? (
          <ProjectionDetail
            projection={selectedProjection}
            equipment={selectedEquipment}
            patient={patient}
            onPatientChange={setPatient}
            calibration={calibrations[selectedEquipment.id]}
            isFavorite={favoriteIds.includes(selectedProjection.id)}
            onToggleFavorite={() => toggleFavorite(selectedProjection.id)}
            onBack={() => setSelectedProjection(null)}
            onOpenEquipmentTab={() => {
              setSelectedProjection(null);
              setActiveTab('equipos');
            }}
          />
        ) : activeTab === 'guia' ? (
          <div className="guide-view">
            <div className="search-box">
              <Search size={17} className="search-icon" />
              <input
                type="search"
                placeholder="Buscar proyección, cráneo, tórax, cama..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="clear-search"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="habitus-bar-compact">
              <span className="compact-label">Paciente:</span>
              <div className="habitus-scroll">
                {HABITUS_ORDER.map((h) => (
                  <button
                    key={h}
                    type="button"
                    className={`mini-pill ${habitus === h ? 'active' : ''}`}
                    onClick={() => handleSelectHabitusPreset(h)}
                  >
                    {HABITUS_META[h].shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="region-scroll" role="tablist" aria-label="Regiones anatómicas">
              <button
                type="button"
                className={`region-chip ${selectedRegion === 'todas' ? 'active' : ''}`}
                onClick={() => setSelectedRegion('todas')}
              >
                Todas ({PROJECTIONS.length})
              </button>
              {REGIONS.map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  className={`region-chip ${selectedRegion === reg.id ? 'active' : ''}`}
                  onClick={() => setSelectedRegion(reg.id)}
                >
                  <span className="region-dot" style={{ backgroundColor: reg.accent }} />
                  {reg.shortName}
                </button>
              ))}
            </div>

            <div className="projection-list">
              {filteredProjections.length === 0 ? (
                <div className="empty-card">
                  <Search size={24} />
                  <p>No se encontraron proyecciones</p>
                  <span>Prueba buscando "Tórax", "Waters", "Escafoides" o "Lumbar".</span>
                </div>
              ) : (
                filteredProjections.map((proj) => {
                  const tech = calculatePatientTechnique(
                    proj,
                    selectedEquipment,
                    patient,
                    proj.defaultMode,
                    calibrations[selectedEquipment.id]
                  );
                  const regInfo = REGIONS.find((r) => r.id === proj.regionId);
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      className="projection-card"
                      onClick={() => setSelectedProjection(proj)}
                    >
                      <div className="proj-card-main">
                        <div className="proj-top-meta">
                          <span
                            className="proj-code"
                            style={{ borderColor: regInfo?.accent ?? '#38bdf8' }}
                          >
                            {proj.code}
                          </span>
                          <span className="proj-sid-mini">DFI {tech.sidCm} cm</span>
                          {proj.availableModes.includes('cama') &&
                            proj.availableModes.includes('de-pie') && (
                              <span className="modes-mini">De Pie / Cama</span>
                            )}
                          {tech.isCalibratedAnchor && (
                            <span className="anchor-mini">★ Calibrado</span>
                          )}
                        </div>
                        <h3>{proj.name}</h3>
                        <p className="proj-angle">RC: {proj.positioning.angulation}</p>
                      </div>
                      <div className="proj-card-tech">
                        <div className="tech-pill">
                          <strong>{tech.kvp}</strong> kVp
                          <span className="sep">·</span>
                          <strong>{tech.mas}</strong> mAs
                        </div>
                        <ChevronRight size={17} className="chev" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        ) : activeTab === 'equipos' ? (
          <EquipmentPanel
            equipmentList={equipmentList}
            selectedEquipmentId={selectedEquipment.id}
            onSelectEquipment={setSelectedEquipmentId}
            calibrations={calibrations}
            onUpdateCalibration={handleUpdateCalibration}
            onResetCalibration={handleResetCalibration}
            onAddCustomEquipment={handleAddCustomEquipment}
            onDeleteCustomEquipment={handleDeleteCustomEquipment}
            habitus={habitus}
          />
        ) : activeTab === 'calculadora' ? (
          <TechniqueCalculatorPanel />
        ) : (
          <SavedAndInstallPanel
            favorites={favoriteProjections}
            equipment={selectedEquipment}
            habitus={habitus}
            calibration={calibrations[selectedEquipment.id]}
            onSelectProjection={(p) => setSelectedProjection(p)}
          />
        )}
      </main>

      {!selectedProjection && (
        <nav className="ios-tabbar" aria-label="Navegación principal">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'guia' ? 'active' : ''}`}
            onClick={() => setActiveTab('guia')}
          >
            <BookOpen size={21} />
            <span>Guía</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'equipos' ? 'active' : ''}`}
            onClick={() => setActiveTab('equipos')}
          >
            <Cpu size={21} />
            <span>Equipos</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'calculadora' ? 'active' : ''}`}
            onClick={() => setActiveTab('calculadora')}
          >
            <Calculator size={21} />
            <span>Cálculo</span>
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'guardados' ? 'active' : ''}`}
            onClick={() => setActiveTab('guardados')}
          >
            <Star size={21} />
            <span>iOS / Favs</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
