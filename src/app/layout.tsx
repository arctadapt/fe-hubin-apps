import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import Providers from './providers';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import "@/styles/management.css";
import "@/styles/recruitment.css";
import "@/styles/alumni.css";
import "@/styles/cv.css";
import "@/styles/experience.css";
import "@/styles/motion.css";
import "@/styles/liquid-glass.css";
export const metadata:Metadata={title:'Hubin — Ruang karier',description:'Hubungan industri, alumni, dan kesempatan kerja dalam satu ruang.'};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="id"><body><Providers>{children}</Providers></body></html>;}
