/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Users,
  Calendar,
  DollarSign,
  Megaphone,
  Database,
  Plus,
  Trash2,
  Edit,
  Download,
  Copy,
  Check,
  Send,
  MessageSquareShare,
  TrendingUp,
  TrendingDown,
  Wallet,
  Shield,
  Printer,
  FileCode,
  AlertTriangle,
  BookOpen,
  Image as ImageIcon,
  UserCheck,
  Lock,
  LogIn,
  X,
  ChevronRight,
  Music,
  Tv,
  Coins,
  Mic,
} from 'lucide-react';
import {
  Member,
  WorshipService,
  CalendarEvent,
  Announcement,
  FinancialTransaction,
  GalleryPhoto,
  SermonDocument,
  ServiceRosterAssignment,
  UserRole,
} from '../types';
import { DbStorageService } from '../services/dbStorage';

interface AdminDashboardProps {
  currentUser: Member | null;
  onOpenLogin: () => void;
  onLoginSuccess: (member: Member) => void;

  // Members
  members: Member[];
  onAddMember: (member: Omit<Member, 'id'>) => void;
  onUpdateMember: (member: Member) => void;
  onDeleteMember: (id: string) => void;

  // Services & Rosters
  services: WorshipService[];
  onAddService: (service: Omit<WorshipService, 'id'>) => void;
  onUpdateService: (service: WorshipService) => void;
  onDeleteService: (id: string) => void;

  // Sermons & Documents
  sermons: SermonDocument[];
  onAddSermon: (sermon: Omit<SermonDocument, 'id' | 'download_count'>) => void;
  onUpdateSermon: (sermon: SermonDocument) => void;
  onDeleteSermon: (id: string) => void;

  // Gallery
  gallery: GalleryPhoto[];
  onAddGalleryPhoto: (photo: Omit<GalleryPhoto, 'id'>) => void;
  onUpdateGalleryPhoto: (photo: GalleryPhoto) => void;
  onDeleteGalleryPhoto: (id: string) => void;

  // Finances
  finances: FinancialTransaction[];
  onAddFinance: (tx: Omit<FinancialTransaction, 'id'>) => void;
  onUpdateFinance: (tx: FinancialTransaction) => void;
  onDeleteFinance: (id: string) => void;

  // Announcements
  announcements: Announcement[];
  onAddAnnouncement: (announcement: Omit<Announcement, 'id'>) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  currentUser,
  onOpenLogin,
  onLoginSuccess,
  members,
  onAddMember,
  onUpdateMember,
  onDeleteMember,
  services,
  onAddService,
  onUpdateService,
  onDeleteService,
  sermons,
  onAddSermon,
  onUpdateSermon,
  onDeleteSermon,
  gallery,
  onAddGalleryPhoto,
  onUpdateGalleryPhoto,
  onDeleteGalleryPhoto,
  finances,
  onAddFinance,
  onUpdateFinance,
  onDeleteFinance,
  announcements,
  onAddAnnouncement,
}) => {
  const isAdmin = currentUser && (currentUser.role === 'admin' || currentUser.role === 'pengurus');

  // Navigation tab inside Admin
  const [activeTab, setActiveTab] = useState<'services' | 'members' | 'sermons' | 'gallery' | 'finances' | 'broadcast' | 'database'>('services');
  const [copiedSql, setCopiedSql] = useState(false);

  // --------------------------------------------------------------------------
  // MODAL STATES FOR ADD & EDIT
  // --------------------------------------------------------------------------

  // 1. Members
  const [memberModal, setMemberModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: Member }>({ open: false, mode: 'add' });
  const [memberFormData, setMemberFormData] = useState({
    member_code: '',
    name: '',
    phone: '',
    email: '',
    rayon: 'Rayon 1 (Bethel)',
    role: 'anggota' as UserRole,
    talents: 'Liturgos, Pemusik',
    birth_date: '2004-01-01',
    gender: 'Laki-laki' as 'Laki-laki' | 'Perempuan',
    address: 'GMIT Nasaret Riumata',
    joined_year: 2024,
    status: 'Aktif' as 'Aktif' | 'Alumni / Pindah' | 'Simpatisan',
    bio: '',
    password: 'pemuda123',
  });

  // 2. Services (Jadwal Ibadah)
  const [serviceModal, setServiceModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: WorshipService }>({ open: false, mode: 'add' });
  const [serviceFormData, setServiceFormData] = useState({
    title: '',
    service_type: 'Ibadah Pemuda Minggu' as WorshipService['service_type'],
    date: new Date().toISOString().slice(0, 10),
    time: '17:00 WITA',
    location: 'Gedung Gereja GMIT Nasaret Riumata',
    theme: '',
    scripture_verse: '',
    preacher: 'Pdt. Mariana Henuk, S.Th',
    liturgy_leader: 'Debora Kase, S.Pd',
    music_team: 'Tim Akustik GENARI',
    notes: '',
  });

  // 2b. Service Roster Edit Modal (Siapa Saja yang Bertugas)
  const [rosterModalService, setRosterModalService] = useState<WorshipService | null>(null);
  const [newRosterAssignment, setNewRosterAssignment] = useState({
    role_name: 'Liturgos' as ServiceRosterAssignment['role_name'],
    member_id: '',
    member_name: '',
    notes: '',
  });

  // 3. Sermons & Documents (Bahan Khotbah & Dokumen)
  const [sermonModal, setSermonModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: SermonDocument }>({ open: false, mode: 'add' });
  const [sermonFormData, setSermonFormData] = useState({
    title: '',
    preacher: 'Pdt. Mariana Henuk, S.Th',
    date: new Date().toISOString().slice(0, 10),
    category: 'Bahan Khotbah' as SermonDocument['category'],
    scripture: '',
    summary: '',
    content: '',
    file_name: 'Bahan_Khotbah_Pemuda.pdf',
    file_size: '350 KB',
  });

  // 4. Gallery Photos (Galeri Foto)
  const [galleryModal, setGalleryModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: GalleryPhoto }>({ open: false, mode: 'add' });
  const [galleryFormData, setGalleryFormData] = useState({
    title: '',
    category: 'Ibadah & Pujian' as GalleryPhoto['category'],
    event_date: new Date().toISOString().slice(0, 10),
    image_url: '/src/assets/images/hero_pemuda_genari_worship_1794290186699.jpg',
    description: '',
    photographer: 'Dokumentasi GENARI',
  });

  // 5. Finances (Keuangan)
  const [financeModal, setFinanceModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data?: FinancialTransaction }>({ open: false, mode: 'add' });
  const [financeFormData, setFinanceFormData] = useState({
    date: new Date().toISOString().slice(0, 10),
    type: 'income' as 'income' | 'expense',
    category: 'Kolekte Ibadah' as FinancialTransaction['category'],
    amount: '',
    description: '',
    receipt_number: `BKT-${Date.now().toString().slice(-6)}`,
    recorded_by: currentUser?.name || 'Bendahara Pemuda',
  });

  // 6. Broadcast (Warta)
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [broadcastFormData, setBroadcastFormData] = useState({
    title: '',
    content: '',
    category: 'Umum' as Announcement['category'],
    target_audience: 'Semua Anggota' as Announcement['target_audience'],
  });

  // Financial calculations
  const totalIncome = finances
    .filter((f) => f.type === 'income')
    .reduce((sum, f) => sum + f.amount, 0);
  const totalExpense = finances
    .filter((f) => f.type === 'expense')
    .reduce((sum, f) => sum + f.amount, 0);
  const currentBalance = totalIncome - totalExpense;

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  // --------------------------------------------------------------------------
  // AUTH GUARD CHECK: "admin perlu login dulu"
  // --------------------------------------------------------------------------
  if (!isAdmin) {
    const adminUser = members.find((m) => m.role === 'admin') || members[0];
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-xl text-center">
          <div className="w-16 h-16 rounded-3xl bg-amber-500/15 text-amber-500 flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Lock className="w-8 h-8" />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Akses Terbatas · Keamanan Gereja
          </span>

          <h2 className="font-church-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2">
            Admin Perlu Login Terlebih Dahulu
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto mt-3 leading-relaxed">
            Halaman ini khusus untuk <strong>Badan Pengurus Harian (BPH) & Administrator Pemuda GENARI GMIT Nasaret Riumata</strong> untuk mengelola data anggota, jadwal ibadah, roster pelayan, bahan khotbah, galeri foto, dan laporan keuangan secara terpusat.
          </p>

          {currentUser && currentUser.role !== 'admin' && (
            <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-300 max-w-md mx-auto">
              Saat ini Anda login sebagai <strong>{currentUser.name}</strong> ({currentUser.role}). Anda memerlukan akun dengan hak akses Pengurus / Admin.
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onOpenLogin}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Buka Form Login Admin</span>
            </button>

            {adminUser && (
              <button
                onClick={() => {
                  onLoginSuccess(adminUser);
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4 text-amber-400" />
                <span>Masuk Cepat sebagai Admin ({adminUser.name.split(',')[0]})</span>
              </button>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
            Kredensial Default Admin BPH: Kode Anggota <code>GNR-001</code> / Password <code>admin123</code>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // HANDLERS FOR MEMBERS
  // --------------------------------------------------------------------------
  const openAddMember = () => {
    const nextCode = `GNR-${(members.length + 1).toString().padStart(3, '0')}`;
    setMemberFormData({
      member_code: nextCode,
      name: '',
      phone: '',
      email: '',
      rayon: 'Rayon 1 (Bethel)',
      role: 'anggota',
      talents: 'Liturgos, Pemusik',
      birth_date: '2004-01-01',
      gender: 'Laki-laki',
      address: 'GMIT Nasaret Riumata',
      joined_year: 2024,
      status: 'Aktif',
      bio: '',
      password: 'pemuda123',
    });
    setMemberModal({ open: true, mode: 'add' });
  };

  const openEditMember = (m: Member) => {
    setMemberFormData({
      member_code: m.member_code,
      name: m.name,
      phone: m.phone,
      email: m.email,
      rayon: m.rayon,
      role: m.role,
      talents: m.talents.join(', '),
      birth_date: m.birth_date,
      gender: m.gender,
      address: m.address,
      joined_year: m.joined_year,
      status: m.status,
      bio: m.bio || '',
      password: m.password || 'pemuda123',
    });
    setMemberModal({ open: true, mode: 'edit', data: m });
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...memberFormData,
      talents: memberFormData.talents.split(',').map((t) => t.trim()).filter(Boolean),
    };

    if (memberModal.mode === 'add') {
      onAddMember(payload);
    } else if (memberModal.data) {
      onUpdateMember({
        ...memberModal.data,
        ...payload,
      });
    }
    setMemberModal({ open: false, mode: 'add' });
  };

  // --------------------------------------------------------------------------
  // HANDLERS FOR SERVICES & ROSTERS
  // --------------------------------------------------------------------------
  const openAddService = () => {
    setServiceFormData({
      title: 'Ibadah Pemuda Minggu GMIT Nasaret',
      service_type: 'Ibadah Pemuda Minggu',
      date: new Date().toISOString().slice(0, 10),
      time: '17:00 WITA',
      location: 'Gedung Gereja GMIT Nasaret Riumata',
      theme: '',
      scripture_verse: '',
      preacher: 'Pdt. Mariana Henuk, S.Th',
      liturgy_leader: 'Debora Kase, S.Pd',
      music_team: 'Tim Akustik GENARI',
      notes: 'Membawa Alkitab dan kidung jemaat.',
    });
    setServiceModal({ open: true, mode: 'add' });
  };

  const openEditService = (s: WorshipService) => {
    setServiceFormData({
      title: s.title,
      service_type: s.service_type,
      date: s.date,
      time: s.time,
      location: s.location,
      theme: s.theme,
      scripture_verse: s.scripture_verse,
      preacher: s.preacher,
      liturgy_leader: s.liturgy_leader,
      music_team: s.music_team,
      notes: s.notes || '',
    });
    setServiceModal({ open: true, mode: 'edit', data: s });
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (serviceModal.mode === 'add') {
      onAddService({
        ...serviceFormData,
        roster: [
          { id: `rst-${Date.now()}-1`, role_name: 'Pelayan Firman (Khotbah)', member_id: '', member_name: serviceFormData.preacher, notes: 'Firman Tuhan' },
          { id: `rst-${Date.now()}-2`, role_name: 'Liturgos', member_id: '', member_name: serviceFormData.liturgy_leader, notes: 'Tata ibadah' },
          { id: `rst-${Date.now()}-3`, role_name: 'Pemain Musik / Keyboard', member_id: '', member_name: serviceFormData.music_team, notes: 'Iringan lagu' },
        ],
      });
    } else if (serviceModal.data) {
      onUpdateService({
        ...serviceModal.data,
        ...serviceFormData,
      });
    }
    setServiceModal({ open: false, mode: 'add' });
  };

  // Manage Rosters in a Service
  const handleAddRosterToService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rosterModalService || !newRosterAssignment.member_name) return;

    const newAssignment: ServiceRosterAssignment = {
      id: `rst-${Date.now()}`,
      role_name: newRosterAssignment.role_name,
      member_id: newRosterAssignment.member_id,
      member_name: newRosterAssignment.member_name,
      notes: newRosterAssignment.notes,
    };

    const updatedService: WorshipService = {
      ...rosterModalService,
      roster: [...rosterModalService.roster, newAssignment],
    };

    onUpdateService(updatedService);
    setRosterModalService(updatedService);
    setNewRosterAssignment({
      role_name: 'Singer / Pemandu Lagu',
      member_id: '',
      member_name: '',
      notes: '',
    });
  };

  const handleDeleteRosterAssignment = (assignmentId: string) => {
    if (!rosterModalService) return;
    const updatedService: WorshipService = {
      ...rosterModalService,
      roster: rosterModalService.roster.filter((r) => r.id !== assignmentId),
    };
    onUpdateService(updatedService);
    setRosterModalService(updatedService);
  };

  // --------------------------------------------------------------------------
  // HANDLERS FOR SERMONS & DOCUMENTS
  // --------------------------------------------------------------------------
  const openAddSermon = () => {
    setSermonFormData({
      title: '',
      preacher: 'Pdt. Mariana Henuk, S.Th',
      date: new Date().toISOString().slice(0, 10),
      category: 'Bahan Khotbah',
      scripture: '',
      summary: '',
      content: '',
      file_name: 'Bahan_Khotbah_Pemuda.pdf',
      file_size: '380 KB',
    });
    setSermonModal({ open: true, mode: 'add' });
  };

  const openEditSermon = (doc: SermonDocument) => {
    setSermonFormData({
      title: doc.title,
      preacher: doc.preacher,
      date: doc.date,
      category: doc.category,
      scripture: doc.scripture,
      summary: doc.summary,
      content: doc.content,
      file_name: doc.file_name,
      file_size: doc.file_size,
    });
    setSermonModal({ open: true, mode: 'edit', data: doc });
  };

  const handleSaveSermon = (e: React.FormEvent) => {
    e.preventDefault();
    if (sermonModal.mode === 'add') {
      onAddSermon(sermonFormData);
    } else if (sermonModal.data) {
      onUpdateSermon({
        ...sermonModal.data,
        ...sermonFormData,
      });
    }
    setSermonModal({ open: false, mode: 'add' });
  };

  // --------------------------------------------------------------------------
  // HANDLERS FOR GALLERY
  // --------------------------------------------------------------------------
  const openAddGallery = () => {
    setGalleryFormData({
      title: '',
      category: 'Ibadah & Pujian',
      event_date: new Date().toISOString().slice(0, 10),
      image_url: '/src/assets/images/hero_pemuda_genari_worship_1794290186699.jpg',
      description: '',
      photographer: 'Dokumentasi GENARI',
    });
    setGalleryModal({ open: true, mode: 'add' });
  };

  const openEditGallery = (p: GalleryPhoto) => {
    setGalleryFormData({
      title: p.title,
      category: p.category,
      event_date: p.event_date,
      image_url: p.image_url,
      description: p.description,
      photographer: p.photographer,
    });
    setGalleryModal({ open: true, mode: 'edit', data: p });
  };

  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (galleryModal.mode === 'add') {
      onAddGalleryPhoto(galleryFormData);
    } else if (galleryModal.data) {
      onUpdateGalleryPhoto({
        ...galleryModal.data,
        ...galleryFormData,
      });
    }
    setGalleryModal({ open: false, mode: 'add' });
  };

  // --------------------------------------------------------------------------
  // HANDLERS FOR FINANCES
  // --------------------------------------------------------------------------
  const openAddFinance = () => {
    setFinanceFormData({
      date: new Date().toISOString().slice(0, 10),
      type: 'income',
      category: 'Kolekte Ibadah',
      amount: '',
      description: '',
      receipt_number: `BKT-${Date.now().toString().slice(-6)}`,
      recorded_by: currentUser?.name || 'Bendahara Pemuda',
    });
    setFinanceModal({ open: true, mode: 'add' });
  };

  const openEditFinance = (tx: FinancialTransaction) => {
    setFinanceFormData({
      date: tx.date,
      type: tx.type,
      category: tx.category,
      amount: tx.amount.toString(),
      description: tx.description,
      receipt_number: tx.receipt_number,
      recorded_by: tx.recorded_by,
    });
    setFinanceModal({ open: true, mode: 'edit', data: tx });
  };

  const handleSaveFinance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!financeFormData.amount || isNaN(Number(financeFormData.amount))) return;

    const payload = {
      ...financeFormData,
      amount: Number(financeFormData.amount),
    };

    if (financeModal.mode === 'add') {
      onAddFinance(payload);
    } else if (financeModal.data) {
      onUpdateFinance({
        ...financeModal.data,
        ...payload,
      });
    }
    setFinanceModal({ open: false, mode: 'add' });
  };

  // --------------------------------------------------------------------------
  // HANDLERS FOR BROADCAST
  // --------------------------------------------------------------------------
  const handleSaveBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    onAddAnnouncement({
      ...broadcastFormData,
      date: new Date().toISOString().slice(0, 10),
      author: currentUser?.name || 'BPH Pemuda GENARI',
      is_pinned: true,
      phone_broadcast_sent: true,
    });
    setShowBroadcastModal(false);

    const msg = `*WARTA RESMI PEMUDA GENARI GMIT NASARET RIUMATA*\n\n📌 *${broadcastFormData.title}*\n\n${broadcastFormData.content}\n\n_Diumumkan oleh: ${currentUser?.name || 'BPH Pemuda'}_\n_Syalom & Tuhan Yesus Memberkati._`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header with active admin status */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400 tracking-wider uppercase mb-1">
            <Shield className="w-4 h-4" />
            <span>Pusat Kendali Pengurus BPH & Database (Akses: {currentUser?.name})</span>
          </div>
          <h2 className="font-church-serif text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Panel Administrasi & Manajemen Terpusat
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Tambah, ubah, dan hapus data anggota, jadwal ibadah, roster pelayan, bahan khotbah, galeri foto, dan laporan keuangan.
          </p>
        </div>

        {/* Action button */}
        <button
          onClick={() => DbStorageService.downloadSqlFile()}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-sm transition-colors cursor-pointer self-start"
        >
          <Database className="w-4 h-4" />
          <span>Unduh Database SQL (.sql)</span>
        </button>
      </div>

      {/* Admin Feature Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 mb-8 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'services', label: `Jadwal & Roster Pelayan (${services.length})`, icon: Calendar },
          { id: 'members', label: `Nama Anggota (${members.length})`, icon: Users },
          { id: 'sermons', label: `Bahan Khotbah (${sermons.length})`, icon: BookOpen },
          { id: 'gallery', label: `Galeri Foto (${gallery.length})`, icon: ImageIcon },
          { id: 'finances', label: `Laporan Kas (${formatRupiah(currentBalance)})`, icon: DollarSign },
          { id: 'broadcast', label: `Siaran Ponsel (${announcements.length})`, icon: Megaphone },
          { id: 'database', label: 'Database SQL', icon: Database },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#0B192C] dark:bg-amber-500 text-white dark:text-slate-950 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 1. JADWAL IBADAH & ROSTER PELAYAN */}
      {/* ========================================================================= */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Kelola Jadwal Kebaktian & Penugasan Petugas Pelayan
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Admin dapat menambah jadwal ibadah baru, mengubah data, menghapus, serta mengatur siapa saja yang bertugas.
              </p>
            </div>
            <button
              onClick={openAddService}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-2 self-start cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Jadwal Ibadah Baru</span>
            </button>
          </div>

          <div className="space-y-5">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-400">
                      {srv.service_type} · {srv.date} ({srv.time})
                    </span>
                    <h4 className="font-bold text-lg text-slate-900 dark:text-white mt-1.5">
                      {srv.title}
                    </h4>
                    <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                      Tema: &ldquo;{srv.theme}&rdquo; · Nas: {srv.scripture_verse}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      📍 {srv.location} · Pengkhotbah: <strong>{srv.preacher}</strong>
                    </p>
                  </div>

                  {/* Actions for this Service */}
                  <div className="flex items-center gap-2 self-start">
                    <button
                      onClick={() => setRosterModalService(srv)}
                      className="px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-100 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      title="Atur Siapa Saja yang Bertugas"
                    >
                      <Users className="w-3.5 h-3.5" />
                      <span>Atur Petugas ({srv.roster.length})</span>
                    </button>

                    <button
                      onClick={() => openEditService(srv)}
                      className="p-2 text-slate-500 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                      title="Ubah Jadwal Ibadah"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        if (confirm(`Yakin ingin menghapus jadwal ibadah "${srv.title}"?`)) {
                          onDeleteService(srv.id);
                        }
                      }}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors cursor-pointer"
                      title="Hapus Jadwal Ibadah"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Assigned Rosters in this Service */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Petugas Liturgi Terjadwal ({srv.roster.length} orang):
                    </span>
                    <button
                      onClick={() => setRosterModalService(srv)}
                      className="text-xs text-amber-600 dark:text-amber-400 font-semibold hover:underline cursor-pointer"
                    >
                      + Tambah / Edit Petugas
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {srv.roster.map((r) => (
                      <div
                        key={r.id}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-xs flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <span className="text-[10px] text-slate-400 block truncate">
                            {r.role_name}
                          </span>
                          <span className="font-bold text-slate-900 dark:text-slate-100 block truncate">
                            {r.member_name}
                          </span>
                          {r.notes && (
                            <span className="text-[10px] text-slate-500 block truncate">
                              {r.notes}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. NAMA ANGGOTA */}
      {/* ========================================================================= */}
      {activeTab === 'members' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Kelola Data Anggota Pemuda GMIT Nasaret Riumata
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Admin dapat menambah anggota baru, mengubah biodata/talenta/password, dan menghapus data anggota.
              </p>
            </div>
            <button
              onClick={openAddMember}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-2 self-start cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Anggota Baru</span>
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-4">Kode</th>
                    <th className="py-3 px-4">Nama Lengkap</th>
                    <th className="py-3 px-4">Rayon</th>
                    <th className="py-3 px-4">No. WhatsApp</th>
                    <th className="py-3 px-4">Peran</th>
                    <th className="py-3 px-4">Talenta</th>
                    <th className="py-3 px-4">Password</th>
                    <th className="py-3 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {members.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-4 font-mono font-bold text-amber-700 dark:text-amber-400">
                        {m.member_code}
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                        {m.name}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {m.rayon}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-400">
                        {m.phone}
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {m.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400 max-w-[180px] truncate">
                        {m.talents.join(', ')}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-400">
                        {m.password || 'pemuda123'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openEditMember(m)}
                            className="p-1.5 text-slate-500 hover:text-amber-500 rounded transition-colors"
                            title="Ubah Data Anggota"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Hapus anggota "${m.name}"?`)) {
                                onDeleteMember(m.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-500 rounded transition-colors"
                            title="Hapus Anggota"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. BAHAN KHOTBAH & DOKUMEN */}
      {/* ========================================================================= */}
      {activeTab === 'sermons' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Kelola Bahan Khotbah & Dokumen Ibadah
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Admin dapat menambah naskah khotbah baru, mengubah materi liturgi, serta menghapus dokumen.
              </p>
            </div>
            <button
              onClick={openAddSermon}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-2 self-start cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Bahan Khotbah / Dokumen</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {sermons.map((doc) => (
              <div
                key={doc.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-400">
                      {doc.category}
                    </span>
                    <span>{doc.date}</span>
                  </div>

                  <h4 className="font-bold text-base text-slate-900 dark:text-white">
                    {doc.title}
                  </h4>

                  {doc.scripture && (
                    <div className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-1">
                      📖 Nas: {doc.scripture}
                    </div>
                  )}

                  <div className="text-xs text-slate-500 mt-0.5">
                    Pelayan: <strong>{doc.preacher}</strong>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {doc.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">
                    {doc.file_name} ({doc.file_size})
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditSermon(doc)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5 text-amber-500" />
                      <span>Ubah</span>
                    </button>

                    <button
                      onClick={() => {
                        if (confirm(`Hapus dokumen "${doc.title}"?`)) {
                          onDeleteSermon(doc.id);
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-500 rounded transition-colors cursor-pointer"
                      title="Hapus Dokumen"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. GALERI FOTO */}
      {/* ========================================================================= */}
      {activeTab === 'gallery' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Kelola Galeri Foto Dokumentasi Kegiatan
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Admin dapat menambah foto album baru, mengubah judul dan keterangan, serta menghapus dokumentasi.
              </p>
            </div>
            <button
              onClick={openAddGallery}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-2 self-start cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Foto Galeri Baru</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gallery.map((p) => (
              <div
                key={p.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video bg-black overflow-hidden relative">
                    <img
                      src={p.image_url}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded bg-black/60 text-amber-300">
                      {p.category}
                    </span>
                  </div>

                  <div className="p-4">
                    <span className="text-[11px] text-slate-400 block">{p.event_date}</span>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">
                      {p.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {p.description}
                    </p>
                    <span className="text-[11px] text-slate-400 mt-2 block">
                      Fotografer: {p.photographer}
                    </span>
                  </div>
                </div>

                <div className="p-4 pt-0 flex items-center justify-end gap-2 border-t border-slate-100 dark:border-slate-800 mt-2">
                  <button
                    onClick={() => openEditGallery(p)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
                  >
                    <Edit className="w-3.5 h-3.5 text-amber-500" />
                    <span>Ubah</span>
                  </button>

                  <button
                    onClick={() => {
                      if (confirm(`Hapus foto "${p.title}"?`)) {
                        onDeleteGalleryPhoto(p.id);
                      }
                    }}
                    className="p-1.5 text-slate-400 hover:text-rose-500 rounded transition-colors cursor-pointer"
                    title="Hapus Foto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. LAPORAN KEUANGAN KAS */}
      {/* ========================================================================= */}
      {activeTab === 'finances' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500 block">Total Pemasukan Kas</span>
                <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums mt-1 block">
                  {formatRupiah(totalIncome)}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-500 block">Total Pengeluaran Kas</span>
                <span className="text-2xl font-bold text-rose-600 dark:text-rose-400 font-mono tabular-nums mt-1 block">
                  {formatRupiah(totalExpense)}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600">
                <TrendingDown className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#0B192C] to-[#1E3A8A] text-white p-6 rounded-2xl shadow-md flex items-center justify-between">
              <div>
                <span className="text-xs text-amber-400 block font-semibold uppercase tracking-wider">
                  Saldo Kas Bersih Saat Ini
                </span>
                <span className="text-2xl sm:text-3xl font-bold text-white font-mono tabular-nums mt-1 block">
                  {formatRupiah(currentBalance)}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400">
                <Wallet className="w-6 h-6" />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Buku Transaksi Kas Pemuda GENARI
              </h3>
              <p className="text-xs text-slate-500">
                Admin dapat menambah transaksi pemasukan/pengeluaran, mengubah data transaksi, atau menghapus catatan kas.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => window.print()}
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-500" />
                <span>Cetak Laporan Kas</span>
              </button>

              <button
                onClick={openAddFinance}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Catat Transaksi Kas</span>
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-4">No. Bukti</th>
                    <th className="py-3 px-4">Tanggal</th>
                    <th className="py-3 px-4">Jenis</th>
                    <th className="py-3 px-4">Kategori</th>
                    <th className="py-3 px-4">Keterangan</th>
                    <th className="py-3 px-4 text-right">Nominal</th>
                    <th className="py-3 px-4">Pencatat</th>
                    <th className="py-3 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {finances.map((f) => (
                    <tr key={f.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-4 font-mono font-medium text-slate-500">
                        {f.receipt_number}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {f.date}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            f.type === 'income'
                              ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                              : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          {f.type === 'income' ? 'Masuk' : 'Keluar'}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                        {f.category}
                      </td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                        {f.description}
                      </td>
                      <td
                        className={`py-3 px-4 font-mono font-bold text-right tabular-nums ${
                          f.type === 'income'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {f.type === 'income' ? '+' : '-'} {formatRupiah(f.amount)}
                      </td>
                      <td className="py-3 px-4 text-slate-500">
                        {f.recorded_by}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openEditFinance(f)}
                            className="p-1.5 text-slate-500 hover:text-amber-500 rounded transition-colors"
                            title="Ubah Transaksi Kas"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Hapus transaksi kas "${f.description}"?`)) {
                                onDeleteFinance(f.id);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-500 rounded transition-colors"
                            title="Hapus Transaksi"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. BROADCAST & PONSEL */}
      {/* ========================================================================= */}
      {activeTab === 'broadcast' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                Siaran Warta & Notifikasi Langsung ke Ponsel Anggota
              </h3>
              <p className="text-xs text-slate-500">
                Kirim pengumuman cepat ke website dan bagikan langsung ke WhatsApp seluruh anggota pemuda.
              </p>
            </div>

            <button
              onClick={() => setShowBroadcastModal(true)}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer shadow-xs self-start"
            >
              <Megaphone className="w-4 h-4" />
              <span>Buat Warta / Siaran Baru</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {announcements.map((ann) => (
              <div
                key={ann.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-400">
                      {ann.category} · {ann.target_audience}
                    </span>
                    <span>{ann.date}</span>
                  </div>

                  <h4 className="font-bold text-base text-slate-900 dark:text-white">
                    {ann.title}
                  </h4>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed whitespace-pre-line">
                    {ann.content}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Oleh: {ann.author}</span>
                  <button
                    onClick={() => {
                      const msg = `*WARTA RESMI PEMUDA GENARI GMIT NASARET RIUMATA*\n\n📌 *${ann.title}*\n\n${ann.content}\n\n_Tanggal: ${ann.date}_\n_Oleh: ${ann.author}_\n\nSyalom & Tuhan Yesus Memberkati.`;
                      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs transition-colors cursor-pointer"
                  >
                    <MessageSquareShare className="w-3.5 h-3.5" />
                    <span>Kirim ke WhatsApp Ponsel</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. DATABASE SQL */}
      {/* ========================================================================= */}
      {activeTab === 'database' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                <Database className="w-5 h-5 text-amber-500" />
                <span>Skema Database SQL Relasional & Ekspor DDL</span>
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Database SQL relasional terintegrasi siap pakai untuk PostgreSQL / Google Cloud SQL / SQLite / MySQL.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const dump = DbStorageService.generateSqlDump();
                  navigator.clipboard.writeText(dump);
                  setCopiedSql(true);
                  setTimeout(() => setCopiedSql(false), 2000);
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedSql ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-500" />
                    <span>Salin SQL</span>
                  </>
                )}
              </button>

              <button
                onClick={() => DbStorageService.downloadSqlFile()}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Unduh File .SQL Lengkap</span>
              </button>
            </div>
          </div>

          <div className="bg-[#0B192C] text-amber-200/90 rounded-2xl p-5 border border-slate-800 font-mono text-xs overflow-x-auto max-h-[480px]">
            <pre className="leading-relaxed">
              {DbStorageService.generateSqlDump()}
            </pre>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: TAMBAH / UBAH ANGGOTA */}
      {/* ========================================================================= */}
      {memberModal.open && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-xl w-full rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-church-serif text-xl font-bold text-slate-900 dark:text-white">
                {memberModal.mode === 'add' ? 'Tambah Anggota Pemuda Baru' : 'Ubah Data Anggota'}
              </h3>
              <button
                onClick={() => setMemberModal({ open: false, mode: 'add' })}
                className="p-1.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              Data terintegrasi ke database relasional dan akun login anggota aktif.
            </p>

            <form onSubmit={handleSaveMember} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Kode Anggota</label>
                  <input
                    type="text"
                    required
                    value={memberFormData.member_code}
                    onChange={(e) => setMemberFormData({ ...memberFormData, member_code: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Peran Organisasi</label>
                  <select
                    value={memberFormData.role}
                    onChange={(e) => setMemberFormData({ ...memberFormData, role: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  >
                    <option value="anggota">Anggota Biasa</option>
                    <option value="pelayan">Pelayan Ibadah</option>
                    <option value="pengurus">Pengurus BPH</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  placeholder="Nama Lengkap Pemuda"
                  value={memberFormData.name}
                  onChange={(e) => setMemberFormData({ ...memberFormData, name: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">No. WhatsApp</label>
                  <input
                    type="text"
                    required
                    placeholder="081234567890"
                    value={memberFormData.phone}
                    onChange={(e) => setMemberFormData({ ...memberFormData, phone: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Rayon GMIT Nasaret</label>
                  <select
                    value={memberFormData.rayon}
                    onChange={(e) => setMemberFormData({ ...memberFormData, rayon: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  >
                    <option value="Rayon 1 (Bethel)">Rayon 1 (Bethel)</option>
                    <option value="Rayon 2 (Nasaret Pusat)">Rayon 2 (Nasaret Pusat)</option>
                    <option value="Rayon 3 (Sion)">Rayon 3 (Sion)</option>
                    <option value="Rayon 4 (Maranatha)">Rayon 4 (Maranatha)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Talenta & Minat Pelayanan</label>
                <input
                  type="text"
                  placeholder="Contoh: Liturgos, Pemusik Keyboard, Singer, Multimedia"
                  value={memberFormData.talents}
                  onChange={(e) => setMemberFormData({ ...memberFormData, talents: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Status Keanggotaan</label>
                  <select
                    value={memberFormData.status}
                    onChange={(e) => setMemberFormData({ ...memberFormData, status: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Alumni / Pindah">Alumni / Pindah</option>
                    <option value="Simpatisan">Simpatisan</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Password Login</label>
                  <input
                    type="text"
                    required
                    value={memberFormData.password}
                    onChange={(e) => setMemberFormData({ ...memberFormData, password: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setMemberModal({ open: false, mode: 'add' })}
                  className="px-4 py-2 rounded-lg border text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold"
                >
                  {memberModal.mode === 'add' ? 'Simpan Anggota' : 'Perbarui Anggota'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: TAMBAH / UBAH JADWAL IBADAH */}
      {/* ========================================================================= */}
      {serviceModal.open && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-xl w-full rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-church-serif text-xl font-bold text-slate-900 dark:text-white">
                {serviceModal.mode === 'add' ? 'Tambah Jadwal Ibadah Baru' : 'Ubah Jadwal Ibadah'}
              </h3>
              <button
                onClick={() => setServiceModal({ open: false, mode: 'add' })}
                className="p-1.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-4 text-xs mt-4">
              <div>
                <label className="block font-semibold mb-1">Judul Kebaktian / Ibadah</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ibadah Pemuda Minggu (Praise & Fellowship)"
                  value={serviceFormData.title}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Jenis Ibadah</label>
                  <select
                    value={serviceFormData.service_type}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, service_type: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  >
                    <option value="Ibadah Pemuda Minggu">Ibadah Pemuda Minggu</option>
                    <option value="Ibadah Rayon / Rumah Tangga">Ibadah Rayon / Rumah Tangga</option>
                    <option value="Ibadah Padang">Ibadah Padang</option>
                    <option value="Perayaan Hari Raya Gerejawi">Perayaan Hari Raya Gerejawi</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Tanggal & Waktu</label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      required
                      value={serviceFormData.date}
                      onChange={(e) => setServiceFormData({ ...serviceFormData, date: e.target.value })}
                      className="w-full p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      placeholder="17:00 WITA"
                      value={serviceFormData.time}
                      onChange={(e) => setServiceFormData({ ...serviceFormData, time: e.target.value })}
                      className="w-28 p-2 bg-slate-50 dark:bg-slate-800 border rounded-lg font-mono"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Tempat / Lokasi</label>
                <input
                  type="text"
                  required
                  placeholder="Gedung Gereja GMIT Nasaret Riumata / Rumah Keluarga..."
                  value={serviceFormData.location}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, location: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Tema Ibadah</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Berakar dan Berbuah di Dalam Kristus"
                    value={serviceFormData.theme}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, theme: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Nas Pembimbing Alkitab</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Kolose 2:6-7"
                    value={serviceFormData.scripture_verse}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, scripture_verse: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Pelayan Firman (Khotbah)</label>
                  <input
                    type="text"
                    required
                    placeholder="Pdt. Mariana Henuk, S.Th"
                    value={serviceFormData.preacher}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, preacher: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Liturgos Utama</label>
                  <input
                    type="text"
                    placeholder="Debora Kase, S.Pd"
                    value={serviceFormData.liturgy_leader}
                    onChange={(e) => setServiceFormData({ ...serviceFormData, liturgy_leader: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Catatan / Dresscode</label>
                <input
                  type="text"
                  placeholder="Dresscode rapi, tenun Timor, gladi resik 45 menit sebelum ibadah..."
                  value={serviceFormData.notes}
                  onChange={(e) => setServiceFormData({ ...serviceFormData, notes: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setServiceModal({ open: false, mode: 'add' })}
                  className="px-4 py-2 rounded-lg border text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold"
                >
                  {serviceModal.mode === 'add' ? 'Simpan Jadwal Ibadah' : 'Perbarui Jadwal Ibadah'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2B: ATUR SIAPA SAJA YANG BERTUGAS DALAM IBADAH (ROSTER MANAGER) */}
      {/* ========================================================================= */}
      {rosterModalService && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-2xl w-full rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                  Pengaturan Petugas Pelayanan Liturgi
                </span>
                <h3 className="font-church-serif text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {rosterModalService.title}
                </h3>
                <span className="text-xs text-slate-500">
                  {rosterModalService.date} · {rosterModalService.time}
                </span>
              </div>
              <button
                onClick={() => setRosterModalService(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Existing Rosters in this Service */}
            <div className="mt-5 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Daftar Petugas Saat Ini ({rosterModalService.roster.length}):
              </h4>

              {rosterModalService.roster.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  Belum ada petugas yang ditugaskan pada ibadah ini.
                </div>
              ) : (
                rosterModalService.roster.map((r) => (
                  <div
                    key={r.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-400 block uppercase">
                        {r.role_name}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                        {r.member_name}
                      </span>
                      {r.notes && (
                        <span className="text-slate-500 block text-[11px] mt-0.5">
                          Catatan: {r.notes}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => handleDeleteRosterAssignment(r.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                      title="Hapus Petugas Ini"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Form to Add New Duty Assignment */}
            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
                + Tambah Penugasan Petugas Baru ke Ibadah Ini
              </h4>

              <form onSubmit={handleAddRosterToService} className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Peran Pelayanan</label>
                    <select
                      value={newRosterAssignment.role_name}
                      onChange={(e) => setNewRosterAssignment({ ...newRosterAssignment, role_name: e.target.value as any })}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-semibold"
                    >
                      <option value="Pelayan Firman (Khotbah)">Pelayan Firman (Khotbah)</option>
                      <option value="Liturgos">Liturgos</option>
                      <option value="Pemain Musik / Keyboard">Pemain Musik / Keyboard</option>
                      <option value="Singer / Pemandu Lagu">Singer / Pemandu Lagu</option>
                      <option value="Kolektan">Kolektan</option>
                      <option value="Multimedia / Sound">Multimedia / Sound</option>
                      <option value="Penerima Tamu">Penerima Tamu</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Pilih dari Anggota</label>
                    <select
                      onChange={(e) => {
                        const m = members.find((mem) => mem.id === e.target.value);
                        if (m) {
                          setNewRosterAssignment({
                            ...newRosterAssignment,
                            member_id: m.id,
                            member_name: m.name,
                          });
                        }
                      }}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    >
                      <option value="">-- Pilih Anggota Terdaftar --</option>
                      {members.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.rayon})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Nama Petugas (atau ketik manual)</label>
                    <input
                      type="text"
                      required
                      placeholder="Nama Lengkap Petugas"
                      value={newRosterAssignment.member_name}
                      onChange={(e) => setNewRosterAssignment({ ...newRosterAssignment, member_name: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Catatan Tugas Khusus</label>
                    <input
                      type="text"
                      placeholder="Contoh: Gladi jam 16:00, pimpin pujian..."
                      value={newRosterAssignment.notes}
                      onChange={(e) => setNewRosterAssignment({ ...newRosterAssignment, notes: e.target.value })}
                      className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold"
                  >
                    Tambahkan Petugas Ini
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: TAMBAH / UBAH BAHAN KHOTBAH */}
      {/* ========================================================================= */}
      {sermonModal.open && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-xl w-full rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-church-serif text-xl font-bold text-slate-900 dark:text-white">
                {sermonModal.mode === 'add' ? 'Tambah Bahan Khotbah / Dokumen Baru' : 'Ubah Bahan Khotbah / Dokumen'}
              </h3>
              <button
                onClick={() => setSermonModal({ open: false, mode: 'add' })}
                className="p-1.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSermon} className="space-y-4 text-xs mt-4">
              <div>
                <label className="block font-semibold mb-1">Judul Dokumen / Khotbah</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Tata Ibadah Pemuda Minggu GMIT: Berakar dan Berbuah"
                  value={sermonFormData.title}
                  onChange={(e) => setSermonFormData({ ...sermonFormData, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Kategori Dokumen</label>
                  <select
                    value={sermonFormData.category}
                    onChange={(e) => setSermonFormData({ ...sermonFormData, category: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  >
                    <option value="Bahan Khotbah">Bahan Khotbah</option>
                    <option value="Tata Ibadah GMIT">Tata Ibadah GMIT</option>
                    <option value="Renungan Pemuda">Renungan Pemuda</option>
                    <option value="Warta & Dokumen">Warta & Dokumen</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Tanggal Dokumen</label>
                  <input
                    type="date"
                    required
                    value={sermonFormData.date}
                    onChange={(e) => setSermonFormData({ ...sermonFormData, date: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Pelayan / Penulis</label>
                  <input
                    type="text"
                    required
                    placeholder="Pdt. Mariana Henuk, S.Th"
                    value={sermonFormData.preacher}
                    onChange={(e) => setSermonFormData({ ...sermonFormData, preacher: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Nas Alkitab</label>
                  <input
                    type="text"
                    placeholder="Contoh: Kolose 2:6-7"
                    value={sermonFormData.scripture}
                    onChange={(e) => setSermonFormData({ ...sermonFormData, scripture: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Ringkasan Materi</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Ringkasan singkat isi khotbah atau tata ibadah..."
                  value={sermonFormData.summary}
                  onChange={(e) => setSermonFormData({ ...sermonFormData, summary: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Naskah Teks Lengkap / Tata Liturgi</label>
                <textarea
                  rows={5}
                  placeholder="Isi teks lengkap naskah khotbah atau tata liturgi ibadah..."
                  value={sermonFormData.content}
                  onChange={(e) => setSermonFormData({ ...sermonFormData, content: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-mono text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setSermonModal({ open: false, mode: 'add' })}
                  className="px-4 py-2 rounded-lg border text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold"
                >
                  {sermonModal.mode === 'add' ? 'Simpan Bahan Khotbah' : 'Perbarui Dokumen'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: TAMBAH / UBAH GALERI FOTO */}
      {/* ========================================================================= */}
      {galleryModal.open && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-xl w-full rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-church-serif text-xl font-bold text-slate-900 dark:text-white">
                {galleryModal.mode === 'add' ? 'Tambah Foto Dokumentasi Kegiatan' : 'Ubah Foto Dokumentasi'}
              </h3>
              <button
                onClick={() => setGalleryModal({ open: false, mode: 'add' })}
                className="p-1.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGallery} className="space-y-4 text-xs mt-4">
              <div>
                <label className="block font-semibold mb-1">Judul Foto / Momen</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ibadah Padang & Persekutuan Pemuda di Hutan Wisata"
                  value={galleryFormData.title}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Kategori Kegiatan</label>
                  <select
                    value={galleryFormData.category}
                    onChange={(e) => setGalleryFormData({ ...galleryFormData, category: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  >
                    <option value="Ibadah & Pujian">Ibadah & Pujian</option>
                    <option value="Retreat & Camp">Camp & Retreat</option>
                    <option value="Bakti Sosial">Bakti Sosial</option>
                    <option value="Latihan & Kreativitas">Latihan & Kreativitas</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Tanggal Kegiatan</label>
                  <input
                    type="date"
                    required
                    value={galleryFormData.event_date}
                    onChange={(e) => setGalleryFormData({ ...galleryFormData, event_date: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Pilih Asset Foto</label>
                <select
                  value={galleryFormData.image_url}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, image_url: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-mono"
                >
                  <option value="/src/assets/images/hero_pemuda_genari_worship_1794290186699.jpg">
                    Praise & Worship Altar GMIT Nasaret
                  </option>
                  <option value="/src/assets/images/youth_camp_fellowship_1794290186168.jpg">
                    Camp Kebersamaan & Penelaahan Alkitab
                  </option>
                  <option value="/src/assets/images/youth_music_praise_1794290186339.jpg">
                    Gladi Tim Akustik & Pemain Musik Gereja
                  </option>
                  <option value="/src/assets/images/youth_social_action_1794290186229.jpg">
                    Bakti Sosial & Penghijauan Lingkungan Riumata
                  </option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Deskripsi Momen</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Keterangan singkat mengenai kebersamaan dan makna momen ini..."
                  value={galleryFormData.description}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, description: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Fotografer / Dokumentasi Oleh</label>
                <input
                  type="text"
                  required
                  placeholder="Samuel Saunoah / Tim Dokumentasi"
                  value={galleryFormData.photographer}
                  onChange={(e) => setGalleryFormData({ ...galleryFormData, photographer: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setGalleryModal({ open: false, mode: 'add' })}
                  className="px-4 py-2 rounded-lg border text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold"
                >
                  {galleryModal.mode === 'add' ? 'Simpan Foto Galeri' : 'Perbarui Foto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 5: TAMBAH / UBAH TRANSAKSI KEUANGAN */}
      {/* ========================================================================= */}
      {financeModal.open && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-church-serif text-xl font-bold text-slate-900 dark:text-white">
                {financeModal.mode === 'add' ? 'Pencatatan Kas Keuangan Baru' : 'Ubah Transaksi Kas'}
              </h3>
              <button
                onClick={() => setFinanceModal({ open: false, mode: 'add' })}
                className="p-1.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFinance} className="space-y-4 text-xs mt-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Jenis Transaksi</label>
                  <select
                    value={financeFormData.type}
                    onChange={(e) => setFinanceFormData({ ...financeFormData, type: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-bold"
                  >
                    <option value="income">🟢 Pemasukan (Kas Masuk)</option>
                    <option value="expense">🔴 Pengeluaran (Kas Keluar)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Tanggal</label>
                  <input
                    type="date"
                    required
                    value={financeFormData.date}
                    onChange={(e) => setFinanceFormData({ ...financeFormData, date: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Kategori</label>
                <select
                  value={financeFormData.category}
                  onChange={(e) => setFinanceFormData({ ...financeFormData, category: e.target.value as any })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                >
                  <option value="Kolekte Ibadah">Kolekte Ibadah</option>
                  <option value="Iuran Bulanan">Iuran Bulanan Anggota</option>
                  <option value="Usaha Dana / Bazar">Usaha Dana / Bazar Kue</option>
                  <option value="Donasi / Sponsor">Donasi / Sponsor</option>
                  <option value="Operasional & Konsumsi">Operasional & Konsumsi Latihan</option>
                  <option value="Perlengkapan Ibadah">Perlengkapan Ibadah & Sound</option>
                  <option value="Diakonia / Sosial">Diakonia / Sosial Anggota</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Jumlah Nominal (Rupiah)</label>
                <input
                  type="number"
                  required
                  placeholder="Contoh: 500000"
                  value={financeFormData.amount}
                  onChange={(e) => setFinanceFormData({ ...financeFormData, amount: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-mono text-base font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Keterangan Transaksi</label>
                <input
                  type="text"
                  required
                  placeholder="Kolekte ibadah pemuda minggu..."
                  value={financeFormData.description}
                  onChange={(e) => setFinanceFormData({ ...financeFormData, description: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setFinanceModal({ open: false, mode: 'add' })}
                  className="px-4 py-2 rounded-lg border text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold"
                >
                  {financeModal.mode === 'add' ? 'Simpan Transaksi Kas' : 'Perbarui Transaksi'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 6: BUAT BROADCAST WARTA */}
      {/* ========================================================================= */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-church-serif text-xl font-bold text-slate-900 dark:text-white">
                Kirim Siaran Warta ke Ponsel Jemaat
              </h3>
              <button
                onClick={() => setShowBroadcastModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBroadcast} className="space-y-4 text-xs mt-4">
              <div>
                <label className="block font-semibold mb-1">Judul Pengumuman</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Gladi Resik Petugas Ibadah Minggu"
                  value={broadcastFormData.title}
                  onChange={(e) => setBroadcastFormData({ ...broadcastFormData, title: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Kategori</label>
                  <select
                    value={broadcastFormData.category}
                    onChange={(e) => setBroadcastFormData({ ...broadcastFormData, category: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  >
                    <option value="Mendesak">Mendesak / Prioritas</option>
                    <option value="Ibadah">Ibadah & Liturgi</option>
                    <option value="Pengurus">Pengurus & Rapat</option>
                    <option value="Umum">Umum</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Target Anggota</label>
                  <select
                    value={broadcastFormData.target_audience}
                    onChange={(e) => setBroadcastFormData({ ...broadcastFormData, target_audience: e.target.value as any })}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                  >
                    <option value="Semua Anggota">Semua Anggota</option>
                    <option value="Pelayan Ibadah">Pelayan Ibadah</option>
                    <option value="Hanya Pengurus">Hanya Pengurus</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Isi Berita / Warta</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tuliskan isi pengumuman secara rinci..."
                  value={broadcastFormData.content}
                  onChange={(e) => setBroadcastFormData({ ...broadcastFormData, content: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-lg"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowBroadcastModal(false)}
                  className="px-4 py-2 rounded-lg border text-slate-600 hover:bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5"
                >
                  <MessageSquareShare className="w-4 h-4" />
                  <span>Publikasikan & Buka WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
