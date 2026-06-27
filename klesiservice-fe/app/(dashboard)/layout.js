'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Home, 
  PlusSquare, 
  MessageCircle, 
  User, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import authService from '@/services/authService';
import Logo from '@/components/ui/Logo';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const storedUser = authService.getStoredUser();
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(storedUser);
    }
  }, [router]);

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  const navItems = [
    { name: 'Eksplorasi', href: '/feed', icon: Home },
    { name: 'Laporan Saya', href: '/my-posts', icon: MessageCircle },
    { name: 'Buat Laporan', href: '/posts/create', icon: PlusSquare },
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Desktop Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-slate-100 transition-all duration-500 ease-in-out ${
          isSidebarOpen ? 'w-72' : 'w-24'
        } hidden lg:block`}
      >
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-12 px-2">
            <div className="p-2 bg-indigo-50 rounded-2xl">
               <Logo className="w-8 h-8" size={32} />
            </div>
            {isSidebarOpen && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-2xl font-black text-slate-900 tracking-tighter italic"
              >
                Klesi<span className="text-primary font-black">Dashboard</span>
              </motion.span>
            )}
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group relative ${
                    isActive 
                      ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                      : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {isSidebarOpen && (
                    <span className="text-sm font-black uppercase tracking-widest">{item.name}</span>
                  )}
                  {isActive && !isSidebarOpen && (
                    <div className="absolute left-0 w-1.5 h-8 bg-white rounded-r-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-slate-50">
             {user.role === 'admin' || user.role === 'super_admin' ? (
                <Link 
                  href="/admin"
                  className="flex items-center gap-4 px-4 py-3.5 mb-2 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 group"
                >
                   <ShieldCheck className="w-5 h-5 text-primary group-hover:rotate-12 transition-transform" />
                   {isSidebarOpen && <span className="text-sm font-black uppercase tracking-widest">Panel Admin</span>}
                </Link>
             ) : null}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all duration-300 group"
            >
              <LogOut className="w-5 h-5 transition-transform group-hover:scale-110" />
              {isSidebarOpen && (
                <span className="text-sm font-black uppercase tracking-widest">Logout</span>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`flex-1 flex flex-col transition-all duration-500 ${isSidebarOpen ? 'lg:ml-72' : 'lg:ml-24'}`}>
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2.5 hover:bg-slate-50 rounded-xl transition-colors hidden lg:block"
            >
              <Menu className="w-5 h-5 text-slate-400" />
            </button>

          </div>

          <div className="flex items-center gap-4">
            <button className="p-2.5 hover:bg-slate-50 rounded-xl transition-colors relative">
              <Bell className="w-5 h-5 text-slate-400" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="w-px h-8 bg-slate-100 mx-2"></div>
            
            <div className="flex items-center gap-3">
               <div className="text-right hidden sm:block">
                  <p className="text-xs font-black text-slate-900">{user.name}</p>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">User Aktif</p>
               </div>
               <div className="w-10 h-10 bg-indigo-50 rounded-2xl flex items-center justify-center text-primary font-black text-xs">
                  {user.name.charAt(0).toUpperCase()}
               </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
