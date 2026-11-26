/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Megaphone, MessageSquareShare, ChevronRight } from 'lucide-react';
import { Announcement } from '../types';

interface WartaTickerProps {
  announcements: Announcement[];
  onSelectAnnouncement: (announcement: Announcement) => void;
}

export const WartaTicker: React.FC<WartaTickerProps> = ({
  announcements,
  onSelectAnnouncement,
}) => {
  const latest = announcements[0];
  if (!latest) return null;

  const handleShareToWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const messageText = `*WARTA PEMUDA GENARI - GMIT NASARET RIUMATA*\n\n📌 *${latest.title}*\n\n${latest.content}\n\n_Tanggal: ${latest.date}_\n_Oleh: ${latest.author}_\n\nSyalom & Tuhan Yesus Memberkati.`;
    const encoded = encodeURIComponent(messageText);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/20 text-slate-800 dark:text-amber-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div
            onClick={() => onSelectAnnouncement(latest)}
            className="flex items-center gap-2 cursor-pointer hover:opacity-90 flex-1 min-w-0"
          >
            <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-bold shrink-0">
              <Megaphone className="w-4 h-4" />
              <span>WARTA UTAMA:</span>
            </div>
            <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
              {latest.title}
            </span>
            <span className="hidden md:inline text-slate-500 dark:text-slate-400 truncate">
              — {latest.content}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleShareToWhatsApp}
              className="flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-[11px] shadow-xs transition-colors whitespace-nowrap cursor-pointer"
              title="Bagikan ke WhatsApp Jemaat"
            >
              <MessageSquareShare className="w-3 h-3" />
              <span>Kirim ke Ponsel WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
