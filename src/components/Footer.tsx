/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Church, MapPin, Phone, Heart } from 'lucide-react';

interface FooterProps {
  onNavigateTab: (tab: string) => void;
  onOpenLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateTab, onOpenLogin }) => {
  return (
    <footer className="bg-[#070F1E] text-slate-400 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand & Church Identity */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-bold">
                <Church className="w-5 h-5" />
              </div>
              <div>
                <span className="font-church-serif text-base font-bold text-amber-400 tracking-wider block">
                  PEMUDA GENARI
                </span>
                <span className="text-[11px] text-slate-300">
                  GMIT Nasaret Riumata
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Persekutuan Kaum Muda Gereja Masehi Injili di Timor (GMIT) Jemaat Nasaret Riumata.
              Menjadi wadah pertumbuhan iman, pembinaan karakter, pelayanan liturgi, dan kepedulian sosial di tengah masyarakat.
            </p>

            <div className="mt-4 flex items-center gap-2 text-slate-300 text-xs">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Gereja GMIT Nasaret Riumata, Nusa Tenggara Timur</span>
            </div>
          </div>

          {/* Quick Access */}
          <div>
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-3">
              Akses Pelayanan
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigateTab('jadwal')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Jadwal Ibadah & Petugas Liturgi
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('khotbah')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Bahan Khotbah & Tata Ibadah
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('kalender')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Kalender Kegiatan Real-Time
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('galeri')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Galeri Foto Dokumentasi
                </button>
              </li>
            </ul>
          </div>

          {/* Member & Admin */}
          <div>
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px] mb-3">
              Keanggotaan & Administrasi
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigateTab('direktori')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Direktori Pemuda Rayon 1-4
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenLogin}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Masuk Akun Anggota
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateTab('admin')}
                  className="hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Panel BPH & Laporan Kas
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} PEMUDA GENARI GMIT Nasaret Riumata. Hak Cipta Dilindungi.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Melayani dengan Kasih dan Kesetiaan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
