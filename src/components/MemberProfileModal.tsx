/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Sparkles,
  Shield,
  MessageSquare,
  Edit2,
  Check,
  Award,
} from 'lucide-react';
import { Member, WorshipService } from '../types';

interface MemberProfileModalProps {
  member: Member;
  onClose: () => void;
  currentUser: Member | null;
  onUpdateMember?: (updated: Member) => void;
  services: WorshipService[];
}

export const MemberProfileModal: React.FC<MemberProfileModalProps> = ({
  member,
  onClose,
  currentUser,
  onUpdateMember,
  services,
}) => {
  const isSelf = currentUser?.id === member.id;
  const isAdmin = currentUser?.role === 'admin' || currentUser?.role === 'pengurus';
  const canEdit = isSelf || isAdmin;

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    phone: member.phone,
    email: member.email,
    address: member.address,
    bio: member.bio || '',
    talents: member.talents.join(', '),
  });

  // Find rosters assigned to this member across services
  const memberDuties = services
    .flatMap((s) =>
      s.roster
        .filter((r) => r.member_id === member.id || r.member_name.toLowerCase().includes(member.name.toLowerCase()))
        .map((r) => ({
          serviceTitle: s.title,
          serviceDate: s.date,
          serviceTime: s.time,
          roleName: r.role_name,
          notes: r.notes,
        }))
    );

  const handleSave = () => {
    if (onUpdateMember) {
      const updated: Member = {
        ...member,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        bio: formData.bio,
        talents: formData.talents.split(',').map((t) => t.trim()).filter(Boolean),
      };
      onUpdateMember(updated);
      setIsEditing(false);
    }
  };

  const handleWhatsApp = () => {
    const cleanPhone = member.phone.replace(/[^0-9]/g, '');
    const intlPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.slice(1) : cleanPhone;
    window.open(`https://wa.me/${intlPhone}?text=Syalom%20Saudara/i%20${encodeURIComponent(member.name)},%20salam%20hangat%20dari%20Pemuda%20GENARI%20GMIT%20Nasaret%20Riumata!`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative max-w-2xl w-full bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Cover */}
        <div className="relative bg-gradient-to-r from-[#0B192C] via-[#1E3A8A] to-[#0B192C] p-6 text-white shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-400 text-slate-950 font-church-serif font-bold text-2xl flex items-center justify-center shadow-lg shrink-0">
              {member.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-amber-400/20 text-amber-300">
                  {member.member_code}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded uppercase tracking-wider bg-white/15 text-white">
                  {member.role}
                </span>
                <span className="text-xs text-emerald-300 font-medium">
                  ● {member.status}
                </span>
              </div>
              <h3 className="font-church-serif text-xl sm:text-2xl font-bold leading-tight">
                {member.name}
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                {member.rayon} · GMIT Nasaret Riumata
              </p>
            </div>
          </div>
        </div>

        {/* Body content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <button
              onClick={handleWhatsApp}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Hubungi via WhatsApp ({member.phone})</span>
            </button>

            {canEdit && (
              <button
                onClick={() => {
                  if (isEditing) handleSave();
                  else setIsEditing(true);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isEditing
                    ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {isEditing ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Simpan Perubahan</span>
                  </>
                ) : (
                  <>
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit Data Diri</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Bio / Renungan Pribadi */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Tentang & Panggilan Pelayanan
            </h4>
            {isEditing ? (
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                rows={3}
                className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Tuliskan bio atau kesaksian pelayanan Anda..."
              />
            ) : (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                &ldquo;{member.bio || 'Melayani dengan segenap hati untuk kemuliaan nama Tuhan di GMIT Nasaret Riumata.'}&rdquo;
              </p>
            )}
          </div>

          {/* Talenta & Minat */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Talenta & Minat Pelayanan
            </h4>
            {isEditing ? (
              <input
                type="text"
                value={formData.talents}
                onChange={(e) => setFormData({ ...formData, talents: e.target.value })}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-xs"
                placeholder="Pisahkan dengan koma (misal: Pemusik, Liturgos, Multimedia)"
              />
            ) : (
              <div className="flex flex-wrap gap-2">
                {member.talents.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Biodata Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">Nomor Ponsel (WhatsApp)</span>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-1.5 bg-white dark:bg-slate-900 border rounded text-xs"
                />
              ) : (
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {member.phone}
                </span>
              )}
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">Email</span>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-1.5 bg-white dark:bg-slate-900 border rounded text-xs"
                />
              ) : (
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {member.email || '-'}
                </span>
              )}
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">Alamat Domisili</span>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full p-1.5 bg-white dark:bg-slate-900 border rounded text-xs"
                />
              ) : (
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {member.address}
                </span>
              )}
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">Tanggal Lahir & Gender</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {member.birth_date} · {member.gender}
              </span>
            </div>
          </div>

          {/* Assigned Ministry Duties */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              Riwayat & Tugas Pelayanan Ibadah ({memberDuties.length})
            </h4>

            {memberDuties.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-800/20 rounded-xl">
                Belum ada jadwal penugasan pelayanan untuk anggota ini.
              </div>
            ) : (
              <div className="space-y-2">
                {memberDuties.map((duty, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100 block">
                        {duty.roleName}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {duty.serviceTitle}
                      </span>
                    </div>
                    <span className="font-mono text-amber-700 dark:text-amber-400 font-semibold text-right">
                      {duty.serviceDate} · {duty.serviceTime}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0B192C] hover:bg-[#1E3A8A] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Tutup Profil
          </button>
        </div>
      </div>
    </div>
  );
};
