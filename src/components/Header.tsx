import { Activity, ShieldCheck } from 'lucide-react'

interface HeaderProps {
  activeLabel: string
  modeLabel: string
}

export function Header({ activeLabel, modeLabel }: HeaderProps) {
  return (
    <header className="border-b border-white/10 bg-slate-950/50 px-5 py-4 backdrop-blur-xl md:px-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/80">
            Universal DocReader
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-white md:text-3xl">
            Multi-Format Document Reader & Viewer
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Explore preloaded demos or upload your own files across XML, JSON, PDF, DBMS,
            RDBMS, TXT, and CSV.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-200">
            <ShieldCheck className="h-4 w-4" />
            <span>System operational</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
            <Activity className="h-4 w-4 text-cyan-300" />
            <span>{modeLabel}</span>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
            Active: <span className="font-semibold text-white">{activeLabel}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
