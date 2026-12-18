'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BriefcaseBusiness, Building2, GraduationCap, Check, ArrowRight } from 'lucide-react';

const audiences = [
  {
    id: 'alumni', label: 'Alumni', icon: GraduationCap,
    title: 'Mulai perjalanan kariermu.',
    description: 'Bangun identitas profesional sejak lulus dan temukan peluang yang sesuai dengan tujuanmu.',
    points: ['Lengkapi profil dan buat CV', 'Cari dan simpan lowongan', 'Pantau status lamaran'],
    href: '/register', cta: 'Daftar alumni',
  },
  {
    id: 'school', label: 'Sekolah & Hubin', icon: Building2,
    title: 'Jaga koneksi setelah kelulusan.',
    description: 'Kelola data alumni, relasi industri dan kegiatan dari satu ruang kerja yang terorganisir.',
    points: ['Kelola data alumni', 'Publikasikan event dan pengumuman', 'Pantau aktivitas penyaluran karier'],
    href: '/login', cta: 'Masuk ke Hubin',
  },
  {
    id: 'company', label: 'Mitra perusahaan', icon: BriefcaseBusiness,
    title: 'Temukan calon talenta.',
    description: 'Kelola proses rekrutmen dan terhubung dengan alumni yang siap memasuki dunia kerja.',
    points: ['Kelola profil perusahaan', 'Publikasikan lowongan kerja', 'Tinjau dan kelola lamaran'],
    href: '/login', cta: 'Masuk sebagai mitra',
  },
] as const;

export function LandingAudiences() {
  const [selected, setSelected] = useState(0);
  const active = audiences[selected];
  const ActiveIcon = active.icon;
  return (
    <section className="hub-section hub-audiences" id="pengguna" aria-labelledby="audiences-title">
      <div className="hub-section-heading" data-reveal>
        <h2 id="audiences-title">Satu ruang.<br /> Tiga peran.</h2>
        <p>Hubin mempertemukan semua pihak yang berperan dalam perjalanan karier.</p>
      </div>
      <div className="hub-audience-layout" data-reveal>
        <div className="hub-audience-list" role="group" aria-label="Pilih peran">
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            return <button key={audience.id} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              <Icon size={24} strokeWidth={1.6} /><span>{audience.label}</span><ArrowRight size={20} className="hub-audience-arrow" aria-hidden="true" />
            </button>;
          })}
        </div>
        <div className="hub-audience-detail" aria-live="polite">
          <div className="hub-audience-content" key={active.id}>
            <span className="hub-feature-icon"><ActiveIcon size={26} strokeWidth={1.5} /></span>
            <h3>{active.title}</h3>
            <p>{active.description}</p>
            <ul>{active.points.map(point => <li key={point}><Check size={17} aria-hidden="true"/>{point}</li>)}</ul>
            <Link className="hub-button hub-button-primary" href={active.href}>{active.cta}<ArrowUpRight size={18}/></Link>
          </div>
          <div className="hub-audience-decoration" aria-hidden="true"><ActiveIcon strokeWidth={.65} /></div>
        </div>
      </div>
    </section>
  );
}
