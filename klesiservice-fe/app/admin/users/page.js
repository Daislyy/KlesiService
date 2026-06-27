'use client';

import { useEffect, useState } from 'react';
import { 
  Users, 
  Shield, 
  User as UserIcon, 
  Trash2, 
  ShieldCheck, 
  Mail, 
  Calendar, 
  Plus, 
  Edit3, 
  AlertCircle,
  X,
  Lock,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import userService from '@/services/userService';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import { Table, THead, TBody, TR, TD } from '@/components/ui/Table';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import SearchBar from '@/components/ui/SearchBar';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalError, setModalError] = useState('');

  const fetchUsers = async () => {
    try {
      const res = await userService.getAll();
      setUsers(res.users || []);
    } catch (err) {
      console.error('Gagal memuat data pengguna');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const openModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ name: user.name, email: user.email, password: '', role: user.role });
    } else {
      setEditingUser(null);
      setFormData({ name: '', email: '', password: '', role: 'user' });
    }
    setModalError('');
    setIsModalOpen(true);
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setModalError('');

    try {
      if (editingUser) {
        await userService.update(editingUser.id, formData);
      } else {
        if (!formData.password) throw new Error('Password wajib diisi untuk pengguna baru.');
        await userService.create(formData);
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (err) {
      setModalError(err.response?.data?.message || err.message || 'Gagal menyimpan data.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin hapus pengguna ini? Tindakan ini tidak dapat dibatalkan.')) return;
    try {
      await userService.delete(id);
      await fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menghapus pengguna.');
    }
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'super_admin':
        return <span className="bg-slate-900 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-fit shadow-lg shadow-slate-900/10"><ShieldCheck className="w-3 h-3 text-primary" /> Super Admin</span>;
      case 'admin':
        return <span className="bg-indigo-50 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-fit border border-indigo-100"><Shield className="w-3 h-3" /> Admin</span>;
      default:
        return <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-fit border border-slate-200"><UserIcon className="w-3 h-3" /> User</span>;
    }
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Manajemen Pengguna</h1>
          <p className="text-slate-500 font-medium mt-1">Kelola akun dan hak akses pengguna dalam sistem</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
           <SearchBar
              id="users-search"
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cari nama atau email..."
              variant="compact"
              className="w-full sm:w-64"
              debounceMs={300}
           />
           <Button onClick={() => openModal()} className="w-full sm:w-auto px-6 py-3 shadow-lg shadow-primary/20">
              <Plus className="w-5 h-5 mr-2" />
              Tambah Pengguna
           </Button>
        </div>
      </motion.div>

      {loading ? (
        <Card className="p-0 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
           <LoadingSkeleton type="table" count={8} />
        </Card>
      ) : filteredUsers.length === 0 ? (
        <EmptyState 
          title="Pengguna Tidak Ditemukan"
          description={searchQuery ? `Tidak ada hasil untuk "${searchQuery}"` : "Belum ada pengguna yang terdaftar."}
          icon={Users}
        />
      ) : (
        <Card className="p-0 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          <Table>
            <THead>
              <TR>
                <TD isHeader className="pl-8">Informasi Pengguna</TD>
                <TD isHeader>Role / Akses</TD>
                <TD isHeader>Tanggal Bergabung</TD>
                <TD isHeader className="text-right pr-8">Aksi</TD>
              </TR>
            </THead>
            <TBody>
              <AnimatePresence mode="popLayout">
                {filteredUsers.map((user) => (
                  <TR key={user.id}>
                    <TD className="pl-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-50 to-slate-100 rounded-2xl flex items-center justify-center text-primary font-black text-lg border border-white shadow-sm shrink-0">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="font-black text-slate-900 truncate">{user.name}</p>
                          <div className="flex items-center gap-2 text-slate-400 mt-0.5">
                             <Mail className="w-3 h-3" />
                             <p className="text-xs font-medium truncate">{user.email}</p>
                          </div>
                        </div>
                      </div>
                    </TD>
                    <TD>
                      {getRoleBadge(user.role)}
                    </TD>
                    <TD>
                      <div className="flex items-center gap-2 text-slate-500 font-medium text-sm">
                         <Calendar className="w-4 h-4 text-slate-300" />
                         {new Date(user.created_at || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </div>
                    </TD>
                    <TD className="pr-8 text-right">
                       <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openModal(user)}
                            className="p-2.5 text-slate-300 hover:text-primary hover:bg-indigo-50 rounded-xl transition-all group"
                            title="Edit Pengguna"
                          >
                            <Edit3 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                          </button>
                          <button
                            onClick={() => handleDelete(user.id)}
                            disabled={user.role === 'super_admin'}
                            className={`p-2.5 rounded-xl transition-all group ${
                              user.role === 'super_admin' 
                                ? 'text-slate-100 cursor-not-allowed opacity-30' 
                                : 'text-slate-300 hover:text-rose-500 hover:bg-rose-50'
                            }`}
                            title={user.role === 'super_admin' ? "Super Admin tidak dapat dihapus" : "Hapus Pengguna"}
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

      {/* CRUD Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingUser ? 'Edit Pengguna' : 'Tambah Pengguna Baru'}
      >
        <form onSubmit={handleModalSubmit} className="space-y-6">
          {modalError && (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 text-rose-600 text-sm font-bold">
               <AlertCircle className="w-5 h-5 shrink-0" />
               {modalError}
            </div>
          )}

          <div className="space-y-6">
            <Input 
              label="Nama Lengkap"
              placeholder="Masukkan nama pengguna..."
              icon={UserIcon}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            
            <Input 
              label="Alamat Email"
              type="email"
              placeholder="nama@email.com"
              icon={Mail}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <Input 
              label={editingUser ? "Kata Sandi (Kosongkan jika tidak diubah)" : "Kata Sandi"}
              type="password"
              placeholder="••••••••"
              icon={Lock}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required={!editingUser}
            />

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Hak Akses (Role)</label>
              <div className="grid grid-cols-3 gap-3">
                {['user', 'admin', 'super_admin'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: r })}
                    className={`py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                      formData.role === r 
                        ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                        : 'bg-slate-50 border-slate-200 text-slate-400 hover:border-slate-300'
                    }`}
                  >
                    {r.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 flex gap-3">
            <Button 
              variant="secondary" 
              onClick={() => setIsModalOpen(false)} 
              className="flex-1"
              disabled={isSubmitting}
            >
              Batal
            </Button>
            <Button 
              type="submit" 
              className="flex-1" 
              isLoading={isSubmitting}
            >
              {editingUser ? 'Simpan Perubahan' : 'Tambah Pengguna'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
