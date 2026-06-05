import type { CsvData } from '../types'

interface CsvTableProps {
  data: CsvData
}

export function CsvTable({ data }: CsvTableProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/60">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">CSV Preview</h3>
          <p className="text-sm text-slate-400">
            {data.headers.length} columns · {data.rows.length} rows parsed locally
          </p>
        </div>
        <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
          Interactive table
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/10 text-left text-sm">
          <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.18em] text-slate-300">
            <tr>
              {data.headers.map((header, index) => (
                <th key={`${header || 'column'}-${index}`} className="px-5 py-4 font-semibold">
                  {header || 'Column'}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {data.rows.map((row, rowIndex) => (
              <tr key={`${rowIndex}-${row.join('-')}`} className="odd:bg-white/[0.015]">
                {data.headers.map((header, columnIndex) => (
                  <td key={`${header || 'column'}-${columnIndex}`} className="px-5 py-4 text-slate-200">
                    {row[columnIndex] ?? '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
