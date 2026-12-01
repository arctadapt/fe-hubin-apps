import type { Action, Field } from '@/types/management';
export type FormValues = Record<string, string | File>;
export function initialValues(action: Action): FormValues {
    return Object.fromEntries((action.fields || []).filter(f => f.kind !== 'file').map(f => { const raw = action.initial?.[f.key]; const value = typeof raw === 'string' || typeof raw === 'number' || typeof raw === 'boolean' ? String(raw) : ''; return [f.key, f.kind === 'date' ? value.slice(0, 10) : value]; }));
}
export function validateField(field: Field, value: string | File | undefined): string | undefined {
    if (value === undefined || value === '')
        return field.optional ? undefined : `${field.label} wajib diisi.`;
    if (field.kind === 'file') {
        if (typeof value === 'string')
            return 'Pilih file yang valid.';
        if (value.size === 0 || value.size > 4 * 1024 * 1024)
            return 'Ukuran file harus antara 1 byte dan 4 MB.';
        if (field.accept?.startsWith('image/') && !field.accept.split(',').includes(value.type))
            return 'Format gambar tidak didukung.';
        if (field.accept === '.xls,.xlsx' && !/\.xlsx?$/i.test(value.name))
            return 'Gunakan file XLS atau XLSX.';
        return;
    }
    if (typeof value !== 'string')
        return 'Nilai tidak valid.';
    const v = field.kind === 'password' ? value : value.trim();
    if (!v && !field.optional)
        return `${field.label} wajib diisi.`;
    if (field.kind === 'date') {
        const date = new Date(v + 'T00:00:00Z');
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(date.getTime()) || date.toISOString().slice(0,10) !== v) return 'Tanggal tidak valid.';
    }
    if (field.kind === 'select' && !field.options?.some(o => o.value === v)) return 'Pilih opsi yang tersedia.';
    if (field.kind === 'number') {
        const n = Number(v);
        if (!/^\d+$/.test(v) || !Number.isSafeInteger(n) || n < (field.min ?? 0) || n > (field.max ?? 2147483647)) return 'Masukkan bilangan bulat dalam rentang yang diizinkan.';
        return;
    }
    if (field.min && v.length < field.min)
        return `Minimal ${field.min} karakter.`;
    if (field.max && v.length > field.max)
        return `Maksimal ${field.max} karakter.`;
    if (field.pattern && !new RegExp(`^(?:${field.pattern})$`).test(v))
        return 'Format tidak valid.';
    if (field.kind === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        return 'Email tidak valid.';
    return;
}
export function validateAction(action: Action, values: FormValues) {
    const errors: Record<string, string> = {};
    for (const field of action.fields || []) {
        const error = validateField(field, values[field.key]);
        if (error)
            errors[field.key] = error;
    }
    if (typeof values.start_date === 'string' && typeof values.end_date === 'string' && values.end_date !== '' && values.end_date < values.start_date)
        errors.end_date = 'Tanggal lulus tidak boleh sebelum tanggal masuk.';
    return { ...errors, ...action.validate?.(values) };
}
