import { Braces, Code, Database, FileText, FileType2, Table2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CsvData, DocumentFormat } from '../types'

export interface FormatDefinition {
  format: DocumentFormat
  label: string
  description: string
  icon: LucideIcon
  accept: string
}

export const formatDefinitions: FormatDefinition[] = [
  {
    format: 'xml',
    label: 'XML',
    description: 'Structured markup and sitemap content',
    icon: Code,
    accept: '.xml,application/xml,text/xml',
  },
  {
    format: 'json',
    label: 'JSON',
    description: 'API responses and nested payloads',
    icon: Braces,
    accept: '.json,application/json',
  },
  {
    format: 'pdf',
    label: 'PDF',
    description: 'Formal reports and invoice previews',
    icon: FileType2,
    accept: '.pdf,application/pdf',
  },
  {
    format: 'dbms',
    label: 'DBMS',
    description: 'Mongo-style export scripts',
    icon: Database,
    accept: '.js,.mongo,.txt,text/plain',
  },
  {
    format: 'rdbms',
    label: 'RDBMS',
    description: 'SQL schema, constraints, and inserts',
    icon: Database,
    accept: '.sql,text/plain',
  },
  {
    format: 'txt',
    label: 'TXT',
    description: 'Plain-text notes and manifests',
    icon: FileText,
    accept: '.txt,text/plain',
  },
  {
    format: 'csv',
    label: 'CSV',
    description: 'Tabular data and exports',
    icon: Table2,
    accept: '.csv,text/csv',
  },
]

export const demoXml = `<catalog>
  <book id="1">
    <title>Designing Interfaces</title>
    <author>Jane Carter</author>
    <genre>productivity</genre>
    <price>39.99</price>
  </book>
  <book id="2">
    <title>Clean Data Pipelines</title>
    <author>Marcus Lee</author>
    <genre>engineering</genre>
    <price>44.00</price>
  </book>
</catalog>`

export const demoJson = {
  id: 'usr_2048',
  name: 'Avery Stone',
  role: 'Product Architect',
  active: true,
  contact: {
    email: 'avery.stone@example.com',
    phone: '+1 (555) 018-2201',
  },
  preferences: {
    theme: 'dark',
    notifications: {
      email: true,
      sms: false,
      digest: 'weekly',
    },
  },
  recentProjects: ['Universal DocReader', 'Design Tokens Catalog', 'Ops Dashboard Revamp'],
}

export const demoPdf = {
  title: 'Quarterly Business Review',
  subtitle: 'Northwind Analytics · FY 2026 Q2',
  documentId: 'PDF-2026-042',
  date: '05 June 2026',
  pages: 3,
  summary: [
    'Revenue grew 18% quarter-over-quarter.',
    'Customer retention improved after the onboarding redesign.',
    'Operational costs stayed within target range.',
  ],
}

export const demoDbms = `db.users.insertMany([
  {
    _id: ObjectId('6650f1f10000000000000001'),
    name: 'Mila',
    role: 'admin',
    active: true,
    tags: ['core', 'ops'],
  },
  {
    _id: ObjectId('6650f1f10000000000000002'),
    name: 'Noah',
    role: 'analyst',
    active: true,
    tags: ['reporting'],
  },
  {
    _id: ObjectId('6650f1f10000000000000003'),
    name: 'Elena',
    role: 'viewer',
    active: false,
    tags: ['archive'],
  },
])`

export const demoRdbms = `CREATE TABLE customers (
  customer_id INT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
  order_id INT PRIMARY KEY AUTO_INCREMENT,
  customer_id INT NOT NULL,
  order_total DECIMAL(10,2) NOT NULL,
  status VARCHAR(30) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_customers
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
    ON DELETE CASCADE
);

INSERT INTO customers (full_name, email) VALUES
  ('Alicia Gomez', 'alicia@example.com'),
  ('Jon Park', 'jon@example.com');

INSERT INTO orders (customer_id, order_total, status) VALUES
  (1, 248.50, 'paid'),
  (1, 91.20, 'processing'),
  (2, 530.00, 'shipped');`

export const demoTxt = `Universal DocReader
===================

This workspace includes a set of preloaded demonstrations for common document and data formats.

- Open a format from the sidebar.
- Load the demo payload to inspect the structure.
- Upload a matching file to swap the content instantly.

Supported files are parsed locally inside the browser.`

export const demoCsv = `name,department,role,location
Asha,Design,Lead,London
Marcus,Engineering,Staff,Remote
Lina,Operations,Manager,Berlin
Theo,Sales,Executive,Singapore`

export const demoData: Record<DocumentFormat, unknown> = {
  xml: demoXml,
  json: demoJson,
  pdf: demoPdf,
  dbms: demoDbms,
  rdbms: demoRdbms,
  txt: demoTxt,
  csv: demoCsv,
}

export const demoFileNames: Record<DocumentFormat, string> = {
  xml: 'catalog-demo.xml',
  json: 'profile-response.json',
  pdf: 'quarterly-report.pdf',
  dbms: 'mongo-export.js',
  rdbms: 'schema.sql',
  txt: 'readme.txt',
  csv: 'team-roster.csv',
}

export function parseCsv(text: string): CsvData {
  const rows: string[][] = []
  let currentRow: string[] = []
  let currentValue = ''
  let inQuotes = false

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index]
    const nextCharacter = text[index + 1]

    if (character === '"') {
      if (inQuotes && nextCharacter === '"') {
        currentValue += '"'
        index += 1
      } else {
        inQuotes = !inQuotes
      }
      continue
    }

    if (character === ',' && !inQuotes) {
      currentRow.push(currentValue.trim())
      currentValue = ''
      continue
    }

    if ((character === '\n' || character === '\r') && !inQuotes) {
      if (character === '\r' && nextCharacter === '\n') {
        index += 1
      }

      currentRow.push(currentValue.trim())
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow)
      }
      currentRow = []
      currentValue = ''
      continue
    }

    currentValue += character
  }

  if (currentValue.length > 0 || currentRow.length > 0) {
    currentRow.push(currentValue.trim())
    rows.push(currentRow)
  }

  const [headerRow = [], ...dataRows] = rows
  return {
    headers: headerRow,
    rows: dataRows,
  }
}

export function prettifyXml(input: string): string {
  const compact = input.replace(/>\s+</g, '><').trim()
  const tokens = compact.split(/(?=<)|(?<=>)/g).filter(Boolean)
  let indentLevel = 0
  const indentUnit = '  '

  return tokens
    .map((token) => {
      const trimmed = token.trim()
      if (/^<\//.test(trimmed)) {
        indentLevel = Math.max(indentLevel - 1, 0)
      }

      const line = `${indentUnit.repeat(indentLevel)}${trimmed}`

      if (/^<[^!?/][^>]*[^/]>$/.test(trimmed) && !trimmed.includes('</')) {
        indentLevel += 1
      }

      return line
    })
    .join('\n')
}
