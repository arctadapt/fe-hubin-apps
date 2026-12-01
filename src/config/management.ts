import type { Action, Field, Filter, RelatedList } from '@/types/management';
import type { DataRecord, Role } from '@/types/api';
const text = (key: string, label: string, min = 2, max?: number): Field => ({ key, label, min, max });
const photo = (key: string, label: string, optional = false): Field => ({ key, label, kind: 'file', accept: 'image/jpeg,image/png,image/webp', optional, hint: 'JPG, PNG atau WebP, maksimal 4 MB.' });
const account: Field[] = [text('username', 'Username', 4, 20), text('first_name', 'Nama depan', 2, 20), text('last_name', 'Nama belakang', 2, 20), { key: 'email', label: 'Email', kind: 'email' }, { key: 'phone', label: 'Nomor telepon', kind: 'tel' }, { key: 'password', label: 'Password awal', kind: 'password', min: 6 }];
const company = (edit = false): Field[] => [text('company_name', 'Nama perusahaan', 2, 20), { ...text('description', 'Deskripsi', 10, 200), kind: 'textarea' }, text('location', 'Lokasi', 2, 200), photo('company_logo', 'Logo perusahaan', edit)];
const alumni: Field[] = [text('full_name', 'Nama lengkap', 2, 100), { key: 'nisn', label: 'NISN', pattern: '[0-9]{10}', hint: '10 digit, termasuk nol di depan.' }, text('major', 'Jurusan', 1), { key: 'start_date', label: 'Tanggal masuk', kind: 'date' }, { key: 'end_date', label: 'Tanggal lulus', kind: 'date' }];
const event = (edit = false): Field[] => [text('title', 'Judul event', 2, 50), { ...text('description', 'Deskripsi', 2, 2500), kind: 'textarea' }, text('location', 'Lokasi', 2, 1000), photo('event_poster', 'Poster event', edit)];
const announcement = (edit = false): Field[] => [text('title', 'Judul', 2, 100), { ...text('description', 'Isi pengumuman', 10, 500), kind: 'textarea' }, photo('image_path', 'Gambar', edit)];
const category = [text('category_name', 'Nama kategori', 1, 255)];
const id = (row: DataRecord) => typeof row.id === 'string' ? encodeURIComponent(row.id) : '';
const remove = (path: string, label = 'Hapus'): Action => ({ label, title: label, method: 'DELETE', path, confirm: 'Data akan dihapus sesuai aturan backend. Lanjutkan?' });
const create = (label: string, path: string, fields: Field[], multipart = false): Action => ({ label, title: label, method: 'POST', path, fields, multipart });
const edit = (label: string, path: string, fields: Field[], initial: DataRecord, multipart = false): Action => ({ label, title: label, method: 'PUT', path, fields, initial, multipart });
export const managementSections = ['users', 'companies', 'alumni', 'categories', 'events', 'announcements'];
export function filtersFor(section: string, role: Role): Filter[] {
    if (section === 'users' && role === 'Admin')
        return [{ key: 'status', label: 'Status akun', options: [{ value: 'active', label: 'Aktif' }, { value: 'deleted', label: 'Nonaktif' }] }, { key: 'roles', label: 'Role', options: [{ value: '', label: 'Semua role' }, ...['Admin', 'Hubin', 'Company', 'Alumni'].map(r => ({ value: r, label: r }))] }];
    if (section === 'companies')
        return [{ key: 'status', label: 'Status akun', options: [{ value: 'active', label: 'Aktif' }, { value: 'deleted', label: 'Nonaktif' }] }];
    if (section === 'alumni')
        return [{ key: 'is_registered', label: 'Status registrasi', options: [{ value: '', label: 'Semua' }, { value: 'true', label: 'Terdaftar' }, { value: 'false', label: 'Belum terdaftar' }] }];
    return [];
}
export function createActions(section: string, role: Role): Action[] {
    if (section === 'users' && role === 'Admin')
        return [create('Tambah petugas Hubin', '/user/hubin', account)];
    if (section === 'companies' && role === 'Admin')
        return [create('Tambah perusahaan', '/user/company', [...account, ...company()], true)];
    if (section === 'alumni' && (role === 'Admin' || role === 'Hubin'))
        return [create('Tambah alumni', '/alumni-master', alumni), { ...create('Import Excel', '/auth/upload-alumni', [{ key: 'file', label: 'File Excel', kind: 'file', accept: '.xls,.xlsx' }], true), hint: 'Sheet pertama: Nama Lengkap, NISN, Jurusan, Tanggal Masuk, Tanggal Lulus. Format tanggal YYYY-MM-DD, NISN sebagai teks 10 digit. Maksimal 4 MB.' }];
    if (section === 'events' && role === 'Hubin')
        return [create('Buat event', '/event', event(), true)];
    if (section === 'announcements' && role === 'Admin')
        return [create('Buat pengumuman', '/announcement', announcement(), true)];
    if (section === 'categories' && role === 'Admin')
        return [create('Tambah kategori', '/loker/category', category)];
    return [];
}
export function rowActions(section: string, role: Role, row: DataRecord, filters: Record<string, string>, currentId: string): Action[] {
    const key = id(row);
    if (!key)
        return [];
    if ((section === 'users' || section === 'companies') && role === 'Admin') {
        const result: Action[] = [];
        const inactive = filters.status === 'deleted';
        if (!inactive && section === 'companies' && row.company && typeof row.company === 'object') {
            const detail = row.company as DataRecord;
            if (id(detail))
                result.push(edit('Edit perusahaan', `/user/company/${id(detail)}`, company(true), detail, true));
        }
        if (row.id !== currentId) {
            if (inactive)
                result.push({ label: 'Aktifkan', title: 'Aktifkan akun', method: 'PUT', path: `/user/${key}/activate`, confirm: 'Aktifkan kembali akun ini?' });
            else
                result.push(remove(`/user/${key}`, 'Nonaktifkan akun'));
        }
        return result;
    }
    if (section === 'alumni' && (role === 'Admin' || role === 'Hubin'))
        return [edit('Edit alumni', `/alumni-master/${key}`, alumni, row), remove(`/alumni-master/${key}`)];
    if (section === 'events' && role === 'Hubin')
        return [edit('Edit event', `/event/${key}`, event(true), row, true), remove(`/event/${key}`)];
    if (section === 'announcements' && role === 'Admin')
        return [edit('Edit pengumuman', `/announcement/${key}`, announcement(true), row, true), remove(`/announcement/${key}`)];
    if (section === 'categories' && role === 'Admin')
        return [edit('Edit kategori', `/loker/category/${key}`, category, row), remove(`/loker/category/${key}`)];
    return [];
}
export function relatedList(section: string, role: Role, row: DataRecord): RelatedList | undefined {
    const key = id(row);
    if (!key)
        return;
    if ((section === 'users' || section === 'companies') && role === 'Admin')
        return { title: 'Log aktivitas', path: `/user/activities/${key}`, columns: [{ key: 'activity_name', label: 'Aktivitas' }, { key: 'createdAt', label: 'Waktu' }], kind: 'activity' };
    if (section === 'events' && role === 'Hubin')
        return { title: 'Peserta event', path: `/event/${key}/participant`, columns: [{ key: 'first_name', label: 'Nama depan' }, { key: 'last_name', label: 'Nama belakang' }, { key: 'alumni.major', label: 'Jurusan' }, { key: 'event_participants.presence', label: 'Kehadiran' }], kind: 'participants', eventId: key };
}
