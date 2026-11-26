/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  X,
  Download,
  Printer,
  BookOpen,
  Calendar,
  User,
  Share2,
  FileText,
} from 'lucide-react';
import { SermonDocument } from '../types';

interface DocumentViewerModalProps {
  document: SermonDocument;
  onClose: () => void;
  onDownload: (doc: SermonDocument) => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({
  document,
  onClose,
  onDownload,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    const text = `*${document.title}*\nKategori: ${document.category}\nPelayan: ${document.preacher}\nNas: ${document.scripture}\n\n${document.summary}\n\nDiunduh dari Portal Pemuda GENARI GMIT Nasaret Riumata`;
    if (navigator.share) {
      navigator.share({
        title: document.title,
        text,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      alert('Tautan warta/dokumen berhasil disalin ke clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div
        className="relative max-w-3xl w-full bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="p-5 sm:p-6 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 block truncate">
                {document.category} · {document.date}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                {document.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 transition-colors shrink-0"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action bar */}
        <div className="px-6 py-3 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-3 text-slate-500">
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" /> {document.preacher}
            </span>
            {document.scripture && (
              <span className="hidden sm:inline">· 📖 {document.scripture}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Bagikan</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak</span>
            </button>

            <button
              onClick={() => onDownload(document)}
              className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh Dokumen</span>
            </button>
          </div>
        </div>

        {/* Document Content Reader */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 font-sans text-slate-800 dark:text-slate-200">
          {/* Institutional Header Block */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-6 text-center">
            <div className="font-church-serif text-xs uppercase tracking-widest text-slate-500 mb-1">
              Gereja Masehi Injili di Timor (GMIT) · Klasis Jemaat Nasaret Riumata
            </div>
            <h1 className="font-church-serif text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {document.title}
            </h1>
            <div className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-1">
              Nas: {document.scripture || 'Alkitab'} · Pelayan: {document.preacher}
            </div>
          </div>

          {/* Document Body */}
          <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-line leading-relaxed text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-sans">
            {document.content || document.summary}
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>Format: {document.file_name} ({document.file_size})</span>
          <span className="font-mono tabular-nums">{document.download_count} total unduhan</span>
        </div>
      </div>
    </div>
  );
};
