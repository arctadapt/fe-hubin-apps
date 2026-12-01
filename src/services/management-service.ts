import { api, json } from './api-client';
import type { Action } from '@/types/management';
import type { FormValues } from '@/validations/management';
import type { DataRecord } from '@/types/api';
export function performAction(action: Action, values: FormValues = {}) {
    const entries = (action.fields || []).flatMap(field => { const value = values[field.key]; return value === undefined || value === '' ? [] : [[field.key, typeof value === 'string' && field.kind !== 'password' ? value.trim() : value] as const]; });
    if (action.multipart) {
        const form = new FormData();
        for (const [key, value] of entries)
            form.append(key, value);
        return api<unknown>(action.path, { method: action.method, body: form });
    }
    const payload = action.buildPayload ? action.buildPayload(Object.fromEntries(entries)) : Object.fromEntries(entries);
    return api<unknown>(action.path, { method: action.method, ...(Object.keys(payload).length ? { body: json(payload) } : {}) });
}
export function fetchRelated(path: string, page: number, signal?: AbortSignal) { return api<DataRecord[] | DataRecord>(`${path}?page=${page}&limit=10`, { signal }); }
export function setPresence(eventId: string, userId: string, presence: boolean) { return api<unknown>(`/event/${eventId}/participant/${encodeURIComponent(userId)}`, { method: 'PUT', body: json({ presence }) }); }
