import { useState } from 'react'
import { useStore, MATERIALS, TEST_SCENARIOS, SEVERITY } from '../../store/useStore'

// ── Shared helpers ──────────────────────────────────────────────────────────
function Toggle({ label, hint, value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs transition-all border ${
        value
          ? 'bg-blue-600/20 border-blue-400/30 text-blue-300'
          : 'bg-white/5 border-white/8 text-slate-500 hover:bg-white/8 hover:text-slate-300'
      }`}
    >
      <div>
        <div className="font-medium">{label}</div>
        {hint && <div className="text-[10px] mt-0.5 opacity-60">{hint}</div>}
      </div>
      <div className={`w-8 h-4 rounded-full transition-all relative flex-shrink-0 ml-3 ${value ? 'bg-blue-500' : 'bg-slate-600'}`}>
        <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${value ? 'left-4' : 'left-0.5'}`} />
      </div>
    </button>
  )
}

function Slider({ label, value, display, min, max, step, onChange, disabled }) {
  return (
    <div className={disabled ? 'opacity-40 pointer-events-none' : ''}>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-slate-400 font-medium">{label}</span>
        <span className="text-blue-300">{display}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))} />
    </div>
  )
}

function WindCompass({ direction, windSpeed }) {
  const isActive = windSpeed > 5
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-11 h-11 rounded-full border border-white/15 bg-white/4 flex-shrink-0">
        <span className="absolute top-0.5 left-1/2 -translate-x-1/2 text-[7px] text-slate-500">N</span>
        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 text-[7px] text-slate-500">S</span>
        <span className="absolute left-0.5 top-1/2 -translate-y-1/2 text-[7px] text-slate-500">W</span>
        <span className="absolute right-0.5 top-1/2 -translate-y-1/2 text-[7px] text-slate-500">E</span>
        <div className="absolute inset-0 flex items-center justify-center transition-transform duration-200"
          style={{ transform: `rotate(${direction}deg)` }}>
          <div className="w-0.5 h-4 rounded-full"
            style={{
              background: isActive ? 'linear-gradient(to top, transparent, #60a5fa)' : 'rgba(255,255,255,0.2)',
              boxShadow: isActive ? '0 0 4px #60a5fa' : 'none',
            }} />
        </div>
      </div>
      <div className="text-xs text-slate-500">
        <div>{direction}°</div>
        <div className="text-[10px]">{windSpeed < 5 ? 'Calm' : windSpeed < 40 ? 'Light' : windSpeed < 100 ? 'Strong' : windSpeed < 200 ? 'Severe' : 'Extreme'}</div>
      </div>
    </div>
  )
}

// ── Tab contents ─────────────────────────────────────────────────────────────
function StructureTab() {
  const {
    mode, setMode,
    cableMaterial, setCableMaterial,
    cableThickness, setCableThickness,
    climberSpeed, setClimberSpeed,
    climberRunning, setClimberRunning,
    showForces, setShowForces,
    showStressZones, setShowStressZones,
  } = useStore()

  const feasibilityStyles = {
    red:    'bg-red-500/20 text-red-400 border-red-500/30',
    yellow: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    green:  'bg-green-500/20 text-green-400 border-green-500/30',
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="text-xs text-slate-400 mb-2 font-medium">Mode</div>
        <div className="flex gap-2">
          {['earth', 'moon'].map((m) => (
            <button key={m} onClick={() => setMode(m)}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all border ${
                mode === m
                  ? 'bg-blue-600/80 border-blue-400/60 text-white shadow-lg shadow-blue-500/20'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {m === 'earth' ? '🌍 Earth' : '🌕 Moon'}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs text-slate-400 mb-2 font-medium">Cable Material</div>
        <div className="flex flex-col gap-1.5">
          {Object.entries(MATERIALS).map(([key, m]) => (
            <button key={key} onClick={() => setCableMaterial(key)}
              className={`flex items-center justify-between py-2 px-3 rounded-lg text-xs transition-all border ${
                cableMaterial === key
                  ? 'border-blue-400/40 bg-blue-600/20 text-white'
                  : 'border-white/8 bg-white/4 text-slate-400 hover:bg-white/8 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ background: m.color, boxShadow: `0 0 4px ${m.color}` }} />
                <span className="font-medium">{m.name}</span>
              </span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold flex-shrink-0 ${feasibilityStyles[m.feasibility]}`}>
                {m.feasibilityLabel}
              </span>
            </button>
          ))}
        </div>
      </div>

      <Slider label="Cable Thickness" value={cableThickness} display={`${cableThickness.toFixed(1)}x`}
        min={0.3} max={3.0} step={0.1} onChange={setCableThickness} />

      <Slider label="Climber Speed" value={climberSpeed} display={`${(climberSpeed * 200).toFixed(0)} km/h`}
        min={0.1} max={5.0} step={0.1} onChange={setClimberSpeed} />

      <button onClick={() => setClimberRunning(!climberRunning)}
        className={`w-full py-2 rounded-lg text-xs font-semibold transition-all border ${
          climberRunning
            ? 'bg-orange-500/20 border-orange-400/40 text-orange-300 hover:bg-orange-500/30'
            : 'bg-green-500/20 border-green-400/40 text-green-300 hover:bg-green-500/30'
        }`}
      >
        {climberRunning ? '⏸ Pause Climbers' : '▶ Resume Climbers'}
      </button>

      <div>
        <div className="text-xs text-slate-400 mb-2 font-medium">Visualization</div>
        <div className="flex flex-col gap-2">
          <Toggle label="Show Force Arrows" hint="↕ Gravity & Centrifugal" value={showForces} onChange={setShowForces} />
          <Toggle label="Show Stress Zones" hint="🔴 Tension gradient" value={showStressZones} onChange={setShowStressZones} />
        </div>
      </div>

      {showForces && (
        <div className="rounded-lg bg-white/4 border border-white/8 px-3 py-2.5 text-[11px]">
          <div className="text-slate-400 font-medium mb-1.5">Force Legend</div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-0.5 bg-red-400" />
            <span className="text-red-300">Gravity (downward)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-blue-400" />
            <span className="text-blue-300">Centrifugal (outward)</span>
          </div>
          <div className="text-slate-500 text-[10px] mt-1.5">
            Balance at {mode === 'earth' ? 'GEO ~35,786 km' : 'L1 point'}
          </div>
        </div>
      )}
    </div>
  )
}

function AtmosphereTab() {
  const {
    mode,
    windSpeed, setWindSpeed,
    windDirection, setWindDirection,
    vibrationAmplitude, setVibrationAmplitude,
    vibrationMode, setVibrationMode,
    vibrationFreq, setVibrationFreq,
    showAtmosphere, setShowAtmosphere,
  } = useStore()

  const moonMode = mode === 'moon'
  const waveShapes = ['∿', '∿∿', '∿∿∿']

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="text-xs text-slate-400 mb-2 font-medium">Atmospheric Layers</div>
        <Toggle
          label="Show Layer Visualization"
          hint={moonMode ? 'Moon has only a thin exosphere' : '4 layers shown (visually exaggerated)'}
          value={showAtmosphere} onChange={setShowAtmosphere}
        />
      </div>

      <div>
        <div className="text-xs text-slate-400 mb-2 font-medium flex items-center gap-2">
          Wind
          {moonMode && <span className="text-[10px] text-yellow-500/80 font-normal">(Moon: no significant atmosphere)</span>}
        </div>
        <div className={`flex flex-col gap-3 ${moonMode ? 'opacity-40 pointer-events-none' : ''}`}>
          <Slider label="Wind Speed" value={windSpeed} display={`${windSpeed.toFixed(0)} km/h`}
            min={0} max={300} step={1} onChange={setWindSpeed} />
          <div>
            <div className="text-xs text-slate-400 font-medium mb-2">Wind Direction</div>
            <div className="flex items-center gap-3 mb-2">
              <WindCompass direction={windDirection} windSpeed={windSpeed} />
            </div>
            <input type="range" min={0} max={359} step={1} value={windDirection}
              onChange={(e) => setWindDirection(parseFloat(e.target.value))} />
          </div>
          {windSpeed > 30 && (
            <div className="rounded-lg bg-orange-500/10 border border-orange-500/20 px-3 py-2 text-[10px] text-orange-300">
              ⚠ Atmospheric drag active. Climber speed reduced {Math.round((windSpeed / 300) * 55)}% near anchor.
            </div>
          )}
        </div>
      </div>

      <div>
        <div className="text-xs text-slate-400 mb-2 font-medium">Cable Vibration</div>
        <div className="flex flex-col gap-3">
          <Slider label="Vibration Amplitude" value={vibrationAmplitude}
            display={`${(vibrationAmplitude * 100).toFixed(0)}%`}
            min={0} max={1} step={0.01} onChange={setVibrationAmplitude} />
          <div>
            <div className="text-xs text-slate-400 mb-1.5 font-medium">Harmonic Mode</div>
            <div className="flex gap-1.5">
              {[1, 2, 3].map((m) => (
                <button key={m} onClick={() => setVibrationMode(m)}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all border flex flex-col items-center gap-0.5 ${
                    vibrationMode === m
                      ? 'bg-purple-600/30 border-purple-400/50 text-purple-200'
                      : 'bg-white/4 border-white/8 text-slate-500 hover:bg-white/8 hover:text-slate-300'
                  }`}
                >
                  <span className="text-base leading-none">{waveShapes[m - 1]}</span>
                  <span>Mode {m}</span>
                </button>
              ))}
            </div>
            <div className="text-[10px] text-slate-600 mt-1.5">
              {vibrationMode === 1 && 'Fundamental: 1 half-wave. Max amplitude at 50%.'}
              {vibrationMode === 2 && 'First harmonic: antinodes at 25% and 75%.'}
              {vibrationMode === 3 && 'Second harmonic: 3 antinodes. Nodes at 33% and 67%.'}
            </div>
          </div>
          <Slider label="Frequency" value={vibrationFreq} display={`${vibrationFreq.toFixed(1)}×`}
            min={0.2} max={5.0} step={0.1} onChange={setVibrationFreq} />
          {vibrationAmplitude > 0.5 && (
            <div className="rounded-lg bg-red-500/15 border border-red-500/30 px-3 py-2 text-[10px] text-red-300">
              ⚡ High amplitude detected. Cable fatigue accelerating.
              {vibrationAmplitude > 0.75 && ' STRUCTURAL RISK.'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function TestCasesTab() {
  const { activeScenario, applyScenario, resetScenario } = useStore()

  const severityStyle = {
    nominal:   'border-green-500/40  bg-green-500/10  text-green-400',
    caution:   'border-yellow-500/40 bg-yellow-500/10 text-yellow-400',
    danger:    'border-orange-500/40 bg-orange-500/10 text-orange-400',
    emergency: 'border-red-500/40   bg-red-500/10   text-red-400',
    critical:  'border-red-400/60   bg-red-600/15   text-red-300',
  }

  const active = activeScenario ? TEST_SCENARIOS[activeScenario] : null

  return (
    <div className="flex flex-col gap-4">
      {active && (
        <div className={`rounded-xl border px-3 py-3 ${severityStyle[active.severity]}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-base">{active.icon}</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${severityStyle[active.severity]}`}>
              {SEVERITY[active.severity].label}
            </span>
          </div>
          <div className="font-semibold text-xs mb-0.5">{active.name}</div>
          <div className="text-[10px] opacity-75 leading-relaxed">{active.description}</div>
        </div>
      )}

      <div>
        <div className="text-xs text-slate-400 mb-2 font-medium">Select Scenario</div>
        <div className="grid grid-cols-2 gap-1.5">
          {Object.entries(TEST_SCENARIOS).map(([key, s]) => (
            <button key={key} onClick={() => applyScenario(key)}
              className={`flex flex-col items-start gap-1 p-2.5 rounded-xl text-left transition-all border ${
                activeScenario === key
                  ? `${severityStyle[s.severity]} shadow-md`
                  : 'bg-white/4 border-white/8 hover:bg-white/8 text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-lg leading-none">{s.icon}</span>
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${severityStyle[s.severity]}`}>
                  {SEVERITY[s.severity].label}
                </span>
              </div>
              <div className="text-[11px] font-semibold leading-tight">{s.name}</div>
              <div className="text-[9px] opacity-60 leading-tight">{s.description}</div>
            </button>
          ))}
        </div>
      </div>

      <button onClick={resetScenario}
        className="w-full py-2 rounded-lg text-xs font-semibold transition-all border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
      >
        ↺ Reset to Baseline
      </button>

      <div className="rounded-lg bg-blue-500/8 border border-blue-500/15 px-3 py-2.5 text-[10px] text-slate-500 leading-relaxed">
        These scenarios simulate real engineering challenges space elevators must survive.
      </div>
    </div>
  )
}

// ── Main export ──────────────────────────────────────────────────────────────
export function ControlPanel() {
  const [tab, setTab] = useState('structure')
  const [mobileOpen, setMobileOpen] = useState(false)

  const tabs = [
    { id: 'structure',  label: 'Structure' },
    { id: 'atmosphere', label: 'Atmosphere' },
    { id: 'tests',      label: 'Test Cases' },
  ]

  return (
    <>
      {/* ── Mobile backdrop ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Panel (desktop: top-left sidebar / mobile: bottom sheet) ── */}
      <div className={`
        fixed z-40 glass text-white flex flex-col overflow-hidden
        left-0 right-0 bottom-0 rounded-t-2xl
        transition-transform duration-300 ease-out
        ${mobileOpen ? 'translate-y-0' : 'translate-y-full'}
        md:translate-y-0 md:top-4 md:left-4 md:bottom-auto md:right-auto
        md:w-64 md:rounded-xl
        max-h-[78vh] md:max-h-[calc(100vh-2rem)]
      `}>

        {/* Mobile drag handle */}
        <div className="md:hidden flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 bg-white/20 rounded-full" />
        </div>

        {/* Header */}
        <div className="px-4 pt-3 md:pt-4 pb-0 flex-shrink-0">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-blue-400 font-semibold tracking-widest uppercase">Control Panel</div>
            {/* Close button — mobile only */}
            <button
              className="md:hidden text-slate-500 hover:text-white text-lg leading-none p-1"
              onClick={() => setMobileOpen(false)}
            >
              ✕
            </button>
          </div>
          <div className="h-px bg-gradient-to-r from-blue-500/40 to-transparent mb-3" />

          {/* Tabs */}
          <div className="flex rounded-lg bg-white/5 p-0.5 gap-0.5 mb-3">
            {tabs.map(({ id, label }) => (
              <button key={id} onClick={() => setTab(id)}
                className={`flex-1 py-1.5 text-[10px] font-semibold rounded-md transition-all ${
                  tab === id ? 'bg-blue-600/70 text-white shadow' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto px-4 pb-2 flex-1">
          {tab === 'structure'  && <StructureTab />}
          {tab === 'atmosphere' && <AtmosphereTab />}
          {tab === 'tests'      && <TestCasesTab />}
        </div>

        {/* Mobile footer: author + donate */}
        <div className="md:hidden flex-shrink-0 border-t border-white/8 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
              style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)' }}>
              G
            </div>
            <a href="https://nedelchev.eu" target="_blank" rel="noopener noreferrer"
              className="text-[10px] text-blue-400 hover:text-blue-300">
              nedelchev.eu
            </a>
          </div>
          <a href="https://revolut.me/georginedelchev" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold"
            style={{ background: 'linear-gradient(135deg,rgba(59,130,246,0.25),rgba(139,92,246,0.25))', border: '1px solid rgba(139,92,246,0.35)', color: '#c4b5fd' }}>
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Support
          </a>
        </div>
      </div>

      {/* ── Mobile FAB (open/close button) ── */}
      <button
        className="fixed bottom-4 left-4 z-50 md:hidden w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-200"
        style={{
          background: mobileOpen
            ? 'rgba(239,68,68,0.25)'
            : 'linear-gradient(135deg,rgba(59,130,246,0.5),rgba(139,92,246,0.5))',
          border: mobileOpen ? '1px solid rgba(239,68,68,0.4)' : '1px solid rgba(139,92,246,0.5)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
        }}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen
          ? <span className="text-red-300 text-lg">✕</span>
          : <span className="text-lg">⚙️</span>
        }
      </button>
    </>
  )
}
