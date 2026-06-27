'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ChevronLeft, 
  MessageSquare, 
  Calendar, 
  User, 
  Send, 
  Trash2, 
  Image as ImageIcon, 
  AlertCircle,
  Share2,
  Clock,
  CheckCircle,
  Activity,
  ArrowRight,
  UserCheck,
  ShieldCheck,
  MoreVertical,
  Loader2,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import postService from '@/services/postService';
import commentService from '@/services/commentService';
import authService from '@/services/authService';
import StatusBadge from '@/components/ui/StatusBadge';
import ReactionButton from '@/components/ui/ReactionButton';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import Logo from '@/components/ui/Logo';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, '') : 'http://localhost:5000';

export default function PostDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const user = authService.getStoredUser();

  const fetchPost = async () => {
    try {
      const res = await postService.getById(id);
      setPost(res.data);
    } catch (err) {
      setError('Laporan tidak ditemukan atau telah dihapus.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPost(); }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSending(true);
    try {
      await commentService.create(id, comment);
      setComment('');
      await fetchPost(); 
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal mengirim komentar.');
    } finally {
      setSending(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!confirm('Hapus komentar ini?')) return;
    try {
      await commentService.delete(commentId);
      await fetchPost();
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menghapus komentar.');
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    return `${API_BASE}${imagePath}`;
  };

  if (loading) return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
       <div className="h-8 w-32 bg-slate-100 rounded-lg animate-pulse"></div>
       <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
             <div className="aspect-video bg-slate-100 rounded-[40px] animate-pulse"></div>
             <div className="h-64 bg-slate-100 rounded-[40px] animate-pulse"></div>
          </div>
          <div className="lg:col-span-4 space-y-8">
             <div className="h-96 bg-slate-100 rounded-[40px] animate-pulse"></div>
          </div>
       </div>
    </div>
  );

  if (error) return (
    <div className="max-w-xl mx-auto text-center py-32">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-rose-50 w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-rose-500/10"
      >
        <AlertCircle className="w-12 h-12 text-rose-500" />
      </motion.div>
      <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Data Tidak Ditemukan</h2>
      <p className="text-slate-500 mb-10 font-medium">{error}</p>
      <Button onClick={() => router.back()} className="mx-auto px-10">
        <ChevronLeft className="w-5 h-5 mr-2" />
        Kembali Sekarang
      </Button>
    </div>
  );

  if (!post) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* Navigation Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <button onClick={() => router.back()} className="group flex items-center gap-3 text-slate-400 hover:text-slate-900 transition-all font-black text-xs uppercase tracking-widest">
          <div className="p-3 rounded-2xl bg-white border border-slate-100 group-hover:border-primary group-hover:shadow-lg transition-all group-hover:-translate-x-1">
            <ChevronLeft className="w-5 h-5" />
          </div>
          Kembali Ke Eksplorasi
        </button>
        <div className="flex items-center gap-4">
           <StatusBadge status={post.status} pulse={post.status === 'pending'} />
           <button className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-primary transition-all">
              <Share2 className="w-5 h-5" />
           </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {/* Main Content Area */}
          <Card padding="p-0" className="border-none ring-1 ring-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden">
            {post.image ? (
              <div className="w-full bg-slate-900 overflow-hidden relative group">
                <img 
                  src={getImageUrl(post.image)} 
                  alt={post.title} 
                  className="w-full object-contain max-h-[600px] mx-auto transition-transform duration-700 group-hover:scale-[1.02]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
              </div>
            ) : (
              <div className="aspect-video bg-slate-50 flex flex-col items-center justify-center text-slate-300 gap-4">
                 <div className="p-6 bg-white rounded-[32px] shadow-inner ring-4 ring-slate-100/50">
                    <ImageIcon className="w-12 h-12 opacity-30" />
                 </div>
                 <span className="text-xs font-black uppercase tracking-[0.3em] opacity-40">Dokumentasi Tidak Tersedia</span>
              </div>
            )}
            
            <div className="p-10 md:p-14">
              <div className="flex flex-wrap items-center gap-4 mb-8">
                {post.category && (
                  <div className="bg-indigo-50 text-primary px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest ring-1 ring-primary/10 shadow-sm">
                    {post.category}
                  </div>
                )}
                <div className="flex items-center gap-2 text-slate-400 text-xs font-black uppercase tracking-widest">
                  <Calendar className="w-4 h-4 opacity-40" />
                  {new Date(post.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>

              {post.location && (
                <div className="flex items-center gap-2 text-slate-500 text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  {post.location}
                </div>
              )}

              <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
                {post.title}
              </h1>

              {/* Author Info */}
              <div className="flex items-center justify-between py-8 border-y border-slate-50 mb-10">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-50 to-slate-100 rounded-3xl flex items-center justify-center text-primary font-black text-xl shadow-inner border border-white">
                    {post.author?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-lg font-black text-slate-900">{post.author}</p>
                    <div className="flex items-center gap-2 mt-1">
                       <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                       <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">User Terverifikasi</p>
                    </div>
                  </div>
                </div>
                
                <div className="hidden sm:flex gap-3">
                   <div className="text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Post ID</p>
                      <p className="text-xs font-mono font-bold text-slate-900 mt-0.5">#{post.id?.toString().padStart(6, '0')}</p>
                   </div>
                </div>
              </div>

              <div className="prose prose-slate max-w-none">
                <div className="relative">
                   <div className="absolute -left-6 top-0 bottom-0 w-1 bg-indigo-50 rounded-full"></div>
                   <p className="text-slate-600 leading-[1.8] text-xl whitespace-pre-wrap font-medium pl-6">
                    {post.content}
                   </p>
                </div>
              </div>

              {/* Engagement */}
              <div className="mt-14 pt-10 border-t border-slate-100 flex items-center justify-between">
                <div className="scale-110 origin-left">
                   <ReactionButton postId={post.id} />
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors cursor-pointer group">
                    <MessageSquare className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-black uppercase tracking-widest">{post.comments?.length || 0} Tanggapan</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Comments Section */}
          <section className="space-y-8">
            <div className="flex items-center gap-4">
               <h2 className="text-3xl font-black text-slate-900 tracking-tight">Tanggapan</h2>
               <div className="h-px flex-1 bg-slate-100"></div>
               <div className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-black text-slate-400 uppercase tracking-widest">
                  {post.comments?.length || 0} Total
               </div>
            </div>

            <Card className="p-10 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50">
               {/* Comment Form */}
               <form onSubmit={handleAddComment} className="mb-14 relative group">
                <div className="relative">
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-slate-50/50 border border-slate-200 rounded-[32px] px-8 py-6 pr-20 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all text-slate-900 font-medium leading-relaxed resize-none min-h-[140px]"
                    placeholder="Apa pendapat atau solusi Anda terkait hal ini? Berikan tanggapan yang konstruktif..."
                  />
                  <div className="absolute bottom-6 right-6">
                    <Button
                      type="submit"
                      disabled={sending || !comment.trim()}
                      className="p-4 rounded-2xl shadow-xl shadow-primary/20"
                    >
                      {sending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    </Button>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 ml-4">
                   <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                   <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Komentar Anda akan tampil publik</p>
                </div>
              </form>

              {/* Comment List */}
              {post.comments && post.comments.length > 0 ? (
                <div className="space-y-8">
                  {post.comments.map((c, idx) => (
                    <motion.div 
                      key={c.id} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="group"
                    >
                      <div className="flex gap-6">
                        <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 font-black text-sm shrink-0 border border-white shadow-sm">
                          {c.author?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                             <div className="flex items-center gap-3">
                                <p className="text-sm font-black text-slate-900">{c.author}</p>
                                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                                  {new Date(c.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                </p>
                             </div>
                             {user && (user.name === c.author || user.role === 'admin' || user.role === 'super_admin') && (
                              <button
                                onClick={() => handleDeleteComment(c.id)}
                                className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                          <div className="bg-slate-50/50 p-6 rounded-[28px] border border-slate-100 group-hover:border-slate-200 transition-all">
                             <p className="text-slate-600 leading-relaxed font-medium">
                               {c.comment}
                             </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                 ))}
                </div>
              ) : (
                <EmptyState 
                  title="Belum Ada Tanggapan"
                  description="Jadilah yang pertama untuk memberikan masukan atau solusi bagi laporan ini."
                  icon={MessageSquare}
                  padding="py-12"
                />
              )}
            </Card>
          </section>
        </div>

        {/* Sidebar Status & Action */}
        <div className="lg:col-span-4 space-y-10">
          <Card className="p-10 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 sticky top-24">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                 <Activity className="w-5 h-5" />
              </div>
              <h3 className="font-black text-slate-900 tracking-tight text-xl">Lacak Status</h3>
            </div>

            <div className="space-y-10 relative">
              <div className="absolute left-6 top-1 bottom-1 w-0.5 bg-slate-100"></div>
              {[
                { label: "Laporan Diterima", icon: Clock, active: true, desc: "Laporan telah masuk ke sistem kami." },
                { label: "Verifikasi Admin", icon: ShieldCheck, active: post.status !== 'pending', desc: "Admin sedang memvalidasi detail laporan." },
                { label: "Proses Tindak Lanjut", icon: Activity, active: post.status === 'in_progress' || post.status === 'resolved', desc: "Tim sedang bekerja di lapangan." },
                { label: "Laporan Selesai", icon: CheckCircle, active: post.status === 'resolved', desc: "Masalah telah teratasi sepenuhnya." }
              ].map((step, i) => (
                <div key={i} className="flex gap-6 relative z-10">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border-4 border-white shadow-lg transition-all duration-500 ${step.active ? 'bg-primary text-white scale-110 shadow-primary/20' : 'bg-slate-100 text-slate-300'}`}>
                    <step.icon className={`w-5 h-5 ${step.active ? 'animate-pulse-subtle' : ''}`} />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-black transition-colors ${step.active ? 'text-slate-900' : 'text-slate-300'}`}>
                      {step.label}
                    </p>
                    {step.active && (
                       <p className="text-[10px] text-slate-500 font-medium mt-1 leading-relaxed">{step.desc}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 p-8 bg-slate-900 rounded-[32px] text-white relative overflow-hidden">
               <Logo className="absolute -right-8 -bottom-8 w-40 h-40 opacity-10 rotate-12" />
               <h4 className="font-black text-xl mb-3 relative z-10 tracking-tight">Perlu Info Lebih?</h4>
               <p className="text-slate-400 text-xs font-medium leading-relaxed mb-8 relative z-10">
                  Hubungi layanan masyarakat Klesi untuk menanyakan detail progres penanganan secara langsung.
               </p>
               <button className="w-full bg-primary text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2 group relative z-10">
                  Hubungi Helpdesk
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
