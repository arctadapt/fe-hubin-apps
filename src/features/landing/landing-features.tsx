import { BriefcaseBusiness, Check, FileText, GraduationCap, Network, Search, UserRound, Building2, ArrowUpRight } from 'lucide-react';

export function LandingFeatures() {
  return (
    <section id="fitur" className="hub-section hub-features" aria-labelledby="features-title">
      <div className="hub-section-heading" data-reveal>
        <h2 id="features-title">Dari potensi<br /> menjadi peluang.</h2>
        <p>Kelola setiap tahap perjalanan karier, tanpa berpindah-pindah platform.</p>
      </div>
      <div className="hub-bento">
        <article className="hub-feature hub-feature-main" data-reveal>
          <div className="hub-feature-copy">
            <span className="hub-feature-icon"><GraduationCap size={24} strokeWidth={1.5} /></span>
            <h3>Profil yang siap untuk industri.</h3>
            <p>Lengkapi informasi profesional dan buat CV untuk langkah karier berikutnya.</p>
          </div>
          <div className="hub-cv-preview" aria-hidden="true">
            <div className="hub-preview-top"><FileText size={16} /> CV Builder <span>Pratinjau</span></div>
            <div className="hub-paper">
              <div className="hub-paper-head"><div className="hub-paper-avatar"><UserRound size={24} strokeWidth={1.4} /></div><div><i /><i /></div></div>
              <div className="hub-paper-content"><b>Profil profesional</b><i /><i /><b>Pendidikan</b><i /><i /><b>Keahlian</b><div className="hub-paper-skills"><i /><i /><i /></div></div>
            </div>
            <div className="hub-cv-caption"><Check size={15} /> Kelola profil dan CV dalam satu akun</div>
          </div>
        </article>
        <article className="hub-feature hub-feature-jobs" data-reveal>
          <div className="hub-feature-copy">
            <span className="hub-feature-icon"><BriefcaseBusiness size={23} strokeWidth={1.5} /></span>
            <h3>Temukan lowongan yang relevan.</h3>
            <p>Cari, simpan, dan pantau status lamaran dengan mudah.</p>
          </div>
          <div className="hub-job-preview" aria-hidden="true">
            <div><Search size={17} /><span>Cari lowongan</span></div>
            <div><span className="hub-job-company"><Building2 size={19}/></span><span><b>Lowongan kerja</b><small>Detail & lamaran</small></span><ArrowUpRight size={19}/></div>
          </div>
        </article>
        <article className="hub-feature hub-feature-network" data-reveal>
          <div className="hub-feature-copy">
            <span className="hub-feature-icon"><Network size={23} strokeWidth={1.5} /></span>
            <h3>Jaringan industri yang terhubung.</h3>
            <p>Hubungkan sekolah, alumni, dan mitra melalui rekrutmen dan kegiatan.</p>
          </div>
          <div className="hub-connection-preview" aria-hidden="true">
            <span><GraduationCap size={20} strokeWidth={1.6}/>Alumni</span><i/><span className="hub-connection-center"><Network size={24} strokeWidth={1.6}/></span><i/><span><Building2 size={20} strokeWidth={1.6}/>Mitra</span>
          </div>
        </article>
      </div>
    </section>
  );
}
