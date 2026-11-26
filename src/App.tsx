/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { WartaTicker } from './components/WartaTicker';
import { HeroSection } from './components/HeroSection';
import { ScheduleRosterView } from './components/ScheduleRosterView';
import { SermonsDocumentsView } from './components/SermonsDocumentsView';
import { InteractiveCalendarView } from './components/InteractiveCalendarView';
import { GalleryView } from './components/GalleryView';
import { MemberDirectoryView } from './components/MemberDirectoryView';
import { MemberProfileModal } from './components/MemberProfileModal';
import { DocumentViewerModal } from './components/DocumentViewerModal';
import { LoginModal } from './components/LoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';

import {
  Member,
  WorshipService,
  SermonDocument,
  CalendarEvent,
  Announcement,
  FinancialTransaction,
  GalleryPhoto,
  NotificationItem,
} from './types';
import { DbStorageService } from './services/dbStorage';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('beranda');

  // Application Data States
  const [members, setMembers] = useState<Member[]>([]);
  const [services, setServices] = useState<WorshipService[]>([]);
  const [sermons, setSermons] = useState<SermonDocument[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [finances, setFinances] = useState<FinancialTransaction[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  // Auth & Modal States
  const [currentUser, setCurrentUser] = useState<Member | null>(null);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [selectedDocument, setSelectedDocument] = useState<SermonDocument | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize data on mount
  useEffect(() => {
    setMembers(DbStorageService.getMembers());
    setServices(DbStorageService.getServices());
    setSermons(DbStorageService.getSermons());
    setEvents(DbStorageService.getEvents());
    setAnnouncements(DbStorageService.getAnnouncements());
    setFinances(DbStorageService.getFinances());
    setGallery(DbStorageService.getGallery());
    setNotifications(DbStorageService.getNotifications());
    setCurrentUser(DbStorageService.getCurrentUser());
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Auth Handlers
  const handleLogin = (member: Member) => {
    setCurrentUser(member);
    DbStorageService.setCurrentUser(member);
    showToast(`Selamat datang, ${member.name}! Sesi login aktif.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    DbStorageService.setCurrentUser(null);
    showToast('Anda telah keluar dari akun.');
  };

  // Member CRUD
  const handleAddMember = (memberData: Omit<Member, 'id'>) => {
    const created = DbStorageService.addMember(memberData);
    setMembers(DbStorageService.getMembers());
    showToast(`Anggota baru ${created.name} (${created.member_code}) berhasil didaftarkan ke database.`);
  };

  const handleUpdateMember = (updated: Member) => {
    DbStorageService.updateMember(updated);
    setMembers(DbStorageService.getMembers());
    if (currentUser?.id === updated.id) {
      setCurrentUser(updated);
      DbStorageService.setCurrentUser(updated);
    }
    if (selectedMember?.id === updated.id) {
      setSelectedMember(updated);
    }
    showToast('Data anggota berhasil diperbarui.');
  };

  const handleDeleteMember = (id: string) => {
    DbStorageService.deleteMember(id);
    setMembers(DbStorageService.getMembers());
    showToast('Data anggota berhasil dihapus.');
  };

  // Service CRUD
  const handleAddService = (serviceData: Omit<WorshipService, 'id'>) => {
    DbStorageService.addService(serviceData);
    setServices(DbStorageService.getServices());
    showToast('Jadwal ibadah dan roster pelayan berhasil ditambahkan.');
  };

  const handleUpdateService = (updated: WorshipService) => {
    DbStorageService.updateService(updated);
    setServices(DbStorageService.getServices());
    showToast('Jadwal ibadah & petugas pelayanan berhasil diperbarui.');
  };

  const handleDeleteService = (id: string) => {
    DbStorageService.deleteService(id);
    setServices(DbStorageService.getServices());
    showToast('Jadwal ibadah berhasil dihapus.');
  };

  // Sermon & Document CRUD
  const handleAddSermon = (sermonData: Omit<SermonDocument, 'id' | 'download_count'>) => {
    DbStorageService.addSermon(sermonData);
    setSermons(DbStorageService.getSermons());
    showToast('Bahan khotbah / dokumen berhasil ditambahkan.');
  };

  const handleUpdateSermon = (updated: SermonDocument) => {
    DbStorageService.updateSermon(updated);
    setSermons(DbStorageService.getSermons());
    showToast('Bahan khotbah / dokumen berhasil diperbarui.');
  };

  const handleDeleteSermon = (id: string) => {
    DbStorageService.deleteSermon(id);
    setSermons(DbStorageService.getSermons());
    showToast('Bahan khotbah / dokumen berhasil dihapus.');
  };

  // Gallery CRUD
  const handleAddGalleryPhoto = (photoData: Omit<GalleryPhoto, 'id'>) => {
    DbStorageService.addGalleryPhoto(photoData);
    setGallery(DbStorageService.getGallery());
    showToast('Foto dokumentasi baru berhasil ditambahkan ke galeri.');
  };

  const handleUpdateGalleryPhoto = (updated: GalleryPhoto) => {
    DbStorageService.updateGalleryPhoto(updated);
    setGallery(DbStorageService.getGallery());
    showToast('Foto galeri berhasil diperbarui.');
  };

  const handleDeleteGalleryPhoto = (id: string) => {
    DbStorageService.deleteGalleryPhoto(id);
    setGallery(DbStorageService.getGallery());
    showToast('Foto galeri berhasil dihapus.');
  };

  // Finance CRUD
  const handleAddFinance = (financeData: Omit<FinancialTransaction, 'id'>) => {
    DbStorageService.addFinance(financeData);
    setFinances(DbStorageService.getFinances());
    showToast('Transaksi kas berhasil dicatat.');
  };

  const handleUpdateFinance = (updated: FinancialTransaction) => {
    DbStorageService.updateFinance(updated);
    setFinances(DbStorageService.getFinances());
    showToast('Transaksi kas berhasil diperbarui.');
  };

  const handleDeleteFinance = (id: string) => {
    DbStorageService.deleteFinance(id);
    setFinances(DbStorageService.getFinances());
    showToast('Transaksi kas berhasil dihapus.');
  };

  // Announcement CRUD
  const handleAddAnnouncement = (announcementData: Omit<Announcement, 'id'>) => {
    DbStorageService.addAnnouncement(announcementData);
    setAnnouncements(DbStorageService.getAnnouncements());
    showToast('Warta berhasil dipublikasikan.');
  };

  // Document Download Handler
  const handleDownloadDocument = (doc: SermonDocument) => {
    DbStorageService.incrementDownload(doc.id);
    setSermons(DbStorageService.getSermons());

    // Generate formatted file for direct download
    const fileContent = `========================================================================
PEMUDA GENARI - GEREJA MASEHI INJILI DI TIMOR (GMIT)
JEMAAT NASARET RIUMATA
========================================================================
Judul Dokumen : ${doc.title}
Kategori      : ${doc.category}
Tanggal       : ${doc.date}
Pelayan       : ${doc.preacher}
Nas Alkitab   : ${doc.scripture || '-'}
------------------------------------------------------------------------

RINGKASAN:
${doc.summary}

------------------------------------------------------------------------
ISI DOKUMEN / TATA LITURGI LENGKAP:
------------------------------------------------------------------------
${doc.content || doc.summary}

========================================================================
Diunduh melalui Portal Resmi Pemuda GENARI GMIT Nasaret Riumata
Terima kasih dan Tuhan Yesus Memberkati.
========================================================================`;

    const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', doc.file_name.replace('.pdf', '.txt'));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Dokumen "${doc.title}" berhasil diunduh.`);
  };

  const handleMarkNotificationRead = (id: string) => {
    DbStorageService.markNotificationRead(id);
    setNotifications(DbStorageService.getNotifications());
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#070F1E] text-slate-900 dark:text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0B192C] text-amber-300 px-5 py-3 rounded-2xl shadow-2xl border border-amber-500/40 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <span>✨</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Bar Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        onOpenLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        onOpenProfile={() => {
          if (currentUser) setSelectedMember(currentUser);
        }}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
      />

      {/* Scrolling / Pinned Warta Ticker with Phone Action */}
      <WartaTicker
        announcements={announcements}
        onSelectAnnouncement={(ann) => {
          setActiveTab('admin');
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* TAB: BERANDA */}
        {activeTab === 'beranda' && (
          <div>
            <HeroSection
              nextService={services[0]}
              latestLiturgy={sermons[0]}
              onNavigateTab={setActiveTab}
              onDownloadLiturgy={handleDownloadDocument}
            />

            {/* Quick Section Highlights */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Highlight 1: Jadwal Ibadah Minggu Ini */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
                      Roster Terdekat
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Petugas Ibadah Minggu
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Periksa nama Anda dalam pembagian tugas liturgos, pemusik, singer, dan operator multimedia GMIT Nasaret Riumata.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('jadwal')}
                    className="mt-6 text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
                  >
                    Buka Roster Lengkap &rarr;
                  </button>
                </div>

                {/* Highlight 2: Bahan Khotbah & Dokumen */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
                      Materi Rohani
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Unduh Tata Ibadah & Khotbah
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Akses naskah khotbah mingguan, tata liturgi GMIT perayaan gerejawi, renungan harian, dan panduan ibadah pemuda.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('khotbah')}
                    className="mt-6 text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
                  >
                    Buka Repositori Dokumen &rarr;
                  </button>
                </div>

                {/* Highlight 3: Direktori Anggota */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
                      Komunitas Pemuda
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      Direktori Pemuda 4 Rayon
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Kenali rekan seiman dari Rayon Bethel, Nasaret Pusat, Sion, dan Maranatha dengan profil minat dan talenta pelayanan.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('direktori')}
                    className="mt-6 text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 hover:gap-2 transition-all cursor-pointer"
                  >
                    Lihat Direktori Anggota &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: JADWAL & PELAYAN */}
        {activeTab === 'jadwal' && (
          <ScheduleRosterView
            services={services}
            sermons={sermons}
            onOpenDocument={(doc) => setSelectedDocument(doc)}
          />
        )}

        {/* TAB: BAHAN KHOTBAH & DOKUMEN */}
        {activeTab === 'khotbah' && (
          <SermonsDocumentsView
            sermons={sermons}
            onOpenDocument={(doc) => setSelectedDocument(doc)}
            onDownloadDocument={handleDownloadDocument}
          />
        )}

        {/* TAB: KALENDER */}
        {activeTab === 'kalender' && (
          <InteractiveCalendarView
            events={events}
            userRole={currentUser?.role}
          />
        )}

        {/* TAB: GALERI */}
        {activeTab === 'galeri' && <GalleryView photos={gallery} />}

        {/* TAB: DIREKTORI ANGGOTA */}
        {activeTab === 'direktori' && (
          <MemberDirectoryView
            members={members}
            currentUser={currentUser}
            onOpenLogin={() => setShowLoginModal(true)}
            onSelectMember={(m) => setSelectedMember(m)}
            services={services}
          />
        )}

        {/* TAB: ADMIN & KAS */}
        {activeTab === 'admin' && (
          <AdminDashboard
            currentUser={currentUser}
            onOpenLogin={() => setShowLoginModal(true)}
            onLoginSuccess={handleLogin}
            members={members}
            onAddMember={handleAddMember}
            onUpdateMember={handleUpdateMember}
            onDeleteMember={handleDeleteMember}
            services={services}
            onAddService={handleAddService}
            onUpdateService={handleUpdateService}
            onDeleteService={handleDeleteService}
            sermons={sermons}
            onAddSermon={handleAddSermon}
            onUpdateSermon={handleUpdateSermon}
            onDeleteSermon={handleDeleteSermon}
            gallery={gallery}
            onAddGalleryPhoto={handleAddGalleryPhoto}
            onUpdateGalleryPhoto={handleUpdateGalleryPhoto}
            onDeleteGalleryPhoto={handleDeleteGalleryPhoto}
            finances={finances}
            onAddFinance={handleAddFinance}
            onUpdateFinance={handleUpdateFinance}
            onDeleteFinance={handleDeleteFinance}
            announcements={announcements}
            onAddAnnouncement={handleAddAnnouncement}
          />
        )}
      </main>

      {/* MODAL: Member Interactive Profile */}
      {selectedMember && (
        <MemberProfileModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          currentUser={currentUser}
          onUpdateMember={handleUpdateMember}
          services={services}
        />
      )}

      {/* MODAL: Document Viewer */}
      {selectedDocument && (
        <DocumentViewerModal
          document={selectedDocument}
          onClose={() => setSelectedDocument(null)}
          onDownload={handleDownloadDocument}
        />
      )}

      {/* MODAL: Login */}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLoginSuccess={handleLogin}
          members={members}
        />
      )}

      {/* Footer */}
      <Footer
        onNavigateTab={setActiveTab}
        onOpenLogin={() => setShowLoginModal(true)}
      />
    </div>
  );
}
