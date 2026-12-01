import {z} from 'zod';
export const loginSchema=z.object({email:z.string().email('Masukkan email yang valid'),password:z.string().min(6,'Minimal 6 karakter')});
export type LoginInput=z.infer<typeof loginSchema>;
