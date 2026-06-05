import { FileCode2, FileText, ImageDown, Table2 } from 'lucide-react'
import { CsvTable } from './CsvTable'
import { EmptyState } from './EmptyState'
import { JsonTree } from './JsonTree'
import { demoData, demoFileNames, demoPdf, parseCsv, prettifyXml } from '../data/documents'
import type { CsvData, DocumentFormat, LoadedDocument, ViewerMode } from '../types'

interface DocumentViewerProps {
  activeFormat: DocumentFormat
  mode: ViewerMode
  loadedDocument: LoadedDocument | null
}

function shell(title: string, content: string) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70 shadow-[0_20px_60px_rgba(2,6,23,0.45)]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm text-slate-400">Formatted for browser-side reading</p>
        </div>
        <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200">
          Read-only
        </div>
      </div>
      <pre className="overflow-x-auto px-5 py-5 text-sm leading-7 text-slate-200">
        <code className="font-mono">{content}</code>
      </pre>
    </div>
  )
}

function renderPdfDemo() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70 shadow-[0_20px_60px_rgba(2,6,23,0.45)]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">{demoPdf.title}</h3>
          <p className="text-sm text-slate-400">{demoPdf.subtitle}</p>
        </div>
        <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
          Simulated PDF preview
        </div>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          <div className="mb-6 flex items-start justify-between gap-4 border-b border-dashed border-white/10 pb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Document</p>
              <p className="mt-2 font-display text-3xl font-bold text-white">Quarterly Report</p>
            </div>
            <FileText className="h-10 w-10 text-cyan-300" />
          </div>

          <div className="space-y-4 text-sm leading-6 text-slate-200">
            <p className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
              Executive summary: this mock PDF page mirrors a formal business report with a balanced
              editorial layout.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Document ID</p>
                <p className="mt-2 font-mono text-slate-100">{demoPdf.documentId}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Date</p>
                <p className="mt-2 text-slate-100">{demoPdf.date}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Pages</p>
            <p className="mt-2 text-3xl font-bold text-white">{demoPdf.pages}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Highlights</p>
            <ul className="mt-3 space-y-3 text-sm text-slate-200">
              {demoPdf.summary.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function parseCsvForDemo(text: string): CsvData {
  return parseCsv(text)
}

export function DocumentViewer({ activeFormat, mode, loadedDocument }: DocumentViewerProps) {
  if (mode === 'empty' || !loadedDocument) {
    return <EmptyState label={activeFormat.toUpperCase()} />
  }

  const viewerTitle =
    mode === 'demo' ? `Demo file · ${demoFileNames[activeFormat]}` : `Uploaded file · ${loadedDocument.name}`

  if (activeFormat === 'csv') {
    const csvDocument = loadedDocument as Extract<LoadedDocument, { format: 'csv' }>
    const csvData = mode === 'demo' ? parseCsvForDemo(String(demoData.csv)) : csvDocument.content

    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
          <div className="flex items-center gap-3">
            <Table2 className="h-4 w-4 text-cyan-300" />
            <span>{viewerTitle}</span>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-300">
            CSV parser
          </span>
        </div>
        <CsvTable data={csvData} />
      </div>
    )
  }

  if (activeFormat === 'json') {
    const jsonDocument = loadedDocument as Extract<LoadedDocument, { format: 'json' }>
    const jsonValue = mode === 'demo' ? demoData.json : jsonDocument.content

    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
          <div className="flex items-center gap-3">
            <FileCode2 className="h-4 w-4 text-cyan-300" />
            <span>{viewerTitle}</span>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-300">
            Collapsible JSON
          </span>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70 p-5 shadow-[0_20px_60px_rgba(2,6,23,0.45)]">
          <JsonTree value={jsonValue} />
        </div>
      </div>
    )
  }

  if (activeFormat === 'pdf') {
    if (mode === 'custom') {
      const pdfDocument = loadedDocument as Extract<LoadedDocument, { format: 'pdf' }>

      return (
        <div className="space-y-5">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <ImageDown className="h-4 w-4 text-cyan-300" />
              <span>{viewerTitle}</span>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-300">
              Data URL preview
            </span>
          </div>

          <iframe
            title={pdfDocument.name}
            src={pdfDocument.content}
            className="h-[760px] w-full rounded-[28px] border border-white/10 bg-white"
          />
        </div>
      )
    }

    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
          <div className="flex items-center gap-3">
            <FileText className="h-4 w-4 text-cyan-300" />
            <span>{viewerTitle}</span>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-300">
            Simulated PDF layout
          </span>
        </div>

        {renderPdfDemo()}
      </div>
    )
  }

  const textDocument = loadedDocument as Extract<LoadedDocument, { format: 'xml' | 'dbms' | 'rdbms' | 'txt' }>
  const textContent = mode === 'demo' ? String(demoData[activeFormat]) : textDocument.content

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
        <div className="flex items-center gap-3">
          <FileText className="h-4 w-4 text-cyan-300" />
          <span>{viewerTitle}</span>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-300">
          Monospace reader
        </span>
      </div>
      {shell(
        activeFormat === 'xml'
          ? 'XML Document'
          : activeFormat === 'dbms'
            ? 'DBMS Script'
            : activeFormat === 'rdbms'
              ? 'RDBMS Schema'
              : 'Plain Text',
        activeFormat === 'xml' ? prettifyXml(textContent) : textContent,
      )}
    </div>
  )
}