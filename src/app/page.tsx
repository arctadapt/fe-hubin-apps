import type { Metadata } from 'next';
import LandingPage from '@/features/landing/landing-page';
import '@fontsource-variable/outfit';
import '@/styles/landing.css';

export const metadata: Metadata = {
  title: 'Hubin — Jembatan menuju karier berikutnya',
  description: 'Hubungkan alumni, sekolah, dan mitra perusahaan. Bangun profil profesional, temukan lowongan, serta kelola hubungan industri dalam satu ruang.',
};

export default function Home() {
  return <LandingPage />;
}
