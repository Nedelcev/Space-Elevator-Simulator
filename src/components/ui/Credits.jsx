// Credits are hidden on mobile — the author/donate footer lives inside ControlPanel's bottom sheet.
export function Credits() {
  return (
    <div className="hidden md:flex absolute bottom-5 right-4 flex-col gap-2">
      {/* Author card */}
      <div className="glass px-3 py-2.5 rounded-xl flex flex-col gap-1.5" style={{ minWidth: 180 }}>
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', boxShadow: '0 0 8px rgba(139,92,246,0.4)' }}
          >
            G
          </div>
          <div>
            <div className="text-[11px] text-white font-semibold leading-tight">Georgi Nedelchev</div>
            <div className="text-[9px] text-slate-500 leading-tight">Developer & Designer</div>
          </div>
        </div>

        <div className="h-px bg-white/6" />

        <a
          href="https://nedelchev.eu"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[10px] text-blue-400 hover:text-blue-300 transition-colors group"
        >
          <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
          </svg>
          <span className="group-hover:underline underline-offset-2">nedelchev.eu</span>
        </a>
      </div>

      {/* Donate button */}
      <a
        href="https://revolut.me/georginedelchev"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200"
        style={{
          background: 'linear-gradient(135deg, rgba(59,130,246,0.25), rgba(139,92,246,0.25))',
          border: '1px solid rgba(139,92,246,0.35)',
          boxShadow: '0 0 12px rgba(139,92,246,0.15)',
          color: '#c4b5fd',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(59,130,246,0.4), rgba(139,92,246,0.4))'
          e.currentTarget.style.boxShadow = '0 0 20px rgba(139,92,246,0.35)'
          e.currentTarget.style.color = '#ddd6fe'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(59,130,246,0.25), rgba(139,92,246,0.25))'
          e.currentTarget.style.boxShadow = '0 0 12px rgba(139,92,246,0.15)'
          e.currentTarget.style.color = '#c4b5fd'
        }}
      >
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        Support this project
      </a>
    </div>
  )
}
