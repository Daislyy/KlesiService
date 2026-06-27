'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { MessageSquare, Calendar, User, ArrowRight, Filter, Image as ImageIcon, Sparkles, TrendingUp, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import postService from '@/services/postService';
import StatusBadge from '@/components/ui/StatusBadge';
import ReactionButton from '@/components/ui/ReactionButton';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import SearchBar from '@/components/ui/SearchBar';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000';

export default function FeedPage() {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await postService.getApproved();
        setPosts(res.data || []);
      } catch (err) {
        setError('Gagal memuat laporan. Pastikan koneksi server tersedia.');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    return `${API_BASE}${imagePath}`;
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-12 pb-20">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-primary text-[10px] font-black uppercase tracking-widest mb-4">
             <TrendingUp className="w-3.5 h-3.5" />
             Eksplorasi Laporan Terverifikasi
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Kabar <span className="text-primary">Terbaru</span></h1>
          <p className="text-slate-500 font-medium mt-2 text-lg">Lihat aspirasi dan laporan masyarakat yang sedang ditangani di lingkungan Klesi.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
           <SearchBar
              id="feed-search"
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cari laporan..."
              className="w-full sm:w-64"
              debounceMs={300}
           />
           <Link href="/posts/create" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto px-8 py-4 shadow-xl shadow-primary/20 group">
                Buat Laporan
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
           </Link>
        </div>
      </motion.div>

      {/* Featured Banner / Quick Stats */}
      {!loading && posts.length > 0 && !searchQuery && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative bg-slate-900 rounded-[40px] p-10 text-white overflow-hidden"
        >
           <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent"></div>
           <Sparkles className="absolute -right-8 -top-8 w-48 h-48 opacity-10 rotate-12" />
           
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-lg">
                 <h2 className="text-3xl font-black mb-3 tracking-tight">Partisipasi Anda Penting!</h2>
                 <p className="text-slate-400 font-medium">Setiap laporan yang Anda sampaikan adalah langkah awal menuju lingkungan Klesi yang lebih transparan dan nyaman bagi semua.</p>
              </div>
              <div className="flex gap-10">
                 <div>
                    <div className="text-4xl font-black text-primary">{posts.length}</div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Laporan Aktif</div>
                 </div>
                 <div className="w-px h-12 bg-white/10 hidden md:block"></div>
                 <div>
                    <div className="text-4xl font-black text-emerald-400">95%</div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Respon Rate</div>
                 </div>
              </div>
           </div>
        </motion.div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <LoadingSkeleton type="post" count={6} />
        </div>
      ) : error ? (
        <Card className="p-16 border-rose-100 bg-rose-50/30 text-center">
          <div className="bg-rose-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-rose-600">
             <ImageIcon className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">{error}</h3>
          <p className="text-slate-500 mb-8 max-w-sm mx-auto font-medium">Terjadi kesalahan saat memuat data. Mohon coba beberapa saat lagi.</p>
          <Button variant="secondary" onClick={() => window.location.reload()} className="border-rose-200 text-rose-600 hover:bg-rose-50">
             Segarkan Halaman
          </Button>
        </Card>
      ) : filteredPosts.length === 0 ? (
        <EmptyState 
          title={searchQuery ? "Pencarian Tidak Ditemukan" : "Belum Ada Laporan"}
          description={searchQuery ? `Tidak ditemukan laporan dengan kata kunci "${searchQuery}"` : "Jadilah yang pertama untuk melaporkan aspirasi atau keluhan di lingkungan Klesi."}
          icon={MessageSquare}
          actionLabel={!searchQuery ? "Mulai Melapor" : null}
          onAction={() => router.push('/posts/create')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/posts/${post.id}`} className="group h-full block">
                  <Card padding="p-0" className="flex flex-col h-full border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden group-hover:ring-primary/30 group-hover:shadow-primary/10 transition-all duration-500">
                    {/* Media Container */}
                    <div className="aspect-[4/3] w-full bg-slate-50 relative overflow-hidden">
                      {post.image ? (
                        <img 
                          src={getImageUrl(post.image)} 
                          alt={post.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 gap-3">
                          <div className="p-4 bg-white rounded-full shadow-inner ring-4 ring-slate-100/50">
                            <ImageIcon className="w-8 h-8 opacity-40" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">No Documentation</span>
                        </div>
                      )}
                      
                      {/* Overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        <StatusBadge status={post.status} pulse={post.status === 'pending'} />
                      </div>
                      
                      {post.category && (
                        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black text-slate-900 uppercase tracking-widest shadow-lg transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                          {post.category}
                        </div>
                      )}
                    </div>

                    <div className="p-8 flex flex-col flex-1">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                        <h2 className="text-xl font-black text-slate-900 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                          {post.title}
                        </h2>
                      </div>
                      
                      <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-3 mb-8 flex-1">
                        {post.content}
                      </p>

                      {post.location && (
                        <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium mb-4">
                          <MapPin className="w-3.5 h-3.5 text-primary" />
                          <span className="truncate">{post.location}</span>
                        </div>
                      )}
                      
                      <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            <User className="w-4 h-4" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[11px] font-black text-slate-900 truncate max-w-[80px]">{post.author}</span>
                            <div className="flex items-center gap-2 text-[9px] text-slate-400 font-black uppercase tracking-widest">
                              <Calendar className="w-3 h-3" />
                              {new Date(post.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                              <div className="w-1 h-1 bg-slate-200 rounded-full mx-1"></div>
                              <div className="flex items-center gap-1 text-primary">
                                <MessageSquare className="w-3 h-3" />
                                <span>{post.comment_count || 0}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                           <div onClick={(e) => e.preventDefault()} className="scale-75 origin-right">
                             <ReactionButton postId={post.id} />
                           </div>
                           <div className="w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:translate-x-1 shrink-0">
                             <ArrowRight className="w-4 h-4" />
                           </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
