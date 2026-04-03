import { useEffect, useRef, useState } from 'react'
import { useStore, TEST_SCENARIOS, SEVERITY } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'

function ScenarioBanner() {
  const { activeScenario, windSpeed, vibrationAmplitude } = useStore()
  const [visible, setVisible] = useState(false)
  const prevScenario = useRef(null)

  useEffect(() => {
    if (activeScenario !== prevScenario.current) {
      prevScenario.current = activeScenario
      setVisible(true)
      if (!activeScenario) {
        const t = setTimeout(() => setVisible(false), 600)
        return () => clearTimeout(t)
      }
    }
  }, [activeScenario])

  if (!activeScenario && !visible) return null

  const scenario = TEST_SCENARIOS[activeScenario]
  if (!scenario) return null

  const sev = SEVERITY[scenario.severity]

  return (
    <div
      className="glass flex items-center gap-2 px-4 py-2 rounded-xl mt-2"
      style={{ border: `1px solid ${sev.ring}`, boxShadow: `0 0 16px ${sev.ring}` }}
    >
      <span className="text-base">{scenario.icon}</span>
      <div>
        <span className="text-xs font-semibold text-white mr-2">{scenario.name}</span>
        <span
          className="text-[10px] font-bold px-1.5 py-0.5 rounded-full border"
          style={{ color: sev.color, borderColor: sev.ring }}
        >
          {sev.label}
        </span>
      </div>
      <span className="text-[10px] text-slate-500 ml-1">· Active Scenario</span>
    </div>
  )
}

// Live telemetry bar
function TelemetryBar() {
  const { windSpeed, vibrationAmplitude, mode } = useStore()
  const cfg = getConfig(mode)

  const items = [
    { label: 'Gravity', value: cfg.gravityLabel, icon: '↓' },
    { label: 'Wind',    value: `${windSpeed.toFixed(0)} km/h`, icon: '💨',
      alert: windSpeed > 150 },
    { label: 'Vib',     value: `${(vibrationAmplitude * 100).toFixed(0)}%`, icon: '〰️',
      alert: vibrationAmplitude > 0.5 },
  ]

  if (windSpeed < 1 && vibrationAmplitude < 0.01) return null

  return (
    <div className="glass flex gap-3 px-4 py-1.5 rounded-xl mt-2">
      {items.map(({ label, value, icon, alert }) => (
        <div key={label} className="flex items-center gap-1.5 text-[10px]">
          <span>{icon}</span>
          <span className="text-slate-500">{label}:</span>
          <span className={`font-semibold ${alert ? 'text-red-400' : 'text-slate-300'}`}>{value}</span>
        </div>
      ))}
    </div>
  )
}

export function HUD() {
  const { mode, setCameraFocus } = useStore()
  const cfg = getConfig(mode)

  const focusButtons = [
    { key: 'base',          label: '🏗 Base' },
    { key: 'mid',           label: '🔗 Mid-Cable' },
    { key: 'counterweight', label: '⚙ Counterweight' },
  ]

  return (
    <>
      {/* Title + scenario banner */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
        <h1
          className="text-white/90 text-xl font-bold tracking-tight"
          style={{ textShadow: '0 0 20px rgba(96,165,250,0.5)' }}
        >
          Space Elevator Simulator
        </h1>
        <div className="text-xs text-slate-500 mt-0.5 font-medium">
          {cfg.label}
          <span className="mx-1.5 opacity-40">·</span>
          Interactive 3D Visualization
        </div>
        <div className="pointer-events-auto">
          <ScenarioBanner />
          <TelemetryBar />
        </div>
      </div>

      {/* Camera focus buttons */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {focusButtons.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setCameraFocus(key)}
            className="glass px-4 py-2 text-xs text-slate-300 hover:text-white rounded-xl transition-all hover:border-blue-400/30 hover:bg-blue-600/15 border border-white/8 font-medium"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Controls hint */}
      <div className="absolute bottom-16 right-4 text-[10px] text-slate-600 text-right pointer-events-none">
        <div>🖱 Drag to orbit · Scroll to zoom</div>
        <div className="mt-0.5">Click objects for info</div>
      </div>
    </>
  )
}
