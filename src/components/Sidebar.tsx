import type { DocumentFormat } from '../types'
import type { FormatDefinition } from '../data/documents'

interface SidebarProps {
  activeFormat: DocumentFormat
  items: FormatDefinition[]
  onSelect: (format: DocumentFormat) => void
}

export function Sidebar({ activeFormat, items, onSelect }: SidebarProps) {
  return (
    <aside className="border-r border-white/10 bg-slate-950/75 px-4 py-5 backdrop-blur-xl md:px-5">
      <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/70">Library</p>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Navigate through the seven supported document formats.
        </p>
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon
          const active = activeFormat === item.format

          return (
            <button
              key={item.format}
              type="button"
              onClick={() => onSelect(item.format)}
              className={`group flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                active
                  ? 'border-cyan-400/30 bg-cyan-400/10 shadow-[0_0_0_1px_rgba(34,211,238,0.12)]'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                  active ? 'bg-cyan-400 text-slate-950' : 'bg-white/5 text-cyan-300 group-hover:bg-white/10'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-semibold ${active ? 'text-white' : 'text-slate-200'}`}>
                    {item.label}
                  </span>
                  <span className="rounded-full border border-white/10 bg-slate-900/60 px-2 py-0.5 text-[11px] uppercase tracking-[0.18em] text-slate-300">
                    {item.format}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-400">{item.description}</p>
              </div>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}