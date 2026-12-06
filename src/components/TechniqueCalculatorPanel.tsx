import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Calculator, Grid, Ruler, Zap } from 'lucide-react';
import {
  applyFifteenPercentRule,
  applyInverseSquareLaw,
  convertGridMas,
  GRID_FACTORS,
  roundRealisticMas,
} from '../utils/techniqueCalculator';

export const TechniqueCalculatorPanel: React.FC = () => {
  // 1. Regla del 15%
  const [kvp15, setKvp15] = useState(63);
  const [mas15, setMas15] = useState(4.4);
  const up15 = applyFifteenPercentRule(kvp15, mas15, 'up');
  const down15 = applyFifteenPercentRule(kvp15, mas15, 'down');

  // 2. Ley del cuadrado inverso (DFI)
  const [oldSid, setOldSid] = useState(180);
  const [newSid, setNewSid] = useState(130);
  const [oldMasSid, setOldMasSid] = useState(4.4);
  const newMasSid = applyInverseSquareLaw(oldMasSid, oldSid, newSid);

  // 3. Factor de rejilla (Grid)
  const [gridMas, setGridMas] = useState(4.4);
  const [fromGridIdx, setFromGridIdx] = useState(0); // Sin rejilla
  const [toGridIdx, setToGridIdx] = useState(4); // 12:1
  const convertedGridMas = convertGridMas(
    gridMas,
    GRID_FACTORS[fromGridIdx].factor,
    GRID_FACTORS[toGridIdx].factor
  );

  // 4. Relación mAs = mA × tiempo (ms)
  const [maVal, setMaVal] = useState(200);
  const [msVal, setMsVal] = useState(22);
  const computedMas = roundRealisticMas((maVal * msVal) / 1000);

  return (
    <div className="panel-container">
      <div className="panel-header">
        <div>
          <h2>Calculadora Radiológica</h2>
          <p className="panel-subtitle">
            Herramientas de física radiológica para ajustar exposiciones al instante en sala o portátil.
          </p>
        </div>
      </div>

      {/* 1. Regla del 15% */}
      <div className="calc-card">
        <div className="calc-title">
          <Zap size={16} className="text-sky" />
          <span>Regla del 15% de kVp</span>
        </div>
        <p className="calc-desc">
          Aumentar 15% el kVp duplica la señal en el receptor (reduce mAs a la mitad y baja la dosis al paciente).
        </p>
        <div className="calc-inputs-2">
          <label>
            <span>kVp actual</span>
            <input
              type="number"
              inputMode="decimal"
              value={kvp15}
              onChange={(e) => setKvp15(Math.max(40, Number(e.target.value) || 40))}
            />
          </label>
          <label>
            <span>mAs actual</span>
            <input
              type="number"
              step="0.1"
              inputMode="decimal"
              value={mas15}
              onChange={(e) => setMas15(Math.max(0.2, Number(e.target.value) || 0.2))}
            />
          </label>
        </div>
        <div className="calc-results-2">
          <div className="calc-result-box up">
            <span className="res-tag">
              <ArrowUp size={13} /> +15% kVp (menos dosis)
            </span>
            <strong>
              {up15.newKvp} kVp · {up15.newMas} mAs
            </strong>
          </div>
          <div className="calc-result-box down">
            <span className="res-tag">
              <ArrowDown size={13} /> -15% kVp (más contraste)
            </span>
            <strong>
              {down15.newKvp} kVp · {down15.newMas} mAs
            </strong>
          </div>
        </div>
      </div>

      {/* 2. Ley del cuadrado inverso (DFI) */}
      <div className="calc-card">
        <div className="calc-title">
          <Ruler size={16} className="text-emerald" />
          <span>Compensación de DFI / SID</span>
        </div>
        <p className="calc-desc">
          Recalcula el mAs al pasar de sala fija (180 cm) a portátil en cama (120–150 cm) manteniendo la exposición.
        </p>
        <div className="calc-inputs-3">
          <label>
            <span>DFI inicial (cm)</span>
            <input
              type="number"
              inputMode="numeric"
              value={oldSid}
              onChange={(e) => setOldSid(Number(e.target.value) || 100)}
            />
          </label>
          <label>
            <span>DFI nueva (cm)</span>
            <input
              type="number"
              inputMode="numeric"
              value={newSid}
              onChange={(e) => setNewSid(Number(e.target.value) || 100)}
            />
          </label>
          <label>
            <span>mAs inicial</span>
            <input
              type="number"
              step="0.1"
              inputMode="decimal"
              value={oldMasSid}
              onChange={(e) => setOldMasSid(Number(e.target.value) || 1)}
            />
          </label>
        </div>
        <div className="calc-single-result">
          <span>Nuevo mAs recomendado a {newSid} cm:</span>
          <strong>{newMasSid} mAs</strong>
        </div>
      </div>

      {/* 3. Conversor de Rejilla */}
      <div className="calc-card">
        <div className="calc-title">
          <Grid size={16} className="text-amber" />
          <span>Conversor de Rejilla Antidifusora (Bucky)</span>
        </div>
        <div className="calc-inputs-1">
          <label>
            <span>mAs actual</span>
            <input
              type="number"
              step="0.1"
              inputMode="decimal"
              value={gridMas}
              onChange={(e) => setGridMas(Number(e.target.value) || 1)}
            />
          </label>
        </div>
        <div className="calc-inputs-2">
          <label>
            <span>Desde</span>
            <select
              value={fromGridIdx}
              onChange={(e) => setFromGridIdx(Number(e.target.value))}
            >
              {GRID_FACTORS.map((g, i) => (
                <option key={g.label} value={i}>
                  {g.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Hacia</span>
            <select
              value={toGridIdx}
              onChange={(e) => setToGridIdx(Number(e.target.value))}
            >
              {GRID_FACTORS.map((g, i) => (
                <option key={g.label} value={i}>
                  {g.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="calc-single-result">
          <span>mAs equivalente:</span>
          <strong>{convertedGridMas} mAs</strong>
        </div>
      </div>

      {/* 4. Conversión mAs = mA × ms */}
      <div className="calc-card">
        <div className="calc-title">
          <Calculator size={16} className="text-violet" />
          <span>Relación mA × Tiempo (ms) = mAs</span>
        </div>
        <p className="calc-desc">
          Útil para elegir el tiempo de exposición más corto posible (en milisegundos) y congelar el movimiento cardíaco o respiratorio.
        </p>
        <div className="calc-inputs-2">
          <label>
            <span>Corriente (mA)</span>
            <input
              type="number"
              inputMode="numeric"
              value={maVal}
              onChange={(e) => setMaVal(Number(e.target.value) || 50)}
            />
          </label>
          <label>
            <span>Tiempo (ms)</span>
            <input
              type="number"
              inputMode="numeric"
              value={msVal}
              onChange={(e) => setMsVal(Number(e.target.value) || 10)}
            />
          </label>
        </div>
        <div className="calc-single-result">
          <span>Producto mAs resultante:</span>
          <strong>{computedMas} mAs</strong>
        </div>
      </div>
    </div>
  );
};
