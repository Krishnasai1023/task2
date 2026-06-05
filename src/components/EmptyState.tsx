import { FileSearch } from 'lucide-react'

interface EmptyStateProps {
  label: string
}

export function EmptyState({ label }: EmptyStateProps) {
  return (
    <div className="flex h-full min-h-[480px] flex-col items-center justify-center rounded-[28px] border border-dashed border-white/15 bg-white/[0.03] px-6 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-[0_0_0_1px_rgba(34,211,238,0.08)]">
        <FileSearch className="h-9 w-9" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/70">
        Viewer idle
      </p>
      <h2 className="mt-3 font-display text-2xl font-bold text-white">No file loaded yet</h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
        Choose {label} from the sidebar, then click View Demo File or Upload Custom File to
        populate the reader.
      </p>
    </div>
  )
}
