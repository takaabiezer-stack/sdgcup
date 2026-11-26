/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User,
  Download,
  Plus,
  ChevronLeft,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { CalendarEvent, UserRole } from '../types';

interface InteractiveCalendarViewProps {
  events: CalendarEvent[];
  userRole?: UserRole;
  onAddEvent?: () => void;
}

export const InteractiveCalendarView: React.FC<InteractiveCalendarViewProps> = ({
  events,
  userRole,
  onAddEvent,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDate, setSelectedDate] = useState<string>('2026-11-15');

  // Month navigation state: November 2026
  const currentMonthYear = 'November 2026';

  const daysInMonth = Array.from({ length: 30 }, (_, i) => {
    const dayNum = i + 1;
    const dateStr = `2026-11-${dayNum.toString().padStart(2, '0')}`;
    const dayEvents = events.filter((e) => e.date === dateStr);
    return {
      day: dayNum,
      dateStr,
      hasEvents: dayEvents.length > 0,
      events: dayEvents,
    };
  });

  const filteredEvents = events.filter((e) => {
    return selectedCategory === 'all' || e.category === selectedCategory;
  });

  const activeDayEvents = events.filter((e) => e.date === selectedDate);

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Ibadah':
        return 'bg-amber-500 text-slate-950';
      case 'Latihan Musik':
        return 'bg-emerald-500 text-white';
      case 'Rapat Pengurus':
        return 'bg-blue-600 text-white';
      case 'Bakti Sosial':
        return 'bg-purple-600 text-white';
      case 'Hari Raya Gerejawi':
        return 'bg-rose-500 text-white';
      default:
        return 'bg-slate-600 text-white';
    }
  };

  const handleExportICS = () => {
    let icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Pemuda GENARI GMIT Nasaret Riumata//ID\nCALSCALE:GREGORIAN\nMETHOD:PUBLISH\n`;

    events.forEach((e) => {
      const cleanDate = e.date.replace(/-/g, '');
      const startTimeClean = e.start_time.replace(/:/g, '') + '00';
      const endTimeClean = (e.end_time || '20:00').replace(/:/g, '') + '00';

      icsContent += `BEGIN:VEVENT\n`;
      icsContent += `SUMMARY:[GENARI] ${e.title}\n`;
      icsContent += `DESCRIPTION:${e.description} (Koordinator: ${e.coordinator})\n`;
      icsContent += `LOCATION:${e.location}\n`;
      icsContent += `DTSTART;TZID=Asia/Makassar:${cleanDate}T${startTimeClean}\n`;
      icsContent += `DTEND;TZID=Asia/Makassar:${cleanDate}T${endTimeClean}\n`;
      icsContent += `STATUS:CONFIRMED\n`;
      icsContent += `END:VEVENT\n`;
    });

    icsContent += `END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `jadwal_pemuda_genari_riumata.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400 tracking-wider uppercase mb-1">
              <span>Sinkronisasi Agenda & Kegiatan</span>
            </div>
            <h2 className="font-church-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Kalender Kegiatan & Ibadah Real-Time
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Pantau jadwal peribadatan rutin, gladi musik, rapat pemuda, dan kegiatan sosial se-GMIT Nasaret Riumata.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportICS}
              className="px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
            >
              <Download className="w-4 h-4 text-amber-500" />
              <span>Ekspor ke Kalender Ponsel (.ics)</span>
            </button>
          </div>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap items-center gap-2 mt-5">
          <span className="text-xs text-slate-500 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Kategori:
          </span>
          {[
            { id: 'all', label: 'Semua Agenda' },
            { id: 'Ibadah', label: 'Ibadah' },
            { id: 'Latihan Musik', label: 'Latihan Musik' },
            { id: 'Rapat Pengurus', label: 'Rapat Pengurus' },
            { id: 'Bakti Sosial', label: 'Bakti Sosial' },
            { id: 'Hari Raya Gerejawi', label: 'Hari Raya Gerejawi' },
          ].map((cat) => (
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

      {/* Calendar Grid + Day Details Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Monthly Interactive Grid */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-amber-500" />
              <span>{currentMonthYear}</span>
            </h3>
            <span className="text-xs text-slate-500">Klik tanggal untuk melihat agenda</span>
          </div>

          {/* Days of week */}
          <div className="grid grid-cols-7 gap-1 text-center font-semibold text-xs text-slate-400 mb-2">
            <div>MIN</div>
            <div>SEN</div>
            <div>SEL</div>
            <div>RAB</div>
            <div>KAM</div>
            <div>JUM</div>
            <div>SAB</div>
          </div>

          {/* Day squares */}
          <div className="grid grid-cols-7 gap-1.5">
            {daysInMonth.map((d) => {
              const isSelected = selectedDate === d.dateStr;
              return (
                <button
                  key={d.dateStr}
                  onClick={() => setSelectedDate(d.dateStr)}
                  className={`min-h-[64px] p-1.5 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'border-amber-500 bg-amber-500/10 ring-2 ring-amber-500/30'
                      : d.hasEvents
                      ? 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:border-amber-400'
                      : 'border-slate-100 dark:border-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800/20'
                  }`}
                >
                  <span
                    className={`text-xs font-bold font-mono ${
                      isSelected
                        ? 'text-amber-600 dark:text-amber-400'
                        : d.hasEvents
                        ? 'text-slate-900 dark:text-slate-100'
                        : 'text-slate-400'
                    }`}
                  >
                    {d.day}
                  </span>

                  <div className="space-y-0.5 mt-1">
                    {d.events.slice(0, 2).map((ev) => (
                      <div
                        key={ev.id}
                        className={`text-[9px] px-1 py-0.5 rounded truncate font-medium ${getCategoryColor(
                          ev.category
                        )}`}
                      >
                        {ev.title}
                      </div>
                    ))}
                    {d.events.length > 2 && (
                      <div className="text-[8px] text-slate-400 text-center font-bold">
                        +{d.events.length - 2} lagi
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Events for Selected Date & Master List */}
        <div className="lg:col-span-5 space-y-6">
          {/* Day Inspector Card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
                  Agenda Tanggal Terpilih
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {selectedDate}
                </h4>
              </div>
              <span className="text-xs font-mono tabular-nums px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                {activeDayEvents.length} Kegiatan
              </span>
            </div>

            {activeDayEvents.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500">
                Tidak ada agenda yang dijadwalkan pada tanggal ini.
              </div>
            ) : (
              <div className="space-y-3">
                {activeDayEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40"
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${getCategoryColor(
                          ev.category
                        )}`}
                      >
                        {ev.category}
                      </span>
                      <span className="text-slate-500 flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3 text-amber-500" />
                        {ev.start_time} - {ev.end_time} WITA
                      </span>
                    </div>

                    <h5 className="font-bold text-sm text-slate-900 dark:text-white">
                      {ev.title}
                    </h5>

                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {ev.description}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-slate-200 dark:border-slate-800/60 flex flex-wrap items-center justify-between text-[11px] text-slate-500 gap-2">
                      <div className="flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 text-rose-500 shrink-0" />
                        <span className="truncate">{ev.location}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <User className="w-3 h-3 text-blue-500 shrink-0" />
                        <span>Koor: {ev.coordinator}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Master Upcoming Timeline */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              Daftar Seluruh Agenda Bulan Ini ({filteredEvents.length})
            </h4>

            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {filteredEvents.map((ev) => (
                <div
                  key={ev.id}
                  onClick={() => setSelectedDate(ev.date)}
                  className={`p-3 rounded-xl border transition-colors cursor-pointer ${
                    selectedDate === ev.date
                      ? 'border-amber-500 bg-amber-500/5'
                      : 'border-slate-100 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span className="font-semibold text-slate-900 dark:text-slate-200">
                      {ev.date}
                    </span>
                    <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">
                      {ev.start_time} WITA
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {ev.title}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                    📍 {ev.location}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
