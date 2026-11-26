/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  X,
  Lock,
  User,
  KeyRound,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { Member } from '../types';

interface LoginModalProps {
  onClose: () => void;
  onLoginSuccess: (member: Member) => void;
  members: Member[];
}

export const LoginModal: React.FC<LoginModalProps> = ({
  onClose,
  onLoginSuccess,
  members,
}) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedId = identifier.trim().toLowerCase();
    const found = members.find(
      (m) =>
        m.member_code.toLowerCase() === trimmedId ||
        m.phone.replace(/[^0-9]/g, '') === trimmedId.replace(/[^0-9]/g, '') ||
        m.email.toLowerCase() === trimmedId
    );

    if (!found) {
      setError(
        'Kode Anggota atau Nomor HP belum terdaftar oleh Pengurus. Silakan hubungi Sekretaris/Admin BPH Pemuda.'
      );
      return;
    }

    // Check password (default: admin123 or pemuda123)
    if (found.password && found.password !== password) {
      setError('Password / PIN tidak sesuai. Silakan periksa kembali atau hubungi pengurus.');
      return;
    }

    onLoginSuccess(found);
    onClose();
  };

  const handleFastFill = (role: 'admin' | 'anggota') => {
    if (role === 'admin') {
      setIdentifier('GNR-001');
      setPassword('admin123');
    } else {
      setIdentifier('GNR-002');
      setPassword('pemuda123');
    }
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
          aria-label="Tutup"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center font-bold">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
              Sistem Keamanan Terpadu
            </span>
            <h3 className="text-xl font-church-serif font-bold text-slate-900 dark:text-white">
              Masuk Anggota GENARI
            </h3>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
          Gunakan <strong>Kode Anggota</strong> (contoh: <code>GNR-001</code>) atau nomor WhatsApp yang telah didaftarkan oleh Pengurus GMIT Nasaret Riumata.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Kode Anggota / No. WhatsApp
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Contoh: GNR-001 atau 081234567890"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Kata Sandi / PIN
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm shadow-md transition-colors cursor-pointer"
          >
            Masuk ke Portal
          </button>
        </form>

        {/* Fast-Fill Test Account Selector */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Akun Uji Coba Cepat:</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleFastFill('admin')}
              className="p-2 rounded-lg border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-left transition-colors cursor-pointer"
            >
              <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                👤 Admin (Abiezer)
              </div>
              <div className="text-[10px] text-slate-500 font-mono">
                GNR-001 / admin123
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleFastFill('anggota')}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-left transition-colors cursor-pointer"
            >
              <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
                👤 Anggota (Debora)
              </div>
              <div className="text-[10px] text-slate-500 font-mono">
                GNR-002 / pemuda123
              </div>
            </button>
          </div>
        </div>

        {/* Privacy badge */}
        <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-slate-400 text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Privasi data jemaat dilindungi oleh BPH Pemuda GMIT Nasaret</span>
        </div>
      </div>
    </div>
  );
};
