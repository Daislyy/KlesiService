'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  Plus, 
  Filter, 
  MoreVertical, 
  MessageSquare, 
  Calendar, 
  Trash2, 
  Edit3, 
  ExternalLink,
  Clock,
  CheckCircle,
  Activity,
  AlertCircle,
  ChevronRight,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import postService from '@/services/postService';
import StatusBadge from '@/components/ui/StatusBadge';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import SearchBar from '@/components/ui/SearchBar';

export default function MyPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchPosts = async () => {
    try {
      const res = await postService.getMyPosts();
      setPosts(res.data || []);
    } catch (err) {
      console.error('Gagal memuat laporan');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Hapus laporan ini? Tindakan ini tidak dapat dibatalkan.')) return;
    try {
      await postService.delete(id);
      await fetchPosts();
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menghapus laporan.');
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'all' || post.status === filter;
    return matchesSearch && matchesFilter;
  });

  const stats = [
    { label: 'Semua', count: posts.length, key: 'all', icon: Activity },
    { label: 'Menunggu', count: posts.filter(p => p.status === 'pending').length, key: 'pending', icon: Clock },
    { label: 'Proses', count: posts.filter(p => p.status === 'in_progress').length, key: 'in_progress', icon: Activity },
    { label: 'Selesai', count: posts.filter(p => p.status === 'resolved').length, key: 'resolved', icon: CheckCircle },
  ];

  return (
    <div className="space-y-10">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Laporan Saya</h1>
          <p className="text-slate-500 font-medium mt-1">Kelola dan pantau progres pengaduan yang Anda ajukan</p>
        </div>
        <Link href="/posts/create">
           <Button className="px-8 py-4 shadow-xl shadow-primary/20 group">
              <Plus className="w-5 h-5 mr-2" />
              Buat Laporan Baru
           </Button>
        </Link>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-3">
        {stats.map((s) => (
          <button
            key={s.key}
            onClick={() => setFilter(s.key)}
            className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl text-sm font-black transition-all duration-300 relative overflow-hidden group ${
              filter === s.key 
                ? 'bg-white text-slate-900 shadow-xl shadow-slate-200/50' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            <s.icon className={`w-4 h-4 transition-colors ${filter === s.key ? 'text-primary' : 'text-slate-300 group-hover:text-slate-400'}`} />
            {s.label}
            <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
              filter === s.key ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-400'
            }`}>
              {s.count}
            </span>
            {filter === s.key && (
              <motion.div 
                layoutId="activeFilter"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-t-full"
              />
            )}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
         <SearchBar
           id="my-posts-search"
           value={searchQuery}
           onChange={setSearchQuery}
           placeholder="Cari judul laporan..."
           className="flex-1 max-w-md"
           debounceMs={300}
         />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-6">
           <LoadingSkeleton type="table" count={5} />
        </div>
      ) : filteredPosts.length === 0 ? (
        <EmptyState 
          title="Laporan Tidak Ditemukan"
          description={searchQuery ? `Tidak ada laporan yang cocok dengan "${searchQuery}"` : "Anda belum pernah membuat laporan. Ayo mulai sampaikan aspirasi Anda!"}
          icon={MessageSquare}
          actionLabel={!searchQuery ? "Mulai Melapor" : null}
          onAction={() => router.push('/posts/create')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="p-0 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 hover:ring-primary/20 transition-all group overflow-hidden">
                   <div className="flex flex-col md:flex-row">
                      <div className="p-8 flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                           <StatusBadge status={post.status} pulse={post.status === 'pending'} />
                           <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                              <Calendar className="w-3.5 h-3.5" />
                              {new Date(post.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                           </div>
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                        <p className="text-slate-500 font-medium line-clamp-2 leading-relaxed mb-6 italic">"{post.content}"</p>
                        
                        {post.location && (
                          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium mb-4">
                            <MapPin className="w-3.5 h-3.5 text-primary" />
                            <span className="truncate">{post.location}</span>
                          </div>
                        )}
                        
                        <div className="flex items-center gap-6">
                           <Link href={`/posts/${post.id}`} className="flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest hover:gap-3 transition-all">
                              Lihat Detail Penanganan
                              <ChevronRight className="w-4 h-4" />
                           </Link>
                            <div className="flex items-center gap-1.5 text-slate-400">
                               <MessageSquare className="w-4 h-4" />
                               <span className="text-xs font-bold">{post.comment_count || 0} Tanggapan</span>
                            </div>
                        </div>
                      </div>
                      
                      <div className="bg-slate-50/50 md:w-48 border-l border-slate-100 p-8 flex md:flex-col justify-center items-center gap-4">
                         <button
                           onClick={() => handleDelete(post.id)}
                           className="flex-1 md:w-full flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200 hover:bg-rose-50 transition-all group/btn"
                           title="Hapus Laporan"
                         >
                            <Trash2 className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                            <span className="md:hidden text-xs font-black uppercase tracking-widest">Hapus</span>
                         </button>
                         <Link href={`/posts/${post.id}`} className="flex-1 md:w-full">
                            <button
                              className="w-full flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 group/btn"
                              title="Buka Laporan"
                            >
                               <ExternalLink className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                               <span className="md:hidden text-xs font-black uppercase tracking-widest">Buka</span>
                            </button>
                         </Link>
                      </div>
                   </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
