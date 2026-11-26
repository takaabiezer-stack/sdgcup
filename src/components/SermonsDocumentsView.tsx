/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  BookOpen,
  Download,
  Search,
  Eye,
  FileText,
  Calendar,
  User,
  Share2,
  CheckCircle,
} from 'lucide-react';
import { SermonDocument } from '../types';

interface SermonsDocumentsViewProps {
  sermons: SermonDocument[];
  onOpenDocument: (doc: SermonDocument) => void;
  onDownloadDocument: (doc: SermonDocument) => void;
}

export const SermonsDocumentsView: React.FC<SermonsDocumentsViewProps> = ({
  sermons,
  onOpenDocument,
  onDownloadDocument,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'Semua Dokumen' },
    { id: 'Tata Ibadah GMIT', label: 'Tata Ibadah' },
    { id: 'Bahan Khotbah', label: 'Bahan Khotbah' },
    { id: 'Renungan Pemuda', label: 'Renungan Pemuda' },
    { id: 'Warta & Dokumen', label: 'Warta & Dokumen' },
  ];

  const filtered = sermons.filter((doc) => {
    const matchesCategory =
      selectedCategory === 'all' || doc.category === selectedCategory;

    if (!searchQuery) return matchesCategory;

    const q = searchQuery.toLowerCase();
    const matchesQuery =
      doc.title.toLowerCase().includes(q) ||
      doc.preacher.toLowerCase().includes(q) ||
      doc.scripture.toLowerCase().includes(q) ||
      doc.summary.toLowerCase().includes(q);

    return matchesCategory && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400 tracking-wider uppercase mb-1">
              <span>Repositori Rohani & Tata Gereja</span>
            </div>
            <h2 className="font-church-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Bahan Khotbah & Dokumen Ibadah
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Akses naskah khotbah mingguan, tata ibadah kontekstual GMIT, renungan pemuda, serta panduan pelayanan jemaat.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari tema, pengkhotbah, atau nas..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 mt-5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#0B192C] dark:bg-amber-500 text-white dark:text-slate-950 font-semibold shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Documents */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm">
          Tidak ditemukan dokumen untuk kategori atau pencarian yang dipilih.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((doc) => (
            <div
              key={doc.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded bg-amber-500/10">
                    {doc.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{doc.date}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-snug">
                  {doc.title}
                </h3>

                {doc.scripture && (
                  <div className="mt-1.5 text-xs text-amber-600 dark:text-amber-400 font-medium">
                    📖 Nas Alkitab: {doc.scripture}
                  </div>
                )}

                <div className="mt-1 text-xs text-slate-500 flex items-center gap-1">
                  <User className="w-3 h-3 text-slate-400" />
                  <span>Pelayan: <strong>{doc.preacher}</strong></span>
                </div>

                <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {doc.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                <div className="text-[11px] text-slate-400">
                  <span>{doc.file_size}</span>
                  <span className="mx-1.5">·</span>
                  <span className="font-mono tabular-nums">{doc.download_count} unduhan</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenDocument(doc)}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Pratinjau</span>
                  </button>

                  <button
                    onClick={() => onDownloadDocument(doc)}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
