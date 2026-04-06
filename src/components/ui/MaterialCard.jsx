import { useStore, MATERIALS } from '../../store/useStore'
import { getConfig } from '../../utils/elevatorConfig'

const feasBar = {
  red: { width: '20%', color: '#ef4444', label: 'Not Feasible' },
  yellow: { width: '55%', color: '#f59e0b', label: 'Promising' },
  green: { width: '92%', color: '#22c55e', label: 'Theoretically Viable' },
}

const STATS = {
  steel: { youngs: '200 GPa', stretchFactor: '0.04%', costIndex: 1, color: '#aaa' },
  carbon: { youngs: '1,000 GPa', stretchFactor: '0.2%', costIndex: 3, color: '#38bdf8' },
  graphene: { youngs: '1,050 GPa', stretchFactor: '0.25%', costIndex: 5, color: '#34d399' },
}

export function MaterialCard() {
  const { cableMaterial, mode } = useStore()
  const mat = MATERIALS[cableMaterial]
  const cfg = getConfig(mode)
  const stats = STATS[cableMaterial]
  const feasibility = feasBar[mat.feasibility]

  return (
    <div className="hidden md:flex absolute top-4 right-4 w-60 glass text-white p-4 flex-col gap-3">
      {/* Header */}
      <div>
        <div className="text-xs text-slate-400 font-semibold tracking-widest uppercase mb-1">Material Analysis</div>
        <div className="h-px bg-gradient-to-r from-transparent via-slate-500/30 to-transparent" />
      </div>

      {/* Material name & indicator */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
          style={{ background: `${mat.color}20`, border: `1px solid ${mat.color}40` }}
        >
          <div
            className="w-4 h-4 rounded-full"
            style={{ background: mat.color, boxShadow: `0 0 8px ${mat.color}` }}
          />
        </div>
        <div>
          <div className="font-semibold text-sm">{mat.name}</div>
          <div
            className="text-xs font-medium"
            style={{ color: feasibility.color }}
          >
            {feasibility.label}
          </div>
        </div>
      </div>

      {/* Feasibility bar */}
      <div>
        <div className="flex justify-between text-[10px] text-slate-500 mb-1">
          <span>Feasibility</span>
          <span style={{ color: feasibility.color }}>{feasibility.width}</span>
        </div>
        <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: feasibility.width, background: feasibility.color, boxShadow: `0 0 6px ${feasibility.color}60` }}
          />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Tensile Strength', value: mat.tensile },
          { label: 'Density', value: mat.density },
          { label: "Young's Modulus", value: stats.youngs },
          { label: 'Elongation', value: stats.stretchFactor },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white/4 rounded-lg px-2.5 py-2 border border-white/6">
            <div className="text-[10px] text-slate-500 mb-0.5">{label}</div>
            <div className="text-xs font-semibold text-slate-200">{value}</div>
          </div>
        ))}
      </div>

      {/* Cost indicator */}
      <div>
        <div className="text-[10px] text-slate-500 mb-1">Production Complexity</div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex-1 h-1.5 rounded-full"
              style={{
                background: i <= stats.costIndex ? mat.color : 'rgba(255,255,255,0.1)',
                boxShadow: i <= stats.costIndex ? `0 0 4px ${mat.color}60` : 'none',
              }}
            />
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="bg-white/3 rounded-lg p-3 border border-white/6">
        <p className="text-[11px] text-slate-400 leading-relaxed">{mat.description}</p>
      </div>

      {/* Mode stats */}
      <div>
        <div className="text-[10px] text-slate-500 mb-1.5 font-medium uppercase tracking-wider">{mode === 'earth' ? 'Earth' : 'Lunar'} Elevator</div>
        <div className="flex flex-col gap-1">
          {[
            { label: 'Surface gravity', value: cfg.gravityLabel },
            { label: 'Total altitude', value: cfg.altitudeLabel },
            { label: 'Engineering difficulty', value: cfg.difficulty, color: cfg.difficultyColor },
          ].map(({ label, value, color }) => (
            <div key={label} className="flex justify-between text-[11px]">
              <span className="text-slate-500">{label}</span>
              <span className="font-medium" style={{ color: color || '#e2e8f0' }}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
