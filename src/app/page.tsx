import Link from 'next/link';
import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Network } from 'lucide-react';
import { Brand } from '@/components/ui/brand';
import { NetworkIllustration } from '@/features/landing/network-illustration';

export default function Home() {
  return (
    <main className="landing landing-intro">
      <header><Brand /><Link className="secondary" href="/login">Masuk</Link></header>
      <section className="landing-hero panel">
        <div className="landing-copy">
          <p className="eyebrow">Hubungan industri / Portal karier</p>
          <h1>
            <span className="intro-line"><span>Jembatan menuju</span></span>
            <span className="intro-line"><span>karier berikutnya.</span></span>
          </h1>
          <p className="intro-description">Hubin mempertemukan alumni, sekolah, dan mitra perusahaan untuk membangun perjalanan karier yang terhubung.</p>
          <div className="landing-actions">
            <Link className="primary" href="/login">Masuk ke Hubin <ArrowUpRight size={18} /></Link>
            <Link className="secondary" href="/register">Daftar alumni</Link>
          </div>
        </div>
        <div className="network-art" aria-hidden="true">
          <NetworkIllustration />
          <span>Alumni · Industri · Sekolah</span>
        </div>
      </section>
      <section className="landing-features">
        <article><GraduationCap /><h2>Profil alumni</h2><p>Kelola informasi profesional dan dokumen karier.</p></article>
        <article><BriefcaseBusiness /><h2>Kesempatan kerja</h2><p>Temukan lowongan dan pantau status lamaran.</p></article>
        <article><Network /><h2>Hubungan industri</h2><p>Kelola jaringan perusahaan, alumni, dan event.</p></article>
      </section>
    </main>
  );
}
