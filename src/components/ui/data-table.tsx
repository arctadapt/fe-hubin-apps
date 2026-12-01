import type { ReactNode } from 'react';
import type { DataRecord, Pagination } from '@/types/api';
import { displayValue } from '@/utils/record';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function DataTable({ rows, columns, actions }: {
  rows: DataRecord[];
  columns: { key: string; label: string }[];
  actions?: (row: DataRecord) => ReactNode;
}) {
  return <div className="table-scroll" tabIndex={0} role="region" aria-label="Tabel data, dapat digeser horizontal">
    <table><thead><tr>{columns.map(column => <th key={column.key} scope="col">{column.label}</th>)}{actions && <th scope="col">Aksi</th>}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={String(row.id || index)}>{columns.map(column => <td key={column.key}>{displayValue(row, column.key)}</td>)}{actions && <td><div className="row-actions">{actions(row)}</div></td>}</tr>)}</tbody>
    </table>
  </div>;
}
export function Pager({ meta, page, onChange }: { meta: Pagination; page: number; onChange: (page: number) => void }) {
  return <nav className="pagination" aria-label="Paginasi tabel"><span aria-live="polite">Halaman {meta.page} dari {Math.max(1, meta.total_pages)} · {meta.total} data</span><div><button type="button" className="icon-button" aria-label="Halaman sebelumnya" disabled={page <= 1} onClick={() => onChange(page - 1)}><ChevronLeft size={18} /></button><button type="button" className="icon-button" aria-label="Halaman berikutnya" disabled={page >= meta.total_pages} onClick={() => onChange(page + 1)}><ChevronRight size={18} /></button></div></nav>;
}
