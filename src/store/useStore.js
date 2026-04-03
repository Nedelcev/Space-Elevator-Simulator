import { create } from 'zustand'

export const MATERIALS = {
  steel: {
    name: 'Steel',
    tensile: '1.7 GPa',
    density: '7,800 kg/m³',
    feasibility: 'red',
    feasibilityLabel: 'Not Feasible',
    color: '#aaaaaa',
    emissive: '#555555',
    description: 'Traditional high-tensile steel. Far too heavy and weak for a space elevator — would snap under its own weight before reaching orbit.',
    metalness: 0.9,
    roughness: 0.15,
  },
  carbon: {
    name: 'Carbon Nanotubes',
    tensile: '63 GPa',
    density: '1,300 kg/m³',
    feasibility: 'yellow',
    feasibilityLabel: 'Promising',
    color: '#38bdf8',
    emissive: '#0ea5e9',
    description: 'Individual carbon nanotubes are incredibly strong. Manufacturing defect-free fibers at scale remains a major engineering challenge.',
    metalness: 0.3,
    roughness: 0.4,
  },
  graphene: {
    name: 'Graphene Composite',
    tensile: '130 GPa',
    density: '1,000 kg/m³',
    feasibility: 'green',
    feasibilityLabel: 'Theoretically Viable',
    color: '#34d399',
    emissive: '#10b981',
    description: 'Graphene composites offer the highest theoretical strength-to-weight ratio. Represents the frontier of materials science.',
    metalness: 0.2,
    roughness: 0.5,
  },
}

export const TEST_SCENARIOS = {
  calm: {
    name: 'Calm Conditions',
    icon: '🌤',
    severity: 'nominal',
    description: 'Ideal ops. Clear skies at anchor station.',
    windSpeed: 5, windDirection: 45,
    vibrationAmplitude: 0.02, vibrationMode: 1, vibrationFreq: 0.3,
    climberRunning: true,
  },
  nominal: {
    name: 'Nominal Operations',
    icon: '✅',
    severity: 'nominal',
    description: 'Standard cargo run. Light equatorial trade winds.',
    windSpeed: 22, windDirection: 120,
    vibrationAmplitude: 0.04, vibrationMode: 1, vibrationFreq: 0.5,
    climberRunning: true,
  },
  squall: {
    name: 'Equatorial Squall',
    icon: '⛈',
    severity: 'caution',
    description: 'Tropical squall at anchor. Elevated sway. Climbers slowing.',
    windSpeed: 95, windDirection: 200,
    vibrationAmplitude: 0.18, vibrationMode: 1, vibrationFreq: 0.9,
    climberRunning: true,
  },
  resonance: {
    name: 'Resonance Event',
    icon: '〰️',
    severity: 'danger',
    description: 'Climber cadence matches cable natural frequency. Dangerous standing waves.',
    windSpeed: 30, windDirection: 90,
    vibrationAmplitude: 0.65, vibrationMode: 2, vibrationFreq: 2.2,
    climberRunning: true,
  },
  hurricane: {
    name: 'Category 5 Hurricane',
    icon: '🌀',
    severity: 'emergency',
    description: 'Extreme cyclonic winds at anchor. All climbers halted. Cable at stress limit.',
    windSpeed: 260, windDirection: 270,
    vibrationAmplitude: 0.45, vibrationMode: 1, vibrationFreq: 1.6,
    climberRunning: false,
  },
  debris: {
    name: 'Debris Impact',
    icon: '☄️',
    severity: 'critical',
    description: 'Micrometeorite at mid-cable (72 km/s). Multi-mode vibration burst.',
    windSpeed: 10, windDirection: 60,
    vibrationAmplitude: 0.88, vibrationMode: 3, vibrationFreq: 3.8,
    climberRunning: false,
  },
}

export const SEVERITY = {
  nominal:   { label: 'NOMINAL',   color: '#22c55e', ring: 'rgba(34,197,94,0.35)' },
  caution:   { label: 'CAUTION',   color: '#eab308', ring: 'rgba(234,179,8,0.35)' },
  danger:    { label: 'DANGER',    color: '#f97316', ring: 'rgba(249,115,22,0.4)' },
  emergency: { label: 'EMERGENCY', color: '#ef4444', ring: 'rgba(239,68,68,0.45)' },
  critical:  { label: 'CRITICAL',  color: '#dc2626', ring: 'rgba(220,38,38,0.55)' },
}

export const useStore = create((set) => ({
  // — Structural —
  mode: 'earth',
  cableMaterial: 'carbon',
  cableThickness: 1.0,
  climberSpeed: 1.0,
  climberRunning: true,
  showForces: false,
  showStressZones: true,
  cameraFocus: null,

  // — Atmosphere & Physics —
  windSpeed: 0,
  windDirection: 45,
  vibrationAmplitude: 0,
  vibrationMode: 1,
  vibrationFreq: 1.0,
  showAtmosphere: true,

  // — Test scenarios —
  activeScenario: null,

  // — Actions —
  setMode: (mode) => set({ mode }),
  setCableMaterial: (mat) => set({ cableMaterial: mat }),
  setCableThickness: (t) => set({ cableThickness: t }),
  setClimberSpeed: (s) => set({ climberSpeed: s }),
  setClimberRunning: (r) => set({ climberRunning: r }),
  setShowForces: (v) => set({ showForces: v }),
  setShowStressZones: (v) => set({ showStressZones: v }),
  setCameraFocus: (f) => set({ cameraFocus: f }),

  setWindSpeed: (v) => set({ windSpeed: v }),
  setWindDirection: (v) => set({ windDirection: v }),
  setVibrationAmplitude: (v) => set({ vibrationAmplitude: v }),
  setVibrationMode: (v) => set({ vibrationMode: v }),
  setVibrationFreq: (v) => set({ vibrationFreq: v }),
  setShowAtmosphere: (v) => set({ showAtmosphere: v }),

  applyScenario: (key) => {
    const s = TEST_SCENARIOS[key]
    if (!s) return
    set((state) => ({
      activeScenario: key,
      windSpeed: s.windSpeed,
      windDirection: s.windDirection,
      vibrationAmplitude: s.vibrationAmplitude,
      vibrationMode: s.vibrationMode,
      vibrationFreq: s.vibrationFreq,
      climberRunning: s.climberRunning ?? state.climberRunning,
    }))
  },

  resetScenario: () => set({
    activeScenario: null,
    windSpeed: 0,
    windDirection: 45,
    vibrationAmplitude: 0,
    vibrationMode: 1,
    vibrationFreq: 1.0,
    climberRunning: true,
  }),
}))
