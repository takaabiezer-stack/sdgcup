/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Image as ImageIcon,
  Calendar,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Download,
} from 'lucide-react';
import { GalleryPhoto } from '../types';

interface GalleryViewProps {
  photos: GalleryPhoto[];
}

export const GalleryView: React.FC<GalleryViewProps> = ({ photos }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const categories = [
    { id: 'all', label: 'Semua Dokumentasi' },
    { id: 'Ibadah & Pujian', label: 'Ibadah & Pujian' },
    { id: 'Retreat & Camp', label: 'Camp & Retreat' },
    { id: 'Bakti Sosial', label: 'Bakti Sosial' },
    { id: 'Latihan & Kreativitas', label: 'Latihan & Musik' },
  ];

  const filtered = photos.filter(
    (p) => selectedCategory === 'all' || p.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 mb-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400 tracking-wider uppercase mb-1">
          <span>Album Dokumentasi & Momen Persekutuan</span>
        </div>
        <h2 className="font-church-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Galeri Foto Pemuda GENARI
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Rekaman jejak langkah persekutuan, pelayanan kasih, ibadah padang, dan kebersamaan pemuda GMIT Nasaret Riumata.
        </p>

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

      {/* Grid of Photos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        {filtered.map((photo) => (
          <div
            key={photo.id}
            onClick={() => setActivePhoto(photo)}
            className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
          >
            <div className="relative aspect-video overflow-hidden bg-slate-950">
              <img
                src={photo.image_url}
                alt={photo.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-xs text-white font-medium flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                  Perbesar Gambar
                </span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    {photo.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{photo.event_date}</span>
                  </div>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                  {photo.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {photo.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center gap-1">
                  <Camera className="w-3 h-3 text-slate-400" />
                  <span>Foto: {photo.photographer}</span>
                </div>
                <span className="text-amber-600 dark:text-amber-400 font-medium">GMIT Nasaret Riumata</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[70vh] bg-black flex items-center justify-center">
              <img
                src={activePhoto.image_url}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain mx-auto"
              />
            </div>

            <div className="p-6 bg-slate-900">
              <div className="flex items-center justify-between text-xs text-amber-400 mb-2">
                <span>{activePhoto.category}</span>
                <span>{activePhoto.event_date}</span>
              </div>
              <h3 className="text-xl font-bold">{activePhoto.title}</h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {activePhoto.description}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Dokumentasi oleh: <strong>{activePhoto.photographer}</strong></span>
                <span className="text-amber-400 font-semibold">Pemuda GENARI</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
