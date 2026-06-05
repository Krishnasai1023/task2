import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { AlertTriangle, CheckCircle2, FileText, Upload } from 'lucide-react'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { DocumentViewer } from './components/DocumentViewer'
import { demoData, demoFileNames, formatDefinitions, parseCsv } from './data/documents'
import type { DocumentFormat, LoadedDocument, ViewerMode } from './types'

interface ToastState {
  kind: 'success' | 'error'
  message: string
}

const initialFormat: DocumentFormat = 'xml'

function acceptListFor(format: DocumentFormat) {
  return formatDefinitions.find((item) => item.format === format)?.accept ?? '*/*'
}

function modeLabel(mode: ViewerMode, loadedDocument: LoadedDocument | null) {
  if (mode === 'empty' || !loadedDocument) {
    return 'Awaiting file input'
  }

  return mode === 'demo' ? 'Demo library active' : 'Custom file loaded'
}

function isFormatMatch(format: DocumentFormat, fileName: string) {
  const extension = fileName.toLowerCase().split('.').pop() ?? ''

  switch (format) {
    case 'xml':
      return extension === 'xml'
    case 'json':
      return extension === 'json'
    case 'pdf':
      return extension === 'pdf'
    case 'dbms':
      return ['js', 'mongo', 'txt'].includes(extension)
    case 'rdbms':
      return ['sql', 'txt'].includes(extension)
    case 'txt':
      return ['txt', 'md'].includes(extension)
    case 'csv':
      return extension === 'csv'
    default:
      return false
  }
}

function buildDemoDocument(format: DocumentFormat): LoadedDocument {
  switch (format) {
    case 'xml':
    case 'dbms':
    case 'rdbms':
    case 'txt':
      return {
        format,
        name: demoFileNames[format],
        content: String(demoData[format]),
      }
    case 'json':
      return {
        format,
        name: demoFileNames[format],
        content: demoData[format],
      }
    case 'csv':
      return {
        format,
        name: demoFileNames[format],
        content: parseCsv(String(demoData[format])),
      }
    case 'pdf':
      return {
        format,
        name: demoFileNames[format],
        content: String(demoData[format]),
      }
  }
}

export default function App() {
  const [activeFormat, setActiveFormat] = useState<DocumentFormat>(initialFormat)
  const [viewerMode, setViewerMode] = useState<ViewerMode>('empty')
  const [loadedDocument, setLoadedDocument] = useState<LoadedDocument | null>(null)
  const [toast, setToast] = useState<ToastState | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const activeDefinition = formatDefinitions.find((item) => item.format === activeFormat) ?? formatDefinitions[0]!

  function pushToast(nextToast: ToastState) {
    setToast(nextToast)

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }

    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800)
  }

  function handleSelectFormat(format: DocumentFormat) {
    setActiveFormat(format)
    setViewerMode('empty')
    setLoadedDocument(null)
  }

  function handleDemoLoad() {
    setLoadedDocument(buildDemoDocument(activeFormat))
    setViewerMode('demo')
    pushToast({ kind: 'success', message: `${activeDefinition.label} demo loaded successfully.` })
  }

  function triggerUpload() {
    fileInputRef.current?.click()
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFile = event.target.files?.[0]
    event.target.value = ''

    if (!selectedFile) {
      return
    }

    if (!isFormatMatch(activeFormat, selectedFile.name)) {
      pushToast({
        kind: 'error',
        message: `That file does not match the ${activeDefinition.label} section.`,
      })
      return
    }

    const reader = new FileReader()

    reader.onerror = () => {
      pushToast({
        kind: 'error',
        message: `Unable to read ${selectedFile.name}.`,
      })
    }

    if (activeFormat === 'pdf') {
      reader.onload = () => {
        setLoadedDocument({
          format: 'pdf',
          name: selectedFile.name,
          content: String(reader.result ?? ''),
        })
        setViewerMode('custom')
        pushToast({
          kind: 'success',
          message: `${selectedFile.name} parsed as a PDF data URL.`,
        })
      }
      reader.readAsDataURL(selectedFile)
      return
    }

    reader.onload = () => {
      const text = String(reader.result ?? '')

      try {
        if (activeFormat === 'json') {
          setLoadedDocument({
            format: 'json',
            name: selectedFile.name,
            content: JSON.parse(text),
          })
        } else if (activeFormat === 'csv') {
          setLoadedDocument({
            format: 'csv',
            name: selectedFile.name,
            content: parseCsv(text),
          })
        } else {
          setLoadedDocument({
            format: activeFormat,
            name: selectedFile.name,
            content: text,
          })
        }

        setViewerMode('custom')
        pushToast({
          kind: 'success',
          message: `${selectedFile.name} loaded into ${activeDefinition.label}.`,
        })
      } catch {
        pushToast({
          kind: 'error',
          message: `Failed to parse ${selectedFile.name}.`,
        })
      }
    }

    reader.readAsText(selectedFile)
  }

  return (
    <div className="min-h-screen text-slate-100">
      <div className="mx-auto grid min-h-screen w-full max-w-[1680px] grid-cols-1 md:grid-cols-[290px_minmax(0,1fr)]">
        <Sidebar activeFormat={activeFormat} items={formatDefinitions} onSelect={handleSelectFormat} />

        <div className="flex min-h-screen flex-col">
          <Header activeLabel={activeDefinition.label} modeLabel={modeLabel(viewerMode, loadedDocument)} />

          <main className="flex-1 px-5 py-5 md:px-7 md:py-6">
            <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)]">
              <div className="rounded-[30px] border border-white/10 bg-slate-950/55 p-4 shadow-[0_24px_80px_rgba(2,6,23,0.35)] backdrop-blur-xl md:p-5">
                <div className="flex flex-col gap-3 rounded-[24px] border border-white/10 bg-white/[0.03] p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/70">
                      Actions
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      Demo files are preloaded locally; uploads are parsed in the browser.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleDemoLoad}
                      className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-cyan-300"
                    >
                      <FileText className="h-4 w-4" />
                      View Demo File
                    </button>
                    <button
                      type="button"
                      onClick={triggerUpload}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:border-cyan-400/30 hover:bg-cyan-400/10"
                    >
                      <Upload className="h-4 w-4" />
                      Upload Custom File
                    </button>
                  </div>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept={acceptListFor(activeFormat)}
                  onChange={handleFileChange}
                />

                <div className="mt-4 rounded-[26px] border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.015] p-4 md:p-5">
                  <DocumentViewer
                    activeFormat={activeFormat}
                    mode={viewerMode}
                    loadedDocument={loadedDocument}
                  />
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>

      {toast && (
        <div className="pointer-events-none fixed bottom-5 right-5 z-50 max-w-sm">
          <div
            className={`flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-[0_20px_40px_rgba(2,6,23,0.5)] backdrop-blur-xl ${
              toast.kind === 'success'
                ? 'border-emerald-400/20 bg-emerald-500/15 text-emerald-100'
                : 'border-rose-400/20 bg-rose-500/15 text-rose-100'
            }`}
          >
            {toast.kind === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
            ) : (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" />
            )}
            <p className="text-sm leading-6">{toast.message}</p>
          </div>
        </div>
      )}
    </div>
  )
}
