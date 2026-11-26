/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Search,
  BookOpen,
  Music,
  Mic,
  Coins,
  Tv,
  Users,
  MessageSquareShare,
  FileText,
  CheckCircle2,
  Filter,
} from 'lucide-react';
import { WorshipService, SermonDocument, ServiceRosterAssignment } from '../types';

interface ScheduleRosterViewProps {
  services: WorshipService[];
  sermons: SermonDocument[];
  onOpenDocument: (doc: SermonDocument) => void;
}

export const ScheduleRosterView: React.FC<ScheduleRosterViewProps> = ({
  services,
  sermons,
  onOpenDocument,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [activeServiceId, setActiveServiceId] = useState<string>(services[0]?.id || '');

  // Filter services
  const filteredServices = services.filter((s) => {
    const matchesType =
      selectedType === 'all' || s.service_type === selectedType;

    if (!searchQuery) return matchesType;

    const q = searchQuery.toLowerCase();
    const matchesService =
      s.title.toLowerCase().includes(q) ||
      s.theme.toLowerCase().includes(q) ||
      s.preacher.toLowerCase().includes(q) ||
      s.location.toLowerCase().includes(q);

    const matchesRosterMember = s.roster.some((r) =>
      r.member_name.toLowerCase().includes(q) ||
      r.role_name.toLowerCase().includes(q)
    );

    return matchesType && (matchesService || matchesRosterMember);
  });

  const currentService =
    services.find((s) => s.id === activeServiceId) || filteredServices[0] || services[0];

  const getRoleIcon = (roleName: string) => {
    if (roleName.includes('Khotbah') || roleName.includes('Firman')) return <BookOpen className="w-4 h-4 text-amber-500" />;
    if (roleName.includes('Liturgos')) return <Users className="w-4 h-4 text-blue-500" />;
    if (roleName.includes('Musik') || roleName.includes('Keyboard')) return <Music className="w-4 h-4 text-emerald-500" />;
    if (roleName.includes('Singer') || roleName.includes('Lagu')) return <Mic className="w-4 h-4 text-rose-500" />;
    if (roleName.includes('Kolektan')) return <Coins className="w-4 h-4 text-amber-600" />;
    if (roleName.includes('Multimedia') || roleName.includes('Sound')) return <Tv className="w-4 h-4 text-indigo-500" />;
    return <Users className="w-4 h-4 text-slate-500" />;
  };

  const handleSendReminderWhatsapp = (assignment: ServiceRosterAssignment, service: WorshipService) => {
    const text = `*PENGINGAT TUGAS PELAYANAN IBADAH PEMUDA GENARI*\n\nSyalom Saudara/i *${assignment.member_name}*,\n\nMengingatkan kembali jadwal tugas pelayanan pada:\n📅 *${service.title}*\n📆 Hari/Tgl: ${service.date}\n⏰ Jam: ${service.time}\n📍 Lokasi: ${service.location}\n📖 Tema: "${service.theme}"\n\n📌 *Tugas Anda*: *${assignment.role_name}*\n${assignment.notes ? `_Catatan: ${assignment.notes}_\n` : ''}\nMohon hadir tepat waktu 45 menit sebelum ibadah untuk doa bersama di konsistori.\n\nTerima kasih atas kesetiaan melayani. Tuhan Yesus Memberkati!`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400 tracking-wider uppercase mb-1">
              <span>Jadwal Liturgi & Rotasi Pelayan</span>
            </div>
            <h2 className="font-church-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Jadwal Ibadah & Roster Pelayanan Pemuda
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Pantau jadwal kebaktian jemaat pemuda GMIT Nasaret Riumata dan periksa tanggal penugasan pelayanan Anda.
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama Anda (misal: Abiezer)..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
          </div>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-2 mt-5">
          <span className="text-xs text-slate-500 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Kategori:
          </span>
          {[
            { id: 'all', label: 'Semua Ibadah' },
            { id: 'Ibadah Pemuda Minggu', label: 'Ibadah Minggu' },
            { id: 'Ibadah Rayon / Rumah Tangga', label: 'Ibadah Rayon' },
            { id: 'Ibadah Padang', label: 'Ibadah Padang' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedType(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedType === tab.id
                  ? 'bg-[#0B192C] dark:bg-amber-500 text-white dark:text-slate-950 font-semibold shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Left Service Selector, Right Detailed Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: List of Services */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Pilih Ibadah ({filteredServices.length})
          </h3>

          {filteredServices.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-sm text-slate-500">
              Tidak ditemukan jadwal sesuai pencarian &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            filteredServices.map((service) => {
              const isSelected = currentService?.id === service.id;
              return (
                <div
                  key={service.id}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/60 shadow-sm ring-1 ring-amber-500/30'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span className="font-semibold text-amber-700 dark:text-amber-400">
                      {service.service_type}
                    </span>
                    <span>{service.date}</span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {service.title}
                  </h4>

                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 italic line-clamp-1">
                    &ldquo;{service.theme}&rdquo;
                  </p>

                  <div className="mt-3 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>{service.time}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-blue-500" />
                      <span>{service.roster.length} Petugas</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Detailed Roster View */}
        <div className="lg:col-span-7">
          {currentService ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm">
              {/* Header Info */}
              <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded bg-amber-500/15 text-amber-700 dark:text-amber-400">
                    {currentService.service_type}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{currentService.date} · {currentService.time}</span>
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-3 leading-snug">
                  {currentService.title}
                </h3>

                <div className="mt-2 text-sm text-amber-700 dark:text-amber-300 font-medium">
                  Tema: &ldquo;{currentService.theme}&rdquo;
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  Nas Pembimbing: {currentService.scripture_verse}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-rose-500" />
                    <span>{currentService.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-amber-500" />
                    <span>Khotbah: <strong>{currentService.preacher}</strong></span>
                  </div>
                </div>

                {currentService.notes && (
                  <div className="mt-3 text-xs bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg text-slate-600 dark:text-slate-300">
                    📌 <strong>Catatan:</strong> {currentService.notes}
                  </div>
                )}
              </div>

              {/* Roster Assignment List */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-500" />
                    Daftar Petugas Liturgi ({currentService.roster.length})
                  </h4>
                  <span className="text-xs text-slate-500">
                    Wajib hadir 45 menit sebelum ibadah
                  </span>
                </div>

                <div className="space-y-2.5">
                  {currentService.roster.map((assignment) => (
                    <div
                      key={assignment.id}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 flex items-center justify-between gap-4 hover:border-amber-500/40 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0">
                          {getRoleIcon(assignment.role_name)}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 block truncate">
                            {assignment.role_name}
                          </span>
                          <span className="text-sm font-bold text-slate-900 dark:text-slate-100 block truncate">
                            {assignment.member_name}
                          </span>
                          {assignment.notes && (
                            <span className="text-xs text-slate-500 block truncate">
                              {assignment.notes}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* WhatsApp Reminder Button */}
                      <button
                        onClick={() => handleSendReminderWhatsapp(assignment, currentService)}
                        className="p-2 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-lg transition-colors shrink-0 cursor-pointer"
                        title="Kirim Pengingat Tugas ke WhatsApp Petugas"
                      >
                        <MessageSquareShare className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Sermon / Liturgy Documents */}
              {sermons.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                    Tata Ibadah & Dokumen Terkait
                  </h4>
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {sermons[0].title}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {sermons[0].file_size} · Diunduh {sermons[0].download_count} kali
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onOpenDocument(sermons[0])}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer"
                    >
                      Buka Dokumen
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500">
              Pilih salah satu jadwal ibadah di sebelah kiri.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
