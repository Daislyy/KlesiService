'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Send, 
  Image as ImageIcon, 
  X, 
  AlertCircle, 
  CheckCircle2, 
  Tag, 
  FileText, 
  Info,
  ShieldCheck,
  ChevronLeft,
  Sparkles,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import postService from '@/services/postService';
import categoryService from '@/services/categoryService';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function CreatePostPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryService.getAll();
        setCategories(res.data || []);
      } catch (err) {
        console.error('Gagal memuat kategori');
      }
    };
    fetchCategories();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Ukuran gambar maksimal 5MB.');
        return;
      }
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content || !category) {
      setError('Harap lengkapi semua bidang wajib.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Pass a plain object, let postService handle FormData conversion
      await postService.create({ 
        title, 
        content, 
        category_id: category, // category state now holds the ID
        image,
        location: location || null
      });
      setSuccess(true);
      setTimeout(() => router.push('/my-posts'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengirim laporan. Coba lagi nanti.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-xl mx-auto py-32 text-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-emerald-50 w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-500/10"
        >
          <CheckCircle2 className="w-12 h-12 text-emerald-500" />
        </motion.div>
        <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Laporan Terkirim!</h2>
        <p className="text-slate-500 font-medium mb-10 text-lg">Terima kasih atas kontribusi Anda. Admin akan meninjau laporan Anda segera.</p>
        <Button onClick={() => router.push('/my-posts')} className="mx-auto px-10 py-4">
           Lihat Daftar Laporan
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
           <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors font-black text-[10px] uppercase tracking-widest mb-4">
              <ChevronLeft className="w-4 h-4" />
              Kembali
           </button>
           <h1 className="text-4xl font-black text-slate-900 tracking-tight">Buat Laporan Baru</h1>
           <p className="text-slate-500 font-medium mt-1">Sampaikan aspirasi atau keluhan Anda kepada pengelola</p>
        </div>
        <div className="hidden md:flex items-center gap-3 px-5 py-3 bg-indigo-50 border border-indigo-100 rounded-2xl text-primary">
           <ShieldCheck className="w-5 h-5" />
           <span className="text-xs font-black uppercase tracking-widest">Aman & Terenkripsi</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form Area */}
        <div className="lg:col-span-8">
          <Card className="p-10 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50">
            <form onSubmit={handleSubmit} className="space-y-8">
              {error && (
                <div className="bg-rose-50 border border-rose-100 text-rose-600 px-6 py-4 rounded-2xl text-sm font-bold flex items-center gap-3">
                  <AlertCircle className="w-5 h-5" />
                  {error}
                </div>
              )}

              <div className="space-y-6">
                <Input
                  label="Judul Laporan"
                  placeholder="Misal: Lampu jalan mati di Blok A"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  icon={FileText}
                  required
                />

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kategori Laporan</label>
                  <div className="relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold text-slate-700 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all appearance-none"
                      required
                    >
                      <option value="">Pilih Kategori</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Deskripsi Lengkap</label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full bg-slate-50/50 border border-slate-200 rounded-3xl px-6 py-5 text-sm font-medium text-slate-700 outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all min-h-[180px] resize-none"
                    placeholder="Jelaskan detail kejadian, lokasi, atau saran Anda..."
                    required
                  />
                </div>

                <Input
                  label="Lokasi Kejadian"
                  placeholder="Misal: Jl. Merdeka No. 5, Blok A"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  icon={MapPin}
                />

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Dokumentasi Foto (Opsional)</label>
                  {!imagePreview ? (
                    <label className="flex flex-col items-center justify-center w-full aspect-video border-4 border-dashed border-slate-100 rounded-[40px] hover:border-primary/20 hover:bg-primary/5 transition-all cursor-pointer group">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <div className="p-6 bg-white rounded-3xl shadow-xl shadow-slate-100 mb-6 group-hover:scale-110 transition-transform">
                           <ImageIcon className="w-10 h-10 text-slate-300 group-hover:text-primary transition-colors" />
                        </div>
                        <p className="mb-2 text-sm text-slate-500 font-bold">Klik untuk unggah atau seret file</p>
                        <p className="text-xs text-slate-400 font-medium">PNG, JPG atau WEBP (Maksimal 5MB)</p>
                      </div>
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                    </label>
                  ) : (
                    <div className="relative rounded-[40px] overflow-hidden border-4 border-white shadow-2xl">
                      <img src={imagePreview} alt="Preview" className="w-full aspect-video object-cover" />
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute top-4 right-4 p-2 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition-colors shadow-lg"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6">
                <Button
                  type="submit"
                  isLoading={loading}
                  className="w-full py-5 text-lg font-black uppercase tracking-widest shadow-2xl shadow-primary/20 group"
                  size="lg"
                >
                  Kirim Laporan Sekarang
                  <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-8">
           <Card className="p-8 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 bg-gradient-to-br from-indigo-50/50 to-white">
              <div className="flex items-center gap-3 mb-6">
                 <div className="p-2 bg-primary/10 rounded-xl">
                    <Info className="w-5 h-5 text-primary" />
                 </div>
                 <h3 className="font-black text-slate-900 tracking-tight">Tips Melapor</h3>
              </div>
              <ul className="space-y-5">
                 {[
                   "Gunakan judul yang singkat namun jelas.",
                   "Sebutkan lokasi kejadian secara spesifik.",
                   "Lampirkan foto untuk mempercepat verifikasi.",
                   "Gunakan bahasa yang sopan dan konstruktif."
                 ].map((tip, i) => (
                   <li key={i} className="flex gap-4">
                      <div className="w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center text-[10px] font-black text-primary shrink-0 border border-slate-100">
                         {i + 1}
                      </div>
                      <p className="text-sm text-slate-600 font-medium leading-relaxed">{tip}</p>
                   </li>
                 ))}
              </ul>
           </Card>

           <div className="p-8 bg-slate-900 rounded-[40px] text-white relative overflow-hidden">
              <Sparkles className="absolute -right-10 -bottom-10 w-40 h-40 opacity-10" />
              <h4 className="text-xl font-black mb-4 relative z-10 tracking-tight">Laporan Anda Aman</h4>
              <p className="text-slate-400 text-xs font-medium leading-relaxed relative z-10">
                 Setiap laporan yang masuk akan dijaga kerahasiaan identitas pelapornya dari publik. Hanya administrator yang dapat melihat detail lengkap Anda.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
