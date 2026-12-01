'use client';
import { useState, useRef, type FormEvent } from 'react';
import { Dialog } from '@/components/ui/dialog';
import { performAction } from '@/services/management-service';
import { ApiError } from '@/services/api-client';
import { initialValues, validateAction, type FormValues } from '@/validations/management';
import type { Action, Field } from '@/types/management';
function FormField({ field, value, error, onChange }: {
    field: Field;
    value: string | File | undefined;
    error?: string;
    onChange: (value: string | File | undefined) => void;
}) {
    const id = `manage-${field.key}`;
    const described = [field.hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined;
    const common = { id, name: field.key, required: !field.optional, 'aria-invalid': !!error, 'aria-describedby': described };
    return <div className={`management-field ${field.kind === 'textarea' || field.kind === 'file' ? 'full' : ''}`}><label htmlFor={id}>{field.label}{field.optional && <small> (opsional)</small>}</label>{field.kind === 'file' ? <input {...common} type="file" accept={field.accept} onChange={e => onChange(e.target.files?.[0])}/> : field.kind === 'select' ? <select {...common} value={typeof value === 'string' ? value : ''} onChange={e => onChange(e.target.value)}><option value="">Pilih {field.label.toLowerCase()}</option>{field.options?.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select> : field.kind === 'textarea' ? <textarea {...common} rows={4} value={typeof value === 'string' ? value : ''} onChange={e => onChange(e.target.value)} maxLength={field.max}/> : <input {...common} type={field.kind || 'text'} value={typeof value === 'string' ? value : ''} onChange={e => onChange(e.target.value)} maxLength={field.kind === 'number' ? undefined : field.max} min={field.kind === 'number' ? field.min : undefined} max={field.kind === 'number' ? field.max : undefined} step={field.kind === 'number' ? 1 : undefined} autoComplete={field.kind === 'password' ? 'new-password' : 'off'}/>} {field.hint && <small id={`${id}-hint`} className="muted">{field.hint}</small>}{error && <small id={`${id}-error`} className="form-error">{error}</small>}</div>;
}
export function ActionDialog({ action, onClose, onSuccess }: {
    action: Action;
    onClose: () => void;
    onSuccess: () => void;
}) {
    const [values, setValues] = useState<FormValues>(() => initialValues(action));
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [serverErrors, setServerErrors] = useState<string[]>([]);
    const [busy, setBusy] = useState(false);
    const lock = useRef(false);
    async function submit(e: FormEvent) { e.preventDefault(); if (lock.current || action.blocked)
        return; const next = validateAction(action, values); setErrors(next); setServerErrors([]); if (Object.keys(next).length)
        return; lock.current = true; setBusy(true); try {
        await performAction(action, values);
        onSuccess();
    }
    catch (error) {
        setServerErrors(error instanceof ApiError ? [error.message, ...error.details] : ['Gagal menyimpan perubahan. Periksa koneksi.']);
    }
    finally {
        lock.current = false;
        setBusy(false);
    } }
    return <Dialog title={action.title} onClose={onClose} busy={busy}><form onSubmit={submit} noValidate className="management-form"><div className="dialog-body">{action.confirm && <p>{action.confirm}</p>}{action.hint && <p className="muted">{action.hint}</p>}{action.blocked && <p role="alert" className="management-alert">{action.blocked}</p>}<fieldset disabled={busy || !!action.blocked} className="management-fields">{action.fields?.map(field => <FormField key={field.key} field={field} value={values[field.key]} error={errors[field.key]} onChange={value => setValues(old => { const next = { ...old }; if (value === undefined)
        delete next[field.key];
    else
        next[field.key] = value; return next; })}/>)}</fieldset>{serverErrors.length > 0 && <div role="alert" className="management-alert">{serverErrors.map((message, i) => <p key={i}>{message}</p>)}</div>}</div><footer className="dialog-actions"><button type="button" className="secondary" disabled={busy} onClick={onClose}>Batal</button><button className={action.method === 'DELETE' ? 'danger-button' : 'primary'} type="submit" disabled={busy || !!action.blocked}>{busy ? 'Memproses…' : action.confirm ? action.label : 'Simpan'}</button></footer></form></Dialog>;
}
