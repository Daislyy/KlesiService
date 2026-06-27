'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Mail, Lock, ArrowRight, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import authService from '@/services/authService';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const validate = () => {
    if (!name.trim()) return 'Nama wajib diisi.';
    if (name.trim().length < 2) return 'Nama minimal 2 karakter.';
    if (!email.trim()) return 'Email wajib diisi.';
    if (!/\S+@\S+\.\S+/.test(email)) return 'Format email tidak valid.';
    if (!password) return 'Password wajib diisi.';
    if (password.length < 6) return 'Password minimal 6 karakter.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      await authService.register({ name, email, password });
      setSuccess('Registrasi berhasil! Mengalihkan ke halaman login...');
      setTimeout(() => router.push('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registrasi gagal. Email mungkin sudah terdaftar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-4 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]"
      />

      <div className="w-full max-w-[480px] relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <Link href="/" className="inline-flex items-center gap-3 mb-8 group">
            <div className="p-2 bg-white rounded-2xl shadow-xl shadow-primary/10 group-hover:scale-110 transition-transform duration-500">
              <Logo className="w-10 h-10" size={40} />
            </div>
            <span className="text-3xl font-black text-slate-900 tracking-tighter">
              Klesi<span className="text-primary">Service</span>
            </span>
          </Link>
          <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Bergabunglah Sekarang</h1>
          <p className="text-slate-500 font-medium">Buat akun untuk mulai berkontribusi hari ini</p>
        </motion.div>

        <Card padding="p-10" className="border-white/50 shadow-2xl shadow-primary/5">
          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-rose-50 border border-rose-100 text-rose-600 px-5 py-4 rounded-2xl mb-8 text-sm font-bold flex items-start gap-3 shadow-sm"
            >
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          {success && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-emerald-50 border border-emerald-100 text-emerald-600 px-5 py-4 rounded-2xl mb-8 text-sm font-bold flex items-start gap-3 shadow-sm"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{success}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Nama Lengkap"
              type="text"
              placeholder="Masukkan nama lengkap Anda"
              icon={User}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <Input
              label="Alamat Email"
              type="email"
              placeholder="nama@email.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Kata Sandi"
              type="password"
              placeholder="Minimal 6 karakter"
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="px-1 text-[11px] text-slate-500 leading-relaxed">
              Dengan mendaftar, Anda menyetujui <span className="text-primary font-bold cursor-pointer hover:underline">Ketentuan Layanan</span> dan <span className="text-primary font-bold cursor-pointer hover:underline">Kebijakan Privasi</span> kami.
            </div>

            <Button
              type="submit"
              isLoading={loading}
              className="w-full py-4 text-lg mt-2 group"
              size="lg"
            >
              Daftar Sekarang
              {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Sudah memiliki akun?{' '}
              <Link href="/login" className="text-primary font-black hover:text-primary-hover transition-colors decoration-2 underline-offset-4 hover:underline">
                Masuk ke Akun
              </Link>
            </p>
          </div>
        </Card>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex items-center justify-center gap-6 text-slate-400"
        >
          <div className="flex items-center gap-1.5 grayscale opacity-50">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Secure SSL</span>
          </div>
          <div className="w-px h-3 bg-slate-200"></div>
          <span className="text-[10px] font-black uppercase tracking-widest">© 2026 Klesi Service</span>
        </motion.div>
      </div>
    </div>
  );
}
