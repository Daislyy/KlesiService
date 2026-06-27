'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Trash2, 
  ExternalLink, 
  MoreVertical,
  Image as ImageIcon,
  Calendar,
  User as UserIcon,
  Activity,
  FileText,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import postService from '@/services/postService';
import StatusBadge from '@/components/ui/StatusBadge';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Table, THead, TBody, TR, TD } from '@/components/ui/Table';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import SearchBar from '@/components/ui/SearchBar';

export default function ModerationPage() {
  const searchParams = useSearchParams();
  const API_BASE = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000';
  const [tab, setTab] = useState('pending');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');

  const fetchPosts = async () => {
    setLoading(true);
    try {
      let res;
      if (tab === 'pending') res = await postService.getPending();
      else if (tab === 'in_progress') res = await postService.getInProgress();
      else if (tab === 'resolved') res = await postService.getResolved();
      else res = await postService.getRejected();
      setPosts(res.data || []);
    } catch (err) {
      console.error('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, [tab]);

  const handleStatus = async (id, status) => {
    try {
      await postService.updateStatus(id, status);
      await fetchPosts();
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal mengubah status.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin hapus laporan ini?')) return;
    try {
      await postService.delete(id);
      await fetchPosts();
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menghapus.');
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    return `${API_BASE}${imagePath}`;
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabs = [
    { key: 'pending', label: 'Menunggu', icon: Clock, color: 'text-amber-500' },
    { key: 'in_progress', label: 'Proses', icon: Activity, color: 'text-blue-500' },
    { key: 'resolved', label: 'Selesai', icon: CheckCircle, color: 'text-emerald-500' },
    { key: 'rejected', label: 'Ditolak', icon: XCircle, color: 'text-rose-500' },
  ];

  return (
    <div className="space-y-10">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Moderasi Laporan</h1>
          <p className="text-slate-500 font-medium mt-1">Verifikasi dan kelola status pengaduan masyarakat</p>
        </div>
        <div className="flex items-center gap-3">
           <SearchBar
              id="moderation-search"
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cari laporan..."
              variant="compact"
              className="w-64"
              debounceMs={300}
           />
        </div>
      </motion.div>

      {/* Tabs Layout */}
      <div className="flex flex-wrap gap-4 p-1.5 bg-slate-100/50 border border-slate-100 rounded-[28px] w-fit">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2.5 px-6 py-3.5 rounded-[22px] text-sm font-black transition-all duration-300 ${
              tab === t.key
                ? 'bg-white text-slate-900 shadow-xl shadow-slate-200/50'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <t.icon className={`w-4 h-4 ${tab === t.key ? t.color : 'text-slate-300'}`} />
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <Card className="p-0 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          <LoadingSkeleton type="table" count={6} />
        </Card>
      ) : filteredPosts.length === 0 ? (
        <EmptyState 
          title="Tidak Ada Laporan"
          description={searchQuery ? `Tidak ditemukan laporan untuk "${searchQuery}"` : `Belum ada laporan dengan status ${tab.replace('_', ' ')}.`}
          icon={FileText}
        />
      ) : (
        <Card className="p-0 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          <Table>
            <THead>
              <TR>
                <TD isHeader className="pl-8">Detail Laporan</TD>
                <TD isHeader>Pelapor & Kategori</TD>
                <TD isHeader>Status</TD>
                <TD isHeader className="text-right pr-8">Tindakan</TD>
              </TR>
            </THead>
            <TBody>
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post) => (
                  <TR key={post.id}>
                    <TD className="pl-8 py-5">
                      <div className="flex items-center gap-5">
                        <div className="relative group flex-shrink-0">
                          {post.image ? (
                            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 ring-1 ring-slate-200 shadow-sm group-hover:ring-primary transition-all">
                              <img 
                                src={getImageUrl(post.image)} 
                                alt="" 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                onClick={() => window.open(getImageUrl(post.image), '_blank')}
                              />
                              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                <ExternalLink className="w-5 h-5 text-white" />
                              </div>
                            </div>
                          ) : (
                            <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
                              <ImageIcon className="w-6 h-6 mb-1 opacity-40" />
                              <span className="text-[10px] font-black uppercase tracking-widest">No Image</span>
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-black text-slate-900 truncate max-w-xs text-base">{post.title}</h4>
                          <div className="flex items-center gap-3 mt-1.5">
                            <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                               <Calendar className="w-3 h-3" />
                               {new Date(post.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                            </div>
                            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                            <p className="text-xs text-slate-500 line-clamp-1 italic">"{post.content}"</p>
                          </div>
                          {post.location && (
                            <div className="flex items-center gap-1.5 mt-1">
                              <MapPin className="w-3 h-3 text-primary" />
                              <span className="text-[10px] font-medium text-slate-400 truncate max-w-[200px]">{post.location}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </TD>
                    <TD>
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center">
                              <UserIcon className="w-3.5 h-3.5 text-primary" />
                           </div>
                           <span className="font-black text-slate-700 text-sm">{post.author}</span>
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-8">{post.category || 'Tanpa Kategori'}</span>
                      </div>
                    </TD>
                    <TD>
                      <StatusBadge status={post.status} pulse={post.status === 'pending'} />
                    </TD>
                    <TD className="pr-8 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {tab === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => handleStatus(post.id, 'in_progress')}
                              className="bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/10"
                            >
                              Terima
                            </Button>
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={() => handleStatus(post.id, 'rejected')}
                              className="text-rose-600 hover:bg-rose-50 border-rose-100"
                            >
                              Tolak
                            </Button>
                          </>
                        )}
                        {tab === 'in_progress' && (
                          <Button
                            size="sm"
                            onClick={() => handleStatus(post.id, 'resolved')}
                            className="bg-blue-500 hover:bg-blue-600 shadow-blue-500/10"
                          >
                            Selesaikan
                          </Button>
                        )}
                        <div className="w-px h-6 bg-slate-100 mx-1"></div>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all group"
                          title="Hapus Laporan"
                        >
                          <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </button>
                      </div>
                    </TD>
                  </TR>
                ))}
              </AnimatePresence>
            </TBody>
          </Table>
        </Card>
      )}
    </div>
  );
}
