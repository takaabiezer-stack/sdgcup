-- =========================================================================
-- DATABASE SCHEMA: PEMUDA GENARI - GMIT NASARET RIUMATA
-- Kompatibel dengan: PostgreSQL / Google Cloud SQL / SQLite / MySQL
-- Dibuat khusus untuk tata kelola data jemaat, pelayanan, dan keuangan pemuda
-- =========================================================================

-- 1. TABEL ANGGOTA PEMUDA (MEMBERS)
CREATE TABLE IF NOT EXISTS members (
    id VARCHAR(36) PRIMARY KEY,
    member_code VARCHAR(20) UNIQUE NOT NULL, -- Contoh: GNR-001
    name VARCHAR(120) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(100),
    rayon VARCHAR(50) NOT NULL,              -- Rayon 1, 2, 3, 4
    role VARCHAR(20) NOT NULL DEFAULT 'anggota', -- admin, pengurus, pelayan, anggota
    talents TEXT,                            -- Format JSON array / CSV (Pemusik, Liturgos, Singer)
    birth_date DATE,
    gender VARCHAR(20),                      -- Laki-laki / Perempuan
    address TEXT,
    joined_year INT DEFAULT 2024,
    status VARCHAR(30) DEFAULT 'Aktif',      -- Aktif, Alumni / Pindah, Simpatisan
    avatar_url TEXT,
    bio TEXT,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_members_code ON members(member_code);
CREATE INDEX IF NOT EXISTS idx_members_rayon ON members(rayon);
CREATE INDEX IF NOT EXISTS idx_members_role ON members(role);

-- 2. TABEL JADWAL IBADAH (WORSHIP_SERVICES)
CREATE TABLE IF NOT EXISTS worship_services (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    service_type VARCHAR(80) NOT NULL,       -- Ibadah Pemuda Minggu, Ibadah Rayon, Ibadah Padang
    service_date DATE NOT NULL,
    service_time VARCHAR(10) NOT NULL,       -- Contoh: '17:00'
    location VARCHAR(150) NOT NULL,          -- Gedung GMIT Nasaret Riumata / Rumah Jemaat
    theme VARCHAR(255) NOT NULL,
    scripture_verse VARCHAR(150) NOT NULL,   -- Contoh: 'Mazmur 119:9-11'
    preacher VARCHAR(120) NOT NULL,
    liturgy_leader VARCHAR(120),
    music_team VARCHAR(150),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_services_date ON worship_services(service_date);

-- 3. TABEL PENUGASAN PELAYAN IBADAH (SERVICE_ROSTERS)
CREATE TABLE IF NOT EXISTS service_rosters (
    id VARCHAR(36) PRIMARY KEY,
    service_id VARCHAR(36) NOT NULL REFERENCES worship_services(id) ON DELETE CASCADE,
    role_name VARCHAR(100) NOT NULL,         -- Pelayan Firman, Liturgos, Pemusik, Singer, Kolektan, Multimedia
    member_id VARCHAR(36) REFERENCES members(id) ON DELETE SET NULL,
    member_name VARCHAR(120) NOT NULL,
    notes VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_rosters_service ON service_rosters(service_id);
CREATE INDEX IF NOT EXISTS idx_rosters_member ON service_rosters(member_id);

-- 4. TABEL BAHAN KHOTBAH & DOKUMEN IBADAH (SERMONS_DOCUMENTS)
CREATE TABLE IF NOT EXISTS sermons_documents (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    preacher VARCHAR(120),
    doc_date DATE NOT NULL,
    category VARCHAR(50) NOT NULL,           -- Bahan Khotbah, Tata Ibadah GMIT, Renungan Pemuda, Warta & Dokumen
    scripture VARCHAR(150),
    summary TEXT,
    content TEXT,
    file_name VARCHAR(200),
    file_size VARCHAR(50),
    download_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_docs_category ON sermons_documents(category);

-- 5. TABEL KALENDER AGENDA & PROGRAM KERJA (CALENDAR_EVENTS)
CREATE TABLE IF NOT EXISTS calendar_events (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    event_date DATE NOT NULL,
    start_time VARCHAR(10) NOT NULL,
    end_time VARCHAR(10),
    location VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,           -- Ibadah, Latihan Musik, Rapat Pengurus, Bakti Sosial, Hari Raya
    description TEXT,
    is_routine BOOLEAN DEFAULT FALSE,
    coordinator VARCHAR(120),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_events_date ON calendar_events(event_date);

-- 6. TABEL PENGUMUMAN & BROADCAST PONSEL (ANNOUNCEMENTS)
CREATE TABLE IF NOT EXISTS announcements (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    announcement_date DATE NOT NULL,
    category VARCHAR(50) DEFAULT 'Umum',     -- Mendesak, Ibadah, Pengurus, Umum
    author VARCHAR(100) NOT NULL,
    is_pinned BOOLEAN DEFAULT FALSE,
    phone_broadcast_sent BOOLEAN DEFAULT FALSE,
    target_audience VARCHAR(50) DEFAULT 'Semua Anggota',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. TABEL KEUANGAN KAS PEMUDA (FINANCIAL_TRANSACTIONS)
CREATE TABLE IF NOT EXISTS financial_transactions (
    id VARCHAR(36) PRIMARY KEY,
    transaction_date DATE NOT NULL,
    transaction_type VARCHAR(10) NOT NULL,   -- 'income' / 'expense'
    category VARCHAR(80) NOT NULL,           -- Kolekte Ibadah, Iuran Bulanan, Donasi, Bazar, Konsumsi, Diakonia
    amount DECIMAL(15, 2) NOT NULL,
    description TEXT NOT NULL,
    receipt_number VARCHAR(50),
    recorded_by VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_finance_date ON financial_transactions(transaction_date);
CREATE INDEX IF NOT EXISTS idx_finance_type ON financial_transactions(transaction_type);

-- 8. TABEL GALERI DOKUMENTASI (GALLERY_PHOTOS)
CREATE TABLE IF NOT EXISTS gallery_photos (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,           -- Ibadah & Pujian, Retreat & Camp, Bakti Sosial, Latihan
    event_date DATE NOT NULL,
    image_url TEXT NOT NULL,
    description TEXT,
    photographer VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
