'use client';
import { useQuery } from '@tanstack/react-query';
import { Download, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { Loading, ErrorState } from '@/components/ui/state';
import { alumniService } from '@/services/alumni-service';
import { useCvDraft } from '@/hooks/use-cv-draft';
import type { AlumniProfile } from '@/types/alumni';
import { cvFilename } from '@/utils/cv';
import { CvEditor } from './cv-editor';
import { CvPreview } from './cv-preview';

function CvWorkspace({ profile }: { profile: AlumniProfile }) {
  const editor = useCvDraft(profile);
  function exportPdf() {
    const previous = document.title;
    document.title = cvFilename(editor.draft.name);
    try { window.print(); } finally { document.title = previous; }
  }
  function reset() {
    if (window.confirm('Ganti isi CV dengan data profil yang tersedia? Perubahan di editor akan hilang.')) editor.reset(profile);
  }
  return <div className="cv-builder">
    <header className="page-heading cv-screen-only">
      <div><p className="eyebrow">Ruang karier / CV Builder</p><h1>CV Builder</h1><p className="muted">Susun riwayat profesional dan siapkan CV untuk lamaran berikutnya.</p></div>
      <div className="cv-header-actions"><button className="secondary" onClick={reset}><RotateCcw size={16}/> Reset dari profil</button><button className="primary" disabled={!editor.draft.name.trim()} onClick={exportPdf}><Download size={16}/> Ekspor PDF</button></div>
    </header>
    <div className="cv-builder-grid">
      <CvEditor editor={editor}/>
      <div className="cv-preview-area">
        <div className="cv-preview-toolbar cv-screen-only"><span>Live preview</span><span className="muted">A4 · Dokumen</span></div>
        <CvPreview draft={editor.draft}/>
        <div className="cv-print-note cv-screen-only"><p>Ekspor PDF membuka dialog cetak. Pilih <strong>Simpan sebagai PDF</strong>, ukuran A4, dan matikan header/footer browser.</p><p>Perubahan editor hanya berlaku pada sesi ini. Setelah menyimpan PDF, <Link className="text-link" href="/dashboard/profile">unggah ke dokumen profil</Link> agar dapat digunakan saat melamar.</p></div>
      </div>
    </div>
  </div>;
}
export function CvBuilderPage({ userId }: { userId: string }) {
  const profile = useQuery({ queryKey: ['alumni', userId, 'profile'], queryFn: ({ signal }) => alumniService.profile(signal) });
  if (profile.isPending) return <Loading/>;
  if (profile.isError || !profile.data?.data) return <ErrorState message="Data profil tidak dapat dimuat untuk membuat CV." onRetry={() => void profile.refetch()}/>;
  return <CvWorkspace key={userId} profile={profile.data.data}/>;
}
