interface JsonTreeProps {
  value: unknown
  label?: string
  depth?: number
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function formatPrimitive(value: unknown): string {
  if (typeof value === 'string') return `"${value}"`
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (value === null) return 'null'
  return 'undefined'
}

export function JsonTree({ value, label, depth = 0 }: JsonTreeProps) {
  if (Array.isArray(value)) {
    return (
      <details className="group" open={depth < 1}>
        <summary className="cursor-pointer list-none rounded-xl px-3 py-2 text-sm text-slate-200 transition hover:bg-white/[0.04]">
          <span className="font-medium text-cyan-300">{label ?? 'Array'}</span>
          <span className="ml-2 text-slate-400">[{value.length}]</span>
        </summary>
        <div className="ml-5 border-l border-white/10 pl-4">
          {value.map((item, index) => (
            <JsonTree key={index} label={`${index}`} value={item} depth={depth + 1} />
          ))}
        </div>
      </details>
    )
  }

  if (isPlainObject(value)) {
    const entries = Object.entries(value)
    return (
      <details className="group" open={depth < 1}>
        <summary className="cursor-pointer list-none rounded-xl px-3 py-2 text-sm text-slate-200 transition hover:bg-white/[0.04]">
          <span className="font-medium text-cyan-300">{label ?? 'Object'}</span>
          <span className="ml-2 text-slate-400">{'{' + entries.length + '}'}</span>
        </summary>
        <div className="ml-5 border-l border-white/10 pl-4">
          {entries.map(([key, nestedValue]) => (
            <JsonTree key={key} label={key} value={nestedValue} depth={depth + 1} />
          ))}
        </div>
      </details>
    )
  }

  return (
    <div className="flex items-start gap-3 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-white/[0.03]">
      {label && <span className="min-w-0 shrink-0 font-medium text-cyan-300">{label}</span>}
      <span className="text-slate-500">:</span>
      <span className="break-all font-mono text-slate-100">{formatPrimitive(value)}</span>
    </div>
  )
}
