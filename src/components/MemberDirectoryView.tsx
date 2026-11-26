/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Users,
  Search,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Sparkles,
  Shield,
  Lock,
  ExternalLink,
  Filter,
} from 'lucide-react';
import { Member, UserRole, WorshipService } from '../types';

interface MemberDirectoryViewProps {
  members: Member[];
  currentUser: Member | null;
  onOpenLogin: () => void;
  onSelectMember: (member: Member) => void;
  services: WorshipService[];
}

export const MemberDirectoryView: React.FC<MemberDirectoryViewProps> = ({
  members,
  currentUser,
  onOpenLogin,
  onSelectMember,
  services,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRayon, setSelectedRayon] = useState<string>('all');
  const [selectedTalent, setSelectedTalent] = useState<string>('all');

  const rayons = [
    { id: 'all', label: 'Semua Rayon' },
    { id: 'Rayon 1', label: 'Rayon 1 (Bethel)' },
    { id: 'Rayon 2', label: 'Rayon 2 (Nasaret Pusat)' },
    { id: 'Rayon 3', label: 'Rayon 3 (Sion)' },
    { id: 'Rayon 4', label: 'Rayon 4 (Maranatha)' },
  ];

  const filteredMembers = members.filter((m) => {
    const matchesRayon =
      selectedRayon === 'all' || m.rayon.includes(selectedRayon);

    const matchesTalent =
      selectedTalent === 'all' ||
      m.talents.some((t) => t.toLowerCase().includes(selectedTalent.toLowerCase()));

    if (!searchQuery) return matchesRayon && matchesTalent;

    const q = searchQuery.toLowerCase();
    const matchesQuery =
      m.name.toLowerCase().includes(q) ||
      m.member_code.toLowerCase().includes(q) ||
      m.rayon.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      m.talents.some((t) => t.toLowerCase().includes(q));

    return matchesRayon && matchesTalent && matchesQuery;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400 tracking-wider uppercase mb-1">
              <span>Keanggotaan & Data Jemaat Pemuda</span>
            </div>
            <h2 className="font-church-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Direktori Anggota Pemuda GENARI
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Data anggota terdaftar gereja GMIT Nasaret Riumata, mencakup rayon domisili, talenta pelayanan, dan profil interaktif.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, kode (GNR-001), atau talenta..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center gap-2 mt-5">
          <span className="text-xs text-slate-500 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Rayon:
          </span>
          {rayons.map((r) => (
            <button
              key={r.id}
              onClick={() => setSelectedRayon(r.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedRayon === r.id
                  ? 'bg-[#0B192C] dark:bg-amber-500 text-white dark:text-slate-950 font-semibold shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Privacy Notice Banner if not logged in */}
      {!currentUser && (
        <div className="mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <div className="text-xs text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white font-semibold">Privasi Terjaga:</strong> Masuk sebagai anggota untuk mengakses nomor telepon, alamat lengkap, dan fitur interaktif anggota gereja.
            </div>
          </div>
          <button
            onClick={onOpenLogin}
            className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer"
          >
            Masuk Anggota
          </button>
        </div>
      )}

      {/* Members Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMembers.map((member) => {
          const isBphOrAdmin = member.role === 'admin' || member.role === 'pengurus';
          return (
            <div
              key={member.id}
              onClick={() => onSelectMember(member)}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between hover:border-amber-500/50 hover:shadow-md transition-all cursor-pointer group"
            >
              <div>
                {/* Header: Code & Role */}
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-mono font-bold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded text-[11px]">
                    {member.member_code}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded uppercase tracking-wider ${
                      isBphOrAdmin
                        ? 'bg-blue-600 text-white'
                        : member.role === 'pelayan'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {member.role === 'admin' ? 'BPH / Ketua' : member.role}
                  </span>
                </div>

                {/* Avatar & Name */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B192C] to-[#1E3A8A] text-amber-400 flex items-center justify-center font-bold text-lg shadow-xs shrink-0">
                    {member.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors truncate">
                      {member.name}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {member.rayon}
                    </div>
                  </div>
                </div>

                {/* Talents */}
                <div className="mt-4">
                  <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Bakat & Minat Pelayanan:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {member.talents.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium truncate max-w-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bio Snippet */}
                {member.bio && (
                  <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 italic leading-relaxed">
                    &ldquo;{member.bio}&rdquo;
                  </p>
                )}
              </div>

              {/* Card Footer */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                <span>Tergabung sejak {member.joined_year}</span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold group-hover:translate-x-0.5 transition-transform">
                  Profil &rarr;
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
