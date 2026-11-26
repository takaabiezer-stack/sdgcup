/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Member,
  WorshipService,
  SermonDocument,
  CalendarEvent,
  Announcement,
  FinancialTransaction,
  GalleryPhoto,
  NotificationItem,
} from '../types';
import {
  initialMembers,
  initialServices,
  initialSermons,
  initialEvents,
  initialAnnouncements,
  initialFinances,
  initialGallery,
  initialNotifications,
} from '../db/initialData';

const STORAGE_KEYS = {
  MEMBERS: 'pemuda_genari_members_v1',
  SERVICES: 'pemuda_genari_services_v1',
  SERMONS: 'pemuda_genari_sermons_v1',
  EVENTS: 'pemuda_genari_events_v1',
  ANNOUNCEMENTS: 'pemuda_genari_announcements_v1',
  FINANCES: 'pemuda_genari_finances_v1',
  GALLERY: 'pemuda_genari_gallery_v1',
  NOTIFICATIONS: 'pemuda_genari_notifications_v1',
  CURRENT_USER: 'pemuda_genari_current_user_v1',
};

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Error loading key from storage:', key, e);
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Error saving key to storage:', key, e);
  }
}

export class DbStorageService {
  // Members
  static getMembers(): Member[] {
    return loadFromStorage<Member[]>(STORAGE_KEYS.MEMBERS, initialMembers);
  }

  static getMemberById(id: string): Member | undefined {
    return this.getMembers().find((m) => m.id === id);
  }

  static addMember(member: Omit<Member, 'id'>): Member {
    const members = this.getMembers();
    const newMember: Member = {
      ...member,
      id: `m-${Date.now()}`,
    };
    members.unshift(newMember);
    saveToStorage(STORAGE_KEYS.MEMBERS, members);
    return newMember;
  }

  static updateMember(updated: Member): void {
    const members = this.getMembers().map((m) =>
      m.id === updated.id ? updated : m
    );
    saveToStorage(STORAGE_KEYS.MEMBERS, members);
  }

  static deleteMember(id: string): void {
    const members = this.getMembers().filter((m) => m.id !== id);
    saveToStorage(STORAGE_KEYS.MEMBERS, members);
  }

  // Worship Services & Rosters
  static getServices(): WorshipService[] {
    return loadFromStorage<WorshipService[]>(STORAGE_KEYS.SERVICES, initialServices);
  }

  static addService(service: Omit<WorshipService, 'id'>): WorshipService {
    const services = this.getServices();
    const newService: WorshipService = {
      ...service,
      id: `srv-${Date.now()}`,
    };
    services.unshift(newService);
    saveToStorage(STORAGE_KEYS.SERVICES, services);
    return newService;
  }

  static updateService(updated: WorshipService): void {
    const services = this.getServices().map((s) =>
      s.id === updated.id ? updated : s
    );
    saveToStorage(STORAGE_KEYS.SERVICES, services);
  }

  static deleteService(id: string): void {
    const services = this.getServices().filter((s) => s.id !== id);
    saveToStorage(STORAGE_KEYS.SERVICES, services);
  }

  // Sermons & Documents
  static getSermons(): SermonDocument[] {
    return loadFromStorage<SermonDocument[]>(STORAGE_KEYS.SERMONS, initialSermons);
  }

  static addSermon(sermon: Omit<SermonDocument, 'id' | 'download_count'>): SermonDocument {
    const sermons = this.getSermons();
    const newSermon: SermonDocument = {
      ...sermon,
      id: `doc-${Date.now()}`,
      download_count: 0,
    };
    sermons.unshift(newSermon);
    saveToStorage(STORAGE_KEYS.SERMONS, sermons);
    return newSermon;
  }

  static updateSermon(updated: SermonDocument): void {
    const sermons = this.getSermons().map((doc) =>
      doc.id === updated.id ? updated : doc
    );
    saveToStorage(STORAGE_KEYS.SERMONS, sermons);
  }

  static deleteSermon(id: string): void {
    const sermons = this.getSermons().filter((doc) => doc.id !== id);
    saveToStorage(STORAGE_KEYS.SERMONS, sermons);
  }

  static incrementDownload(id: string): void {
    const sermons = this.getSermons().map((doc) =>
      doc.id === id ? { ...doc, download_count: doc.download_count + 1 } : doc
    );
    saveToStorage(STORAGE_KEYS.SERMONS, sermons);
  }

  // Calendar Events
  static getEvents(): CalendarEvent[] {
    return loadFromStorage<CalendarEvent[]>(STORAGE_KEYS.EVENTS, initialEvents);
  }

  static addEvent(event: Omit<CalendarEvent, 'id'>): CalendarEvent {
    const events = this.getEvents();
    const newEvent: CalendarEvent = {
      ...event,
      id: `evt-${Date.now()}`,
    };
    events.unshift(newEvent);
    saveToStorage(STORAGE_KEYS.EVENTS, events);
    return newEvent;
  }

  // Announcements
  static getAnnouncements(): Announcement[] {
    return loadFromStorage<Announcement[]>(STORAGE_KEYS.ANNOUNCEMENTS, initialAnnouncements);
  }

  static addAnnouncement(announcement: Omit<Announcement, 'id'>): Announcement {
    const announcements = this.getAnnouncements();
    const newAnnouncement: Announcement = {
      ...announcement,
      id: `ann-${Date.now()}`,
    };
    announcements.unshift(newAnnouncement);
    saveToStorage(STORAGE_KEYS.ANNOUNCEMENTS, announcements);
    return newAnnouncement;
  }

  static markBroadcastSent(id: string): void {
    const announcements = this.getAnnouncements().map((a) =>
      a.id === id ? { ...a, phone_broadcast_sent: true } : a
    );
    saveToStorage(STORAGE_KEYS.ANNOUNCEMENTS, announcements);
  }

  // Finances
  static getFinances(): FinancialTransaction[] {
    return loadFromStorage<FinancialTransaction[]>(STORAGE_KEYS.FINANCES, initialFinances);
  }

  static addFinance(tx: Omit<FinancialTransaction, 'id'>): FinancialTransaction {
    const finances = this.getFinances();
    const newTx: FinancialTransaction = {
      ...tx,
      id: `fin-${Date.now()}`,
    };
    finances.unshift(newTx);
    saveToStorage(STORAGE_KEYS.FINANCES, finances);
    return newTx;
  }

  static updateFinance(updated: FinancialTransaction): void {
    const finances = this.getFinances().map((f) =>
      f.id === updated.id ? updated : f
    );
    saveToStorage(STORAGE_KEYS.FINANCES, finances);
  }

  static deleteFinance(id: string): void {
    const finances = this.getFinances().filter((f) => f.id !== id);
    saveToStorage(STORAGE_KEYS.FINANCES, finances);
  }

  // Gallery
  static getGallery(): GalleryPhoto[] {
    return loadFromStorage<GalleryPhoto[]>(STORAGE_KEYS.GALLERY, initialGallery);
  }

  static addGalleryPhoto(photo: Omit<GalleryPhoto, 'id'>): GalleryPhoto {
    const gallery = this.getGallery();
    const newPhoto: GalleryPhoto = {
      ...photo,
      id: `gal-${Date.now()}`,
    };
    gallery.unshift(newPhoto);
    saveToStorage(STORAGE_KEYS.GALLERY, gallery);
    return newPhoto;
  }

  static updateGalleryPhoto(updated: GalleryPhoto): void {
    const gallery = this.getGallery().map((p) =>
      p.id === updated.id ? updated : p
    );
    saveToStorage(STORAGE_KEYS.GALLERY, gallery);
  }

  static deleteGalleryPhoto(id: string): void {
    const gallery = this.getGallery().filter((p) => p.id !== id);
    saveToStorage(STORAGE_KEYS.GALLERY, gallery);
  }

  // Notifications
  static getNotifications(): NotificationItem[] {
    return loadFromStorage<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
  }

  static markNotificationRead(id: string): void {
    const notifications = this.getNotifications().map((n) =>
      n.id === id ? { ...n, is_read: true } : n
    );
    saveToStorage(STORAGE_KEYS.NOTIFICATIONS, notifications);
  }

  // Current Auth Session
  static getCurrentUser(): Member | null {
    return loadFromStorage<Member | null>(STORAGE_KEYS.CURRENT_USER, null);
  }

  static setCurrentUser(member: Member | null): void {
    saveToStorage(STORAGE_KEYS.CURRENT_USER, member);
  }

  // Generate Complete SQL Schema and INSERT Dump
  static generateSqlDump(): string {
    const members = this.getMembers();
    const services = this.getServices();
    const sermons = this.getSermons();
    const events = this.getEvents();
    const announcements = this.getAnnouncements();
    const finances = this.getFinances();
    const gallery = this.getGallery();

    let sql = `-- =========================================================================\n`;
    sql += `-- DATABASE EXPORT: PEMUDA GENARI - GMIT NASARET RIUMATA\n`;
    sql += `-- Generated on: ${new Date().toISOString()}\n`;
    sql += `-- Ready for: PostgreSQL, Google Cloud SQL, MySQL, SQLite\n`;
    sql += `-- =========================================================================\n\n`;

    sql += `-- 1. TABLE STRUCTURES (DDL)\n`;
    sql += `CREATE TABLE IF NOT EXISTS members (\n`;
    sql += `    id VARCHAR(36) PRIMARY KEY,\n`;
    sql += `    member_code VARCHAR(20) UNIQUE NOT NULL,\n`;
    sql += `    name VARCHAR(120) NOT NULL,\n`;
    sql += `    phone VARCHAR(30) NOT NULL,\n`;
    sql += `    email VARCHAR(100),\n`;
    sql += `    rayon VARCHAR(50) NOT NULL,\n`;
    sql += `    role VARCHAR(20) NOT NULL DEFAULT 'anggota',\n`;
    sql += `    talents TEXT,\n`;
    sql += `    birth_date DATE,\n`;
    sql += `    gender VARCHAR(20),\n`;
    sql += `    address TEXT,\n`;
    sql += `    joined_year INT DEFAULT 2024,\n`;
    sql += `    status VARCHAR(30) DEFAULT 'Aktif',\n`;
    sql += `    avatar_url TEXT,\n`;
    sql += `    bio TEXT,\n`;
    sql += `    password_hash VARCHAR(255) NOT NULL,\n`;
    sql += `    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n`;
    sql += `);\n\n`;

    sql += `CREATE TABLE IF NOT EXISTS worship_services (\n`;
    sql += `    id VARCHAR(36) PRIMARY KEY,\n`;
    sql += `    title VARCHAR(150) NOT NULL,\n`;
    sql += `    service_type VARCHAR(80) NOT NULL,\n`;
    sql += `    service_date DATE NOT NULL,\n`;
    sql += `    service_time VARCHAR(10) NOT NULL,\n`;
    sql += `    location VARCHAR(150) NOT NULL,\n`;
    sql += `    theme VARCHAR(255) NOT NULL,\n`;
    sql += `    scripture_verse VARCHAR(150) NOT NULL,\n`;
    sql += `    preacher VARCHAR(120) NOT NULL,\n`;
    sql += `    liturgy_leader VARCHAR(120),\n`;
    sql += `    music_team VARCHAR(150),\n`;
    sql += `    notes TEXT\n`;
    sql += `);\n\n`;

    sql += `CREATE TABLE IF NOT EXISTS service_rosters (\n`;
    sql += `    id VARCHAR(36) PRIMARY KEY,\n`;
    sql += `    service_id VARCHAR(36) NOT NULL,\n`;
    sql += `    role_name VARCHAR(100) NOT NULL,\n`;
    sql += `    member_id VARCHAR(36),\n`;
    sql += `    member_name VARCHAR(120) NOT NULL,\n`;
    sql += `    notes VARCHAR(255)\n`;
    sql += `);\n\n`;

    sql += `CREATE TABLE IF NOT EXISTS financial_transactions (\n`;
    sql += `    id VARCHAR(36) PRIMARY KEY,\n`;
    sql += `    transaction_date DATE NOT NULL,\n`;
    sql += `    transaction_type VARCHAR(10) NOT NULL,\n`;
    sql += `    category VARCHAR(80) NOT NULL,\n`;
    sql += `    amount DECIMAL(15, 2) NOT NULL,\n`;
    sql += `    description TEXT NOT NULL,\n`;
    sql += `    receipt_number VARCHAR(50),\n`;
    sql += `    recorded_by VARCHAR(100) NOT NULL\n`;
    sql += `);\n\n`;

    sql += `-- 2. DATA INSERTS (DML)\n\n`;

    // Members insert
    sql += `-- INSERT MEMBERS (${members.length} records)\n`;
    members.forEach((m) => {
      const escapedBio = (m.bio || '').replace(/'/g, "''");
      const escapedAddress = (m.address || '').replace(/'/g, "''");
      const talentsStr = (m.talents || []).join(', ').replace(/'/g, "''");
      sql += `INSERT INTO members (id, member_code, name, phone, email, rayon, role, talents, birth_date, gender, address, joined_year, status, bio, password_hash) VALUES `;
      sql += `('${m.id}', '${m.member_code}', '${m.name.replace(/'/g, "''")}', '${m.phone}', '${m.email}', '${m.rayon}', '${m.role}', '${talentsStr}', '${m.birth_date}', '${m.gender}', '${escapedAddress}', ${m.joined_year}, '${m.status}', '${escapedBio}', '${m.password || 'pemuda123'}') ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name;\n`;
    });
    sql += `\n`;

    // Services & Rosters insert
    sql += `-- INSERT WORSHIP SERVICES & ROSTERS (${services.length} records)\n`;
    services.forEach((s) => {
      sql += `INSERT INTO worship_services (id, title, service_type, service_date, service_time, location, theme, scripture_verse, preacher, liturgy_leader, music_team, notes) VALUES `;
      sql += `('${s.id}', '${s.title.replace(/'/g, "''")}', '${s.service_type}', '${s.date}', '${s.time}', '${s.location.replace(/'/g, "''")}', '${s.theme.replace(/'/g, "''")}', '${s.scripture_verse.replace(/'/g, "''")}', '${s.preacher.replace(/'/g, "''")}', '${(s.liturgy_leader || '').replace(/'/g, "''")}', '${(s.music_team || '').replace(/'/g, "''")}', '${(s.notes || '').replace(/'/g, "''")}') ON CONFLICT (id) DO NOTHING;\n`;

      s.roster.forEach((r) => {
        sql += `INSERT INTO service_rosters (id, service_id, role_name, member_id, member_name, notes) VALUES `;
        sql += `('${r.id}', '${s.id}', '${r.role_name}', ${r.member_id ? `'${r.member_id}'` : 'NULL'}, '${r.member_name.replace(/'/g, "''")}', '${(r.notes || '').replace(/'/g, "''")}');\n`;
      });
    });
    sql += `\n`;

    // Financials insert
    sql += `-- INSERT FINANCIAL TRANSACTIONS (${finances.length} records)\n`;
    finances.forEach((f) => {
      sql += `INSERT INTO financial_transactions (id, transaction_date, transaction_type, category, amount, description, receipt_number, recorded_by) VALUES `;
      sql += `('${f.id}', '${f.date}', '${f.type}', '${f.category}', ${f.amount}, '${f.description.replace(/'/g, "''")}', '${f.receipt_number}', '${f.recorded_by.replace(/'/g, "''")}');\n`;
    });
    sql += `\n`;

    sql += `-- END OF DUMP\n`;
    return sql;
  }

  // Trigger file download of .sql dump
  static downloadSqlFile(): void {
    const dump = this.generateSqlDump();
    const blob = new Blob([dump], { type: 'text/sql;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `pemuda_genari_database_${new Date().toISOString().slice(0, 10)}.sql`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  // Reset to default sample data if requested
  static resetToDefaults(): void {
    saveToStorage(STORAGE_KEYS.MEMBERS, initialMembers);
    saveToStorage(STORAGE_KEYS.SERVICES, initialServices);
    saveToStorage(STORAGE_KEYS.SERMONS, initialSermons);
    saveToStorage(STORAGE_KEYS.EVENTS, initialEvents);
    saveToStorage(STORAGE_KEYS.ANNOUNCEMENTS, initialAnnouncements);
    saveToStorage(STORAGE_KEYS.FINANCES, initialFinances);
    saveToStorage(STORAGE_KEYS.GALLERY, initialGallery);
    saveToStorage(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
  }
}
