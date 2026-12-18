'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Building2, GraduationCap, Network } from 'lucide-react';
import { Brand } from '@/components/ui/brand';
import { LandingFeatures } from './landing-features';
import { LandingAudiences } from './landing-audiences';
import { useLandingMotion } from './landing-motion';

export default function LandingPage() {
  const root = useRef<HTMLElement>(null);
  useLandingMotion(root);

  return (
    <main className="hub-landing" id="hub-top" ref={root}>
      <a href="#hub-main" className="hub-skip">Lewati ke konten</a>
      <header className="hub-header" data-intro="nav">
        <Link href="/" aria-label="Hubin — beranda"><Brand /></Link>
        <nav aria-label="Navigasi utama">
          <a href="#fitur">Fitur</a>
          <a href="#pengguna">Untuk siapa</a>
        </nav>
        <Link className="hub-button hub-button-nav" href="/login">Masuk <ArrowUpRight size={17} /></Link>
      </header>

      <section className="hub-hero" id="hub-main" aria-labelledby="hero-title">
        <div className="hub-hero-copy">
          <h1 id="hero-title">
            <span className="hub-headline-mask"><span data-intro="headline">Jembatan menuju</span></span>
            <span className="hub-headline-mask hub-accent"><span data-intro="headline">karier berikutnya.</span></span>
          </h1>
          <p data-intro="copy">Hubungkan alumni, sekolah, dan mitra industri. Temukan kesempatan kerja dan bangun masa depan dalam satu ruang.</p>
          <div className="hub-actions" data-intro="copy">
            <Link className="hub-button hub-button-primary" href="/register">Daftar alumni <ArrowUpRight size={20} /></Link>
            <a className="hub-button hub-button-secondary" href="#fitur">Jelajahi fitur <ArrowDown size={18} /></a>
          </div>
        </div>

        <div className="hub-hero-visual" data-intro="visual">
          <div className="hub-hero-image"><Image src="/images/hubin-career.webp" alt="Alumni berdiskusi dengan mentor karier di ruang kerja bersama" fill sizes="(max-width: 740px) 100vw, 1200px" priority data-parallax /></div>
          <div className="hub-hero-shade" />
          <div className="hub-visual-caption">
            <span><GraduationCap size={19} strokeWidth={1.6} /> Alumni</span>
            <i/><span><Network size={19} strokeWidth={1.6} /> Sekolah</span>
            <i/><span><Building2 size={18} strokeWidth={1.6} /> Industri</span>
          </div>
        </div>
      </section>

      <LandingFeatures />
      <LandingAudiences />

      <section className="hub-final" aria-labelledby="final-title">
        <h2 id="final-title" data-word-group>{['Masa','depan','dimulai','dari','sebuah','koneksi.'].map((word, index) => <span key={word} className={index > 3 ? 'hub-accent' : undefined} data-word>{word}{index < 5 ? ' ' : ''}</span>)}</h2>
        <div className="hub-actions">
          <Link className="hub-button hub-button-primary" href="/register">Mulai sebagai alumni <ArrowUpRight size={19}/></Link>
          <Link className="hub-button hub-button-secondary" href="/login">Masuk ke Hubin</Link>
        </div>
      </section>

      <footer className="hub-footer">
        <Link href="/" aria-label="Hubin — beranda"><Brand /></Link>
        <p>Portal hubungan industri dan karier.</p>
        <a href="#hub-top" className="hub-back-top">Kembali ke atas <ArrowUpRight size={16}/></a>
      </footer>
    </main>
  );
}
