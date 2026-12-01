import type { DataRecord } from '@/types/api';
import { date, statusNames } from './format';
export function valueAt(row: DataRecord, key: string): unknown { return key.split('.').reduce<unknown>((acc, k) => acc && typeof acc === 'object' ? (acc as DataRecord)[k] : undefined, row); }
export function displayValue(row: DataRecord, key: string): string { const v = valueAt(row, key); if (v == null)
    return '—'; if (typeof v === 'string')
    return key.endsWith('At') || key.endsWith('_date') ? date(v) : key === 'status' ? statusNames[v] || v : v; if (typeof v === 'number')
    return String(v); if (typeof v === 'boolean')
    return v ? 'Ya' : 'Tidak'; return '—'; }
