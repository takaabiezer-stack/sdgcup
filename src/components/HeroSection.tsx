/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Calendar,
  Download,
  Users,
  Clock,
  MapPin,
  ChevronRight,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { WorshipService, SermonDocument } from '../types';

interface HeroSectionProps {
  nextService: WorshipService | undefined;
  latestLiturgy: SermonDocument | undefined;
  onNavigateTab: (tab: string) => void;
  onDownloadLiturgy: (doc: SermonDocument) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  nextService,
  latestLiturgy,
  onNavigateTab,
  onDownloadLiturgy,
}) => {
  return (
    <div className="relative bg-[#0B192C] text-white overflow-hidden">
      {/* Background Photography with Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_pemuda_genari_worship_1794290186699.jpg"
          alt="Persekutuan Pemuda GENARI GMIT Nasaret Riumata"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/80 to-[#0B192C]/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        {/* Top Tagline */}
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 tracking-wider uppercase mb-4">
          <span className="w-6 h-px bg-amber-400" />
          <span>Gereja Masehi Injili di Timor · Jemaat Nasaret Riumata</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Heading and Context */}
          <div className="lg:col-span-7">
            <h1 className="font-church-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
              Bangkit dan Melayani dengan Kasih dan Kesetiaan
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Portal persekutuan Pemuda <strong className="text-amber-400 font-semibold">GENARI</strong> GMIT Nasaret Riumata. 
              Membangun persekutuan yang berakar dalam firman Tuhan, teratur dalam penugasan pelayanan liturgi, dan transparan dalam tata kelola organisasi.
            </p>

            {/* Scripture Verse Quote */}
            <div className="mt-6 p-4 rounded-xl bg-slate-900/60 border border-amber-500/30 backdrop-blur-xs max-w-xl">
              <p className="text-xs sm:text-sm italic text-amber-200/90 leading-relaxed">
                &ldquo;Jangan seorang pun menganggap engkau rendah karena engkau muda. Jadilah teladan bagi orang-orang percaya, dalam perkataanmu, dalam tingkah lakumu, dalam kasihmu, dalam kesetiaanmu dan dalam kesucianmu.&rdquo;
              </p>
              <span className="block text-[11px] font-semibold text-amber-400 mt-1.5 uppercase tracking-wide">
                — 1 Timotius 4:12
              </span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigateTab('jadwal')}
                className="px-5 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg hover:shadow-amber-500/20 transition-all cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Lihat Jadwal & Petugas Ibadah</span>
              </button>

              {latestLiturgy && (
                <button
                  onClick={() => onDownloadLiturgy(latestLiturgy)}
                  className="px-5 py-3 rounded-lg bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700 text-slate-100 font-medium text-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>Unduh Tata Ibadah Minggu Ini</span>
                </button>
              )}

              <button
                onClick={() => onNavigateTab('kalender')}
                className="px-4 py-3 rounded-lg hover:bg-slate-800/60 text-slate-300 hover:text-white font-medium text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Kalender Acara</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Next Service Marquee Card */}
          <div className="lg:col-span-5">
            {nextService ? (
              <div className="bg-slate-900/80 rounded-2xl border border-amber-500/30 p-6 sm:p-7 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
                    <Calendar className="w-4 h-4" />
                    <span>Ibadah Terdekat</span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">
                    {nextService.service_type}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {nextService.title}
                  </h3>
                  <div className="mt-2 text-xs text-amber-300 font-medium italic">
                    Tema: &ldquo;{nextService.theme}&rdquo;
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Nas: {nextService.scripture_verse}
                  </div>
                </div>

                {/* Details List */}
                <div className="mt-5 space-y-2.5 text-xs">
                  <div className="flex items-center gap-3 text-slate-300">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{nextService.date} · <strong>{nextService.time}</strong></span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{nextService.location}</span>
                  </div>

                  <div className="flex items-center gap-3 text-slate-300">
                    <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Pelayan Firman: <strong>{nextService.preacher}</strong></span>
                  </div>
                </div>

                {/* Highlights of service roster */}
                <div className="mt-5 pt-4 border-t border-slate-800">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Petugas Liturgi Utama:
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-slate-800/60 p-2 rounded-lg">
                      <span className="text-[10px] text-slate-400 block">Liturgos</span>
                      <span className="font-semibold text-slate-200 truncate block">
                        {nextService.liturgy_leader || 'Debora Kase'}
                      </span>
                    </div>
                    <div className="bg-slate-800/60 p-2 rounded-lg">
                      <span className="text-[10px] text-slate-400 block">Musik & Pujian</span>
                      <span className="font-semibold text-slate-200 truncate block">
                        Tim Akustik GENARI
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onNavigateTab('jadwal')}
                  className="w-full mt-5 py-2.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-semibold text-center transition-colors cursor-pointer"
                >
                  Lihat Seluruh Roster Petugas Minggu Ini &rarr;
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {/* Operational 4-Item Indicator Row */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-bold text-amber-400 font-mono tabular-nums">
              120+
            </div>
            <div className="text-xs text-slate-400 mt-1">Pemuda Terdata</div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-bold text-slate-100 font-mono tabular-nums">
              4 Rayon
            </div>
            <div className="text-xs text-slate-400 mt-1">GMIT Nasaret Riumata</div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-bold text-amber-400 font-mono tabular-nums">
              100%
            </div>
            <div className="text-xs text-slate-400 mt-1">Jadwal Liturgi Digital</div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-bold text-slate-100 font-mono tabular-nums">
              Transparan
            </div>
            <div className="text-xs text-slate-400 mt-1">Laporan Kas Pemuda</div>
          </div>
        </div>

      </div>
    </div>
  );
};
