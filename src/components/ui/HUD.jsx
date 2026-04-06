import { useEffect, useRef, useState } from 'react'
import { useStore, TEST_SCENARIOS, SEVERITY } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'

function ScenarioBanner() {
  const { activeScenario } = useStore()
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
      className="glass flex items-center gap-2 px-3 py-1.5 rounded-xl mt-1.5"
      style={{ border: `1px solid ${sev.ring}`, boxShadow: `0 0 16px ${sev.ring}` }}
    >
      <span className="text-sm">{scenario.icon}</span>
      <span className="text-[11px] font-semibold text-white">{scenario.name}</span>
      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full border"
        style={{ color: sev.color, borderColor: sev.ring }}>
        {sev.label}
      </span>
    </div>
  )
}

function TelemetryBar() {
  const { windSpeed, vibrationAmplitude, mode } = useStore()
  const cfg = getConfig(mode)

  if (windSpeed < 1 && vibrationAmplitude < 0.01) return null

  return (
    <div className="glass flex gap-3 px-3 py-1.5 rounded-xl mt-1.5">
      {[
        { label: 'Gravity', value: cfg.gravityLabel, alert: false },
        { label: 'Wind',    value: `${windSpeed.toFixed(0)} km/h`, alert: windSpeed > 150 },
        { label: 'Vib',     value: `${(vibrationAmplitude * 100).toFixed(0)}%`, alert: vibrationAmplitude > 0.5 },
      ].map(({ label, value, alert }) => (
        <div key={label} className="flex items-center gap-1 text-[10px]">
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
    { key: 'mid',           label: '🔗 Mid' },
    { key: 'counterweight', label: '⚙ Top' },
  ]

  return (
    <>
      {/* Title + banners — centered top */}
      <div className="absolute top-3 md:top-4 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-10"
        style={{ width: 'max-content', maxWidth: 'calc(100vw - 8rem)' }}>
        <h1
          className="text-white/90 text-base md:text-xl font-bold tracking-tight text-center"
          style={{ textShadow: '0 0 20px rgba(96,165,250,0.5)' }}
        >
          Space Elevator Simulator
        </h1>
        <div className="hidden md:block text-xs text-slate-500 mt-0.5 font-medium text-center">
          {cfg.label}
          <span className="mx-1.5 opacity-40">·</span>
          Interactive 3D Visualization
        </div>
        {/* Mobile mode label */}
        <div className="md:hidden text-[10px] text-slate-600 mt-0.5">{cfg.label}</div>

        <div className="pointer-events-auto">
          <ScenarioBanner />
          <TelemetryBar />
        </div>
      </div>

      {/* Camera focus buttons — bottom center */}
      {/* On mobile: pushed up to clear the FAB; smaller text */}
      <div className="absolute bottom-20 md:bottom-5 left-1/2 -translate-x-1/2 flex gap-1.5 md:gap-2 z-10">
        {focusButtons.map(({ key, label }) => (
          <button key={key} onClick={() => setCameraFocus(key)}
            className="glass px-2.5 md:px-4 py-1.5 md:py-2 text-[10px] md:text-xs text-slate-300 hover:text-white rounded-xl transition-all hover:border-blue-400/30 hover:bg-blue-600/15 border border-white/8 font-medium"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Controls hint — desktop only, bottom right above credits */}
      <div className="hidden md:block absolute bottom-20 right-4 text-[10px] text-slate-600 text-right pointer-events-none">
        <div>🖱 Drag to orbit · Scroll to zoom</div>
        <div className="mt-0.5">Click objects for info</div>
      </div>
    </>
  )
}
