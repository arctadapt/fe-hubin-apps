import type { DataRecord } from './api';
export type Method = 'POST' | 'PUT' | 'DELETE';
export type Field = {
    key: string;
    label: string;
    kind?: 'text' | 'email' | 'password' | 'tel' | 'date' | 'textarea' | 'file' | 'select' | 'number';
    options?: { value: string; label: string }[];
    min?: number;
    max?: number;
    pattern?: string;
    accept?: string;
    hint?: string;
    optional?: boolean;
};
export type Action = {
    label: string;
    title: string;
    method: Method;
    path: string;
    fields?: Field[];
    initial?: DataRecord;
    multipart?: boolean;
    confirm?: string;
    hint?: string;
    blocked?: string;
    buildPayload?: (values: Record<string, string | File>) => Record<string, unknown>;
    validate?: (values: Record<string, string | File>) => Record<string, string>;
};
export type Filter = {
    key: string;
    label: string;
    options: {
        value: string;
        label: string;
    }[];
};
export type RelatedList = {
    title: string;
    path: string;
    columns: {
        key: string;
        label: string;
    }[];
    kind: 'activity' | 'participants';
    eventId?: string;
};
