'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  MessageSquare, 
  Users, 
  CheckCircle2, 
  Sparkles,
  BarChart3,
  Globe,
  Heart,
  FileText,
  Bell,
  TrendingUp,
  Star,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Send,
  Award,
  Clock,
  Eye,
  ThumbsUp,
  ArrowUpRight
} from 'lucide-react';
import Logo from '@/components/ui/Logo';
import Button from '@/components/ui/Button';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }
  })
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } }
};

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const features = [
    {
      title: "Transparansi Penuh",
      desc: "Pantau setiap tahap penanganan laporan Anda secara real-time dan transparan.",
      icon: ShieldCheck,
      color: "bg-indigo-50 text-indigo-600"
    },
    {
      title: "Respon Cepat",
      desc: "Sistem cerdas kami memastikan laporan Anda sampai ke petugas yang tepat dalam hitungan detik.",
      icon: Zap,
      color: "bg-amber-50 text-amber-500"
    },
    {
      title: "Diskusi Komunitas",
      desc: "Berinteraksi dengan warga lain untuk memberikan dukungan pada isu-isu penting.",
      icon: MessageSquare,
      color: "bg-emerald-50 text-emerald-600"
    }
  ];

  const extendedFeatures = [
    {
      title: "Pelaporan Mudah",
      desc: "Buat laporan hanya dalam beberapa langkah dengan form yang intuitif dan user-friendly.",
      icon: FileText,
      color: "bg-violet-50 text-violet-600"
    },
    {
      title: "Notifikasi Real-Time",
      desc: "Dapatkan update instan setiap kali ada perubahan status pada laporan Anda.",
      icon: Bell,
      color: "bg-rose-50 text-rose-500"
    },
    {
      title: "Analitik & Insight",
      desc: "Lihat tren dan statistik laporan untuk memahami isu-isu utama di lingkungan Anda.",
      icon: TrendingUp,
      color: "bg-cyan-50 text-cyan-600"
    },
    {
      title: "Sistem Voting",
      desc: "Dukung laporan warga lain dengan fitur voting untuk memprioritaskan isu penting.",
      icon: ThumbsUp,
      color: "bg-orange-50 text-orange-500"
    },
    {
      title: "Tracking Status",
      desc: "Lacak perkembangan laporan dari awal hingga terselesaikan secara detail.",
      icon: Eye,
      color: "bg-teal-50 text-teal-600"
    },
    {
      title: "Penghargaan Warga",
      desc: "Dapatkan badge dan penghargaan khusus untuk kontribusi Anda pada komunitas.",
      icon: Award,
      color: "bg-pink-50 text-pink-500"
    }
  ];

  const stats = [
    { label: "Laporan Selesai", value: "2,840+", icon: CheckCircle2 },
    { label: "Warga Aktif", value: "12k+", icon: Users },
    { label: "Waktu Respon", value: "< 24 Jam", icon: Clock },
    { label: "Tingkat Kepuasan", value: "98%", icon: Star },
  ];

  const steps = [
    {
      step: "01",
      title: "Buat Laporan",
      desc: "Daftarkan akun Anda dan buat laporan dengan deskripsi lengkap beserta foto atau bukti pendukung.",
      icon: FileText,
      color: "from-indigo-500 to-indigo-600"
    },
    {
      step: "02",
      title: "Diproses Petugas",
      desc: "Laporan Anda secara otomatis diteruskan ke petugas yang bertanggung jawab untuk segera ditindaklanjuti.",
      icon: Zap,
      color: "from-amber-400 to-amber-500"
    },
    {
      step: "03",
      title: "Selesai & Feedback",
      desc: "Setelah laporan ditangani, Anda mendapat notifikasi dan bisa memberikan penilaian atas penanganan.",
      icon: CheckCircle2,
      color: "from-emerald-400 to-emerald-500"
    }
  ];

  const testimonials = [
    {
      name: "Artdiansyah Lagita",
      role: "XI RPL 2",
      text: "Laporan jalan rusak saya ditanggapi dalam waktu kurang dari 24 jam. Sangat terbantu dengan platform ini, proses transparan dan bisa dipantau kapan saja.",
      rating: 5,
      avatar: "AL"
    },
    {
      name: "Affandy",
      role: "XI RPL 2",
      text: "Dulu susah banget mau lapor masalah lingkungan. Sekarang tinggal buka aplikasi, tulis, kirim. Petugas langsung respon. Top markotop!",
      rating: 5,
      avatar: "A"
    },
    {
      name: "Andi Prasetyo",
      role: "Ketua RT 08",
      text: "Sebagai ketua RT, platform ini sangat membantu saya mengelola aduan warga. Semuanya tercatat rapi dan bisa ditindaklanjuti dengan cepat.",
      rating: 5,
      avatar: "AP"
    }
  ];

  const faqs = [
    {
      q: "Apakah Klesi Service gratis?",
      a: "Ya, Klesi Service sepenuhnya gratis untuk seluruh warga Klesi. Anda cukup mendaftar akun dan langsung bisa membuat laporan tanpa biaya apapun."
    },
    {
      q: "Berapa lama laporan saya diproses?",
      a: "Rata-rata laporan diproses dalam waktu kurang dari 24 jam. Untuk kasus darurat, kami memiliki jalur prioritas yang memastikan penanganan lebih cepat."
    },
    {
      q: "Apakah identitas pelapor dijaga kerahasiaannya?",
      a: "Tentu saja. Kami menjamin kerahasiaan identitas pelapor. Laporan Anda bisa dibuat anonim jika diperlukan, dan data pribadi dilindungi sesuai kebijakan privasi kami."
    },
    {
      q: "Bagaimana cara melacak status laporan?",
      a: "Setelah membuat laporan, Anda bisa memantau statusnya secara real-time melalui dashboard. Anda juga akan mendapat notifikasi setiap ada perubahan status."
    },
    {
      q: "Jenis laporan apa saja yang bisa diajukan?",
      a: "Anda bisa melaporkan berbagai isu seperti infrastruktur rusak, kebersihan, keamanan, pelayanan publik, dan masalah lingkungan lainnya di wilayah Klesi."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2 bg-indigo-50 rounded-2xl group-hover:scale-110 transition-transform duration-500">
               <Logo className="w-8 h-8" size={32} />
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tighter italic">Klesi<span className="text-primary">Service</span></span>
          </Link>
          
          <div className="hidden md:flex items-center gap-10">
             <Link href="#features" className="text-sm font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Fitur</Link>
             <Link href="#how-it-works" className="text-sm font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Cara Kerja</Link>
             <Link href="#stats" className="text-sm font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Statistik</Link>
             <Link href="/feed" className="text-sm font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Laporan Publik</Link>
          </div>

          <div className="flex items-center gap-4">
             <Link href="/login">
                <Button variant="secondary" className="hidden sm:flex border-none font-black uppercase tracking-widest text-[10px]">Masuk</Button>
             </Link>
             <Link href="/register">
                <Button className="px-6 py-3 shadow-xl shadow-primary/20 font-black uppercase tracking-widest text-[10px]">Daftar Gratis</Button>
             </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] bg-primary/5 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                 <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                    <Sparkles className="w-3.5 h-3.5" />
                    Transformasi Digital Klesi
                 </div>
                 <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8">
                    Klesi, <span className="text-primary italic">Service</span> Siap melayani Anda.
                 </h1>
                 <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-lg mb-10">
                    Platform pengaduan masyarakat yang transparan, cepat, dan terpercaya untuk membangun lingkungan Klesi yang lebih baik bersama-sama.
                 </p>
                 <div className="flex flex-col sm:flex-row items-center gap-5">
                    <Link href="/register" className="w-full sm:w-auto">
                       <Button className="w-full sm:w-auto px-10 py-5 text-lg shadow-2xl shadow-primary/30 group">
                          Mulai Melapor
                          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                       </Button>
                    </Link>
                    <Link href="/feed" className="w-full sm:w-auto">
                       <Button variant="secondary" className="w-full sm:w-auto px-10 py-5 text-lg border-slate-200">
                          Lihat Laporan
                       </Button>
                    </Link>
                 </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative"
              >
                 <div className="relative z-10 rounded-[40px] overflow-hidden bg-transparent">
                    <DotLottieReact
                      src="https://lottie.host/6534f77c-88e3-4b8c-9922-769b53030911/XwvyLU0uB3.lottie"
                      loop
                      autoplay
                      className="w-full h-auto scale-110"
                    />
                 </div>
                 {/* Decorative elements */}
                 <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
                 <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-primary/20 rounded-full blur-3xl" />
              </motion.div>
           </div>
        </div>
      </section>

      {/* Trusted By / Social Proof Bar */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16"
          >
            <motion.p variants={fadeInUp} className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">
              TechStack
            </motion.p>
            {["Node.js", "React.js", "Express", "MySQL"].map((name, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                custom={i}
                className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold">{name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
           <motion.div
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-100px" }}
             variants={staggerContainer}
             className="text-center max-w-3xl mx-auto mb-20"
           >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                <Sparkles className="w-3 h-3" />
                Fitur Unggulan
              </motion.div>
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">Mengapa Klesi Service?</motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-slate-500 font-medium">Kami membangun platform ini dengan satu tujuan: mempermudah komunikasi antara warga dan pengelola lingkungan secara modern.</motion.p>
           </motion.div>

           <motion.div
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-50px" }}
             variants={staggerContainer}
             className="grid grid-cols-1 md:grid-cols-3 gap-10"
           >
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  custom={i}
                  whileHover={{ y: -10 }}
                  className="bg-white p-10 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100"
                >
                   <div className={`${f.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-inner`}>
                      <f.icon className="w-8 h-8" />
                   </div>
                   <h3 className="text-2xl font-black text-slate-900 mb-4">{f.title}</h3>
                   <p className="text-slate-500 font-medium leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
           </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-50 rounded-full blur-[150px] -z-10" />
        
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              <Zap className="w-3 h-3" />
              Cara Kerja
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              Semudah <span className="text-primary italic">3 Langkah</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-500 font-medium">
              Proses pelaporan dirancang sesederhana mungkin agar semua warga bisa menggunakannya dengan mudah.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-10 relative"
          >
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-indigo-200 via-amber-200 to-emerald-200" />
            
            {steps.map((step, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                custom={i}
                className="relative text-center group"
              >
                <div className={`relative z-10 w-20 h-20 mx-auto mb-8 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500`}>
                  <step.icon className="w-9 h-9 text-white" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-3 block">Langkah {step.step}</span>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed max-w-sm mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Extended Features Grid */}
      <section className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              <BarChart3 className="w-3 h-3" />
              Fitur Lengkap
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              Semua yang Anda <span className="text-primary italic">Butuhkan</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-500 font-medium">
              Dilengkapi fitur-fitur modern untuk pengalaman pelaporan yang lebih baik dan efisien.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {extendedFeatures.map((f, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                custom={i}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-lg shadow-slate-100/50 group hover:shadow-xl hover:shadow-slate-200/50 transition-shadow duration-500"
              >
                <div className={`${f.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <f.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-32 overflow-hidden">
         <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="bg-slate-900 rounded-[60px] p-16 md:p-24 text-white relative overflow-hidden"
            >
               <Globe className="absolute -right-20 -bottom-20 w-80 h-80 opacity-5" />
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-600/10 to-transparent" />
               
               <div className="relative z-10">
                 <div className="text-center mb-16">
                   <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-4 block">Dampak Nyata</span>
                   <h2 className="text-4xl md:text-5xl font-black tracking-tight">Angka yang <span className="text-primary italic">Berbicara</span></h2>
                 </div>
                 
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16 text-center">
                    {stats.map((s, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="space-y-4"
                      >
                         <div className="bg-white/10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-6">
                            <s.icon className="w-6 h-6 text-primary" />
                         </div>
                         <div className="text-4xl md:text-5xl font-black tracking-tighter">{s.value}</div>
                         <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{s.label}</div>
                      </motion.div>
                    ))}
                 </div>
               </div>
            </motion.div>
         </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              <Heart className="w-3 h-3" />
              Testimoni
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              Kata Mereka Tentang <span className="text-primary italic">Kami</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-500 font-medium">
              Ribuan warga telah merasakan manfaat Klesi Service untuk menyampaikan aspirasi mereka.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                custom={i}
                whileHover={{ y: -8 }}
                className="bg-white p-10 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 relative"
              >
                {/* Quote decoration */}
                <div className="absolute top-8 right-10 text-7xl font-black text-slate-100 leading-none select-none">"</div>
                
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 font-medium leading-relaxed mb-8 relative z-10">{t.text}</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-black text-slate-900">{t.name}</p>
                    <p className="text-sm text-slate-400 font-medium">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              <MessageSquare className="w-3 h-3" />
              FAQ
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">
              Pertanyaan yang <span className="text-primary italic">Sering</span> Diajukan
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-500 font-medium">
              Temukan jawaban untuk pertanyaan umum tentang Klesi Service.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="space-y-4"
          >
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                custom={i}
                className="bg-white rounded-[24px] border border-slate-100 shadow-lg shadow-slate-100/50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left group"
                >
                  <span className="text-lg font-black text-slate-900 group-hover:text-primary transition-colors pr-4">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-8 pb-6">
                        <p className="text-slate-500 font-medium leading-relaxed">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 rounded-[60px] p-16 md:p-24 text-center overflow-hidden"
          >
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <Sparkles className="absolute top-10 left-10 w-20 h-20 text-white/5" />
            <Globe className="absolute bottom-10 right-10 w-32 h-32 text-white/5" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                <Send className="w-3 h-3" />
                Gabung Sekarang
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-6 max-w-3xl mx-auto leading-tight">
                Siap Membuat <span className="italic">Perubahan?</span>
              </h2>
              <p className="text-lg text-indigo-200 font-medium max-w-xl mx-auto mb-10">
                Bergabung dengan ribuan warga Klesi yang telah menggunakan platform ini untuk menyuarakan aspirasi mereka.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                <Link href="/register">
                  <Button className="px-10 py-5 text-lg text-indigo-700 hover:bg-indigo-50 shadow-2xl shadow-black/20 group">
                    Daftar Gratis Sekarang
                    <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Button>
                </Link>
                <Link href="/feed">
                  <Button variant="outline" className="px-10 py-5 text-lg border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                    Lihat Laporan Publik
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-100">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
              {/* Brand */}
              <div className="md:col-span-1">
                <div className="flex items-center gap-3 mb-6">
                  <Logo className="w-6 h-6" size={24} />
                  <span className="text-xl font-black text-slate-900 tracking-tighter">Klesi<span className="text-primary">Service</span></span>
                </div>
                <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">
                  Platform pengaduan masyarakat digital untuk membangun Klesi yang lebih baik bersama-sama.
                </p>
                <div className="flex items-center gap-3">
                  <a href="#" className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/20 hover:bg-indigo-50 transition-all">
                    <Globe className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/20 hover:bg-indigo-50 transition-all">
                    <Mail className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/20 hover:bg-indigo-50 transition-all">
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Links */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-6">Platform</h4>
                <ul className="space-y-4">
                  <li><Link href="/feed" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Laporan Publik</Link></li>
                  <li><Link href="/register" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Daftar Akun</Link></li>
                  <li><Link href="/login" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Masuk</Link></li>
                  <li><Link href="#features" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Fitur</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-6">Informasi</h4>
                <ul className="space-y-4">
                  <li><Link href="#" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Tentang Kami</Link></li>
                  <li><Link href="#how-it-works" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Cara Kerja</Link></li>
                  <li><Link href="#" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Pusat Bantuan</Link></li>
                  <li><Link href="#" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Kontak</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-6">Legal</h4>
                <ul className="space-y-4">
                  <li><Link href="#" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Syarat & Ketentuan</Link></li>
                  <li><Link href="#" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Kebijakan Privasi</Link></li>
                  <li><Link href="#" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Keamanan Data</Link></li>
                  <li><Link href="#" className="text-sm text-slate-500 hover:text-primary font-medium transition-colors">Lisensi</Link></li>
                </ul>
              </div>
            </div>

            <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-slate-300 text-[10px] font-black uppercase tracking-[0.5em]">
                 © 2026 Klesi Service — All Rights Reserved
              </div>
            </div>
         </div>
      </footer>
    </div>
  );
}
