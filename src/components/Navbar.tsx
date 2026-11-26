/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Church,
  Calendar,
  BookOpen,
  Users,
  Image as ImageIcon,
  Shield,
  Bell,
  LogIn,
  LogOut,
  User,
  CheckCircle2,
  Clock,
  Menu,
  X,
} from 'lucide-react';
import { Member, NotificationItem } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: Member | null;
  onOpenLogin: () => void;
  onLogout: () => void;
  onOpenProfile: () => void;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  onOpenLogin,
  onLogout,
  onOpenProfile,
  notifications,
  onMarkNotificationRead,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const navLinks = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'jadwal', label: 'Jadwal & Pelayan' },
    { id: 'khotbah', label: 'Bahan Khotbah & Dokumen' },
    { id: 'kalender', label: 'Kalender Kegiatan' },
    { id: 'galeri', label: 'Galeri Foto' },
    { id: 'direktori', label: 'Direktori Anggota' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0B192C] text-white border-b border-amber-500/20 shadow-md">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          
          {/* Zone 1: Brand Wordmark (Single text element with church mark) */}
          <button
            onClick={() => setActiveTab('beranda')}
            className="flex items-center gap-3 text-left group transition-transform focus:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-bold shadow-sm">
              <Church className="w-5 h-5 text-slate-950" />
            </div>
            <div className="flex flex-col">
              <span className="font-church-serif text-lg sm:text-xl font-bold tracking-wider text-amber-400 group-hover:text-amber-300 transition-colors whitespace-nowrap">
                PEMUDA GENARI
              </span>
              <span className="text-[11px] text-slate-300 font-medium tracking-tight whitespace-nowrap">
                GMIT Nasaret Riumata
              </span>
            </div>
          </button>

          {/* Zone 2: 4-6 concise single-line text links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id)}
                  className={`py-1.5 transition-colors whitespace-nowrap text-sm cursor-pointer ${
                    isActive
                      ? 'text-amber-400 font-semibold border-b-2 border-amber-400'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            
            {/* Admin tab link */}
            <button
              onClick={() => setActiveTab('admin')}
              className={`py-1.5 flex items-center gap-1.5 transition-colors whitespace-nowrap text-sm cursor-pointer ${
                activeTab === 'admin'
                  ? 'text-amber-400 font-semibold border-b-2 border-amber-400'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Shield className="w-4 h-4 text-amber-400" />
              <span>Admin & Kas</span>
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action Area & User Controls */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-slate-300 hover:text-amber-400 hover:bg-slate-800/60 rounded-lg transition-colors relative"
                aria-label="Notifikasi Warta"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-400 rounded-full" />
                )}
              </button>

              {/* Notification Popover */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-4 z-50">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-amber-500" />
                      <span className="font-semibold text-sm">Warta & Notifikasi</span>
                    </div>
                    <span className="text-xs text-slate-500">
                      {unreadCount} belum dibaca
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto mt-2">
                    {notifications.length === 0 ? (
                      <div className="py-6 text-center text-xs text-slate-500">
                        Belum ada notifikasi baru
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => onMarkNotificationRead(n.id)}
                          className={`py-2.5 px-1 cursor-pointer transition-colors ${
                            !n.is_read ? 'bg-amber-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                              {n.title}
                            </span>
                            <span className="text-[10px] text-slate-400 shrink-0">
                              {n.time_ago}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                            {n.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Login / Profile Control */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenProfile}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-300 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="max-w-[120px] truncate">{currentUser.name.split(',')[0]}</span>
                </button>
                <button
                  onClick={onLogout}
                  title="Keluar"
                  className="p-2 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800/50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 text-xs font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Masuk Anggota</span>
              </button>
            )}

            {/* Mobile menu hamburger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-800 flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 text-left rounded-lg text-sm font-medium ${
                  activeTab === link.id
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-200 hover:bg-slate-800'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setActiveTab('admin');
                setMobileMenuOpen(false);
              }}
              className={`px-3 py-2 text-left rounded-lg text-sm font-medium flex items-center gap-2 ${
                activeTab === 'admin'
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-amber-400 hover:bg-slate-800'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Admin & Laporan Kas Keuangan</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
