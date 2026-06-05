export type DocumentFormat = 'xml' | 'json' | 'pdf' | 'dbms' | 'rdbms' | 'txt' | 'csv'

export type ViewerMode = 'empty' | 'demo' | 'custom'

export interface CsvData {
  headers: string[]
  rows: string[][]
}

export type LoadedDocument =
  | { format: 'xml' | 'dbms' | 'rdbms' | 'txt'; name: string; content: string }
  | { format: 'json'; name: string; content: unknown }
  | { format: 'csv'; name: string; content: CsvData }
  | { format: 'pdf'; name: string; content: string }
