'use client';

import { useEffect, useState } from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Activity,
  Tag,
  Users,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

// === Service imports ===
import postService from '@/services/postService';
import categoryService from '@/services/categoryService';
import userService from '@/services/userService';
import authService from '@/services/authService';

// === UI Component imports ===
import Card from '@/components/ui/Card';
import StatusBadge from '@/components/ui/StatusBadge';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';

// ============================================================
// Komponen Donut Chart — lingkaran grafik distribusi status
// Menggunakan SVG stroke-dasharray untuk menggambar segmen
// ============================================================
function DonutChart({ segments, size = 140, strokeWidth = 14 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  // Hitung total dari semua segmen
  const total = segments.reduce((sum, s) => sum + s.value, 0);

  // Hitung offset kumulatif untuk setiap segmen
  let cumulativeOffset = 0;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Lingkaran background abu-abu */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={strokeWidth}
        />

        {/* Render setiap segmen status */}
        {total > 0 &&
          segments.map((segment, i) => {
            const percentage = segment.value / total;
            const dashLength = percentage * circumference;
            const dashOffset = -cumulativeOffset;
            cumulativeOffset += dashLength;

            return (
              <motion.circle
                key={segment.label}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              />
            );
          })}
      </svg>

      {/* Angka total di tengah donut */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black text-slate-900 tracking-tight">{total}</span>
        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Total</span>
      </div>
    </div>
  );
}

// ============================================================
// Halaman Utama Dashboard Admin
// ============================================================
export default function AdminDashboard() {
  // --- State statistik laporan ---
  const [stats, setStats] = useState({
    pending: 0, approved: 0, rejected: 0,
    inProgress: 0, resolved: 0, total: 0,
  });

  // --- State data tambahan ---
  const [recentPending, setRecentPending] = useState([]);
  const [categoryCount, setCategoryCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = authService.getStoredUser();
    setCurrentUser(user);
    fetchAllData(user);
  }, []);

  /**
   * Ambil semua data dari API secara paralel.
   * Promise.allSettled memastikan satu request gagal tidak mengganggu lainnya.
   */
  const fetchAllData = async (user) => {
    try {
      const requests = [
        postService.getPending(),      // [0]
        postService.getApproved(),     // [1]
        postService.getRejected(),     // [2]
        postService.getInProgress(),   // [3]
        postService.getResolved(),     // [4]
        categoryService.getAll(),      // [5]
      ];
      if (user?.role === 'super_admin') {
        requests.push(userService.getAll()); // [6]
      }

      const results = await Promise.allSettled(requests);
      const getData = (i) =>
        results[i]?.status === 'fulfilled'
          ? results[i].value.data || results[i].value.users || []
          : [];

      const pending    = getData(0);
      const approved   = getData(1);
      const rejected   = getData(2);
      const inProgress = getData(3);
      const resolved   = getData(4);
      const categories = getData(5);

      setStats({
        pending: pending.length,
        approved: approved.length,
        rejected: rejected.length,
        inProgress: inProgress.length,
        resolved: resolved.length,
        total: pending.length + approved.length + rejected.length + inProgress.length + resolved.length,
      });

      // 5 laporan pending terbaru
      const sorted = [...pending].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      setRecentPending(sorted.slice(0, 5));

      setCategoryCount(categories.length);

      if (user?.role === 'super_admin' && results[6]?.status === 'fulfilled') {
        const usersData = results[6].value.users || results[6].value.data || [];
        setUserCount(usersData.length);
      }
    } catch (err) {
      console.error('Gagal memuat data dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  // --- Konfigurasi 4 kartu statistik utama ---
  const statCards = [
    { label: 'Total Laporan',     value: stats.total,    icon: <FileText className="w-5 h-5" />,     color: 'text-indigo-600',  bg: 'bg-indigo-50'  },
    { label: 'Menunggu Review',   value: stats.pending,  icon: <Clock className="w-5 h-5" />,        color: 'text-amber-600',   bg: 'bg-amber-50'   },
    { label: 'Disetujui',         value: stats.approved, icon: <CheckCircle2 className="w-5 h-5" />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Ditolak',           value: stats.rejected, icon: <XCircle className="w-5 h-5" />,      color: 'text-rose-600',    bg: 'bg-rose-50'    },
  ];

  // --- Segmen untuk donut chart (data real) ---
  const donutSegments = [
    { label: 'Menunggu',  value: stats.pending,    color: '#f59e0b' },  // amber
    { label: 'Proses',    value: stats.inProgress, color: '#3b82f6' },  // blue
    { label: 'Selesai',   value: stats.resolved,   color: '#10b981' },  // emerald
    { label: 'Ditolak',   value: stats.rejected,   color: '#f43f5e' },  // rose
    { label: 'Disetujui', value: stats.approved,   color: '#6366f1' },  // indigo
  ];

  // --- Kartu ringkasan cepat ---
  const quickStats = [
    { label: 'Diproses',  value: stats.inProgress, icon: <Activity className="w-4 h-4" />,     color: 'text-blue-600',   bg: 'bg-blue-50'   },
    { label: 'Selesai',   value: stats.resolved,   icon: <CheckCircle2 className="w-4 h-4" />, color: 'text-emerald-600',bg: 'bg-emerald-50' },
    { label: 'Kategori',  value: categoryCount,    icon: <Tag className="w-4 h-4" />,           color: 'text-violet-600', bg: 'bg-violet-50'  },
    ...(currentUser?.role === 'super_admin'
      ? [{ label: 'Pengguna', value: userCount, icon: <Users className="w-4 h-4" />, color: 'text-slate-600', bg: 'bg-slate-100' }]
      : []),
  ];

  // ========================
  // RENDER
  // ========================
  return (
    <div className="space-y-8">

      {/* === HEADER === */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Ringkasan Sistem</h1>
          <p className="text-slate-500 font-medium text-sm mt-1">
            Pantau status laporan dan data sistem secara real-time
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-xl shadow-sm">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
            {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
        </div>
      </motion.div>

      {/* === 4 KARTU STATISTIK UTAMA === */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <LoadingSkeleton type="stat" count={4} />
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="border-none ring-1 ring-slate-100 shadow-lg shadow-slate-200/40 !p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 ${card.bg} ${card.color} rounded-xl flex items-center justify-center`}>
                    {card.icon}
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">
                    {card.label}
                  </p>
                </div>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">{card.value}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* === BARIS BAWAH: DONUT CHART + TABEL TERBARU === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* --- Donut Chart Distribusi Status + Ringkasan Cepat --- */}
        <Card className="border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 !p-6">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            Distribusi Status
          </h3>

          {loading ? (
            <LoadingSkeleton type="stat" count={2} />
          ) : (
            <>
              {/* Donut Chart */}
              <div className="flex justify-center mb-6">
                <DonutChart segments={donutSegments} />
              </div>

              {/* Legend / keterangan warna */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                {donutSegments.map((seg) => (
                  <div key={seg.label} className="flex items-center gap-2 py-1">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                    <span className="text-[11px] text-slate-500 font-medium truncate">{seg.label}</span>
                    <span className="text-[11px] font-black text-slate-700 ml-auto">{seg.value}</span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                  Ringkasan Cepat
                </h4>
                <div className="space-y-2">
                  {quickStats.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <div className={`w-8 h-8 ${item.bg} ${item.color} rounded-lg flex items-center justify-center`}>
                        {item.icon}
                      </div>
                      <span className="text-xs font-bold text-slate-500 flex-1">{item.label}</span>
                      <span className="text-lg font-black text-slate-900">{item.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </>
          )}
        </Card>

        {/* --- Tabel Laporan Terbaru (lebih compact) --- */}
        <Card className="lg:col-span-2 p-0 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          {/* Header tabel */}
          <div className="px-6 pt-6 pb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" />
                Laporan Terbaru
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Menunggu untuk ditinjau</p>
            </div>
            <Link
              href="/admin/moderation"
              className="flex items-center gap-1 text-[10px] font-black text-primary hover:text-primary/80 uppercase tracking-widest transition-colors"
            >
              Semua
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="px-6 pb-6">
              <LoadingSkeleton type="table" count={4} />
            </div>
          ) : recentPending.length === 0 ? (
            <div className="px-6 pb-8 text-center">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              </div>
              <p className="font-black text-slate-700 text-sm">Semua Sudah Ditinjau!</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Tidak ada laporan menunggu review</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-t border-b border-slate-100 bg-slate-50/50">
                    <th className="text-left text-[10px] font-black text-slate-400 uppercase tracking-widest px-6 py-2.5">Laporan</th>
                    <th className="text-left text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 py-2.5">Pelapor</th>
                    <th className="text-left text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 py-2.5">Tanggal</th>
                    <th className="text-left text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPending.map((post, i) => (
                    <motion.tr
                      key={post.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors"
                    >
                      <td className="px-6 py-3">
                        <p className="font-bold text-slate-800 text-sm truncate max-w-[240px]">{post.title}</p>
                        {post.category && (
                          <span className="text-[10px] text-slate-400 font-medium">{post.category}</span>
                        )}
                      </td>
                      <td className="px-3 py-3">
                        <span className="text-xs font-bold text-slate-600">{post.author || 'Anonim'}</span>
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-1 text-slate-400">
                          <Calendar className="w-3 h-3" />
                          <span className="text-[11px] font-medium">
                            {new Date(post.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        <StatusBadge status={post.status} />
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer dengan tombol navigasi ke moderasi */}
          {recentPending.length > 0 && (
            <Link href="/admin/moderation">
              <div className="px-6 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between hover:bg-slate-100/80 transition-colors cursor-pointer group">
                <span className="text-[11px] font-bold text-slate-500">
                  {stats.pending > 0 ? `${stats.pending} laporan menunggu review` : 'Lihat semua laporan'}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          )}
        </Card>
      </div>
    </div>
  );
}
