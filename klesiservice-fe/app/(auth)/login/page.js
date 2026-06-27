'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, ArrowRight, AlertCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import authService from '@/services/authService';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await authService.login({ email, password });
      
      // Ensure data and user object exist before accessing role
      if (!data || !data.user) {
        throw new Error('Data pengguna tidak ditemukan dalam respon server.');
      }

      const user = data.user;

      if (user.role === 'admin' || user.role === 'super_admin') {
        router.push('/admin');
      } else {
        router.push('/feed');
      }
    } catch (err) {
      console.error('Login Error:', err);
      const message = err.response?.data?.message || err.message || 'Login gagal. Periksa kembali koneksi internet atau kredensial Anda.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10" />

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
          <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Selamat Datang</h1>
          <p className="text-slate-500 font-medium">Masuk untuk mengelola laporan Anda</p>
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

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Alamat Email"
              type="email"
              placeholder="nama@email.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="space-y-1">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-black text-slate-700 uppercase tracking-widest text-[10px]">Kata Sandi</label>
                <Link href="#" className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline">Lupa Password?</Link>
              </div>
              <Input
                type="password"
                placeholder="Masukkan kata sandi Anda"
                icon={Lock}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              isLoading={loading}
              className="w-full py-4 text-lg mt-2 group"
              size="lg"
            >
              Masuk Sekarang
              {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
            </Button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Belum memiliki akun?{' '}
              <Link href="/register" className="text-primary font-black hover:text-primary-hover transition-colors decoration-2 underline-offset-4 hover:underline">
                Daftar Gratis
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
            <span className="text-[10px] font-black uppercase tracking-widest text-[9px]">Secure SSL Encryption</span>
          </div>
          <div className="w-px h-3 bg-slate-200"></div>
          <div className="flex items-center gap-1.5 grayscale opacity-50">
            <Sparkles className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest text-[9px]">v2.0 Premium UI</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
