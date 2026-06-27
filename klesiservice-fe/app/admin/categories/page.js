'use client';

import { useEffect, useState } from 'react';
import { Plus, Trash2, Tag, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import categoryService from '@/services/categoryService';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Table, THead, TBody, TR, TD } from '@/components/ui/Table';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import SearchBar from '@/components/ui/SearchBar';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchCategories = async () => {
    try {
      const res = await categoryService.getAll();
      setCategories(res.data || []);
    } catch (err) {
      console.error('Gagal memuat kategori');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Nama kategori wajib diisi.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await categoryService.create(name);
      setName('');
      await fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal membuat kategori.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin hapus kategori ini? Tindakan ini tidak dapat dibatalkan.')) return;
    try {
      await categoryService.delete(id);
      await fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menghapus kategori.');
    }
  };

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Kelola Kategori</h1>
          <p className="text-slate-500 font-medium mt-1">Atur kategori laporan untuk pengelompokan yang lebih baik</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Create Category Form */}
        <Card className="lg:col-span-1 p-8 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-indigo-50 text-primary rounded-xl">
              <Plus className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Tambah Kategori</h2>
          </div>

          <form onSubmit={handleCreate} className="space-y-6">
            <Input
              label="Nama Kategori"
              placeholder="Contoh: Infrastruktur"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={Tag}
              error={error}
            />
            
            <Button
              type="submit"
              isLoading={isSubmitting}
              className="w-full py-4 shadow-lg shadow-primary/20"
            >
              Simpan Kategori
            </Button>
          </form>

          <div className="mt-8 p-4 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
            <p className="text-[11px] text-amber-700 font-medium leading-relaxed">
              Kategori yang ditambahkan akan langsung tersedia bagi pengguna saat membuat laporan baru.
            </p>
          </div>
        </Card>

        {/* Categories List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-4">
             <SearchBar
               id="categories-search"
               value={searchQuery}
               onChange={setSearchQuery}
               placeholder="Cari kategori..."
               variant="compact"
               className="flex-1"
               debounceMs={300}
             />
          </div>

          {loading ? (
            <Card className="p-0 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
               <LoadingSkeleton type="table" count={5} />
            </Card>
          ) : filteredCategories.length === 0 ? (
            <EmptyState 
              title="Kategori Tidak Ditemukan"
              description={searchQuery ? `Tidak ada hasil untuk "${searchQuery}"` : "Belum ada kategori yang ditambahkan."}
              icon={Tag}
            />
          ) : (
            <Card className="p-0 border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
              <Table>
                <THead>
                  <TR>
                    <TD isHeader className="w-20">ID</TD>
                    <TD isHeader>Nama Kategori</TD>
                    <TD isHeader className="text-right">Aksi</TD>
                  </TR>
                </THead>
                <TBody>
                  <AnimatePresence mode="popLayout">
                    {filteredCategories.map((cat) => (
                      <TR key={cat.id}>
                        <TD className="text-slate-400 font-mono text-xs">#{cat.id}</TD>
                        <TD>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400">
                              <Tag className="w-4 h-4" />
                            </div>
                            <span className="font-bold text-slate-700">{cat.name}</span>
                          </div>
                        </TD>
                        <TD className="text-right">
                          <button
                            onClick={() => handleDelete(cat.id)}
                            className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all group"
                            title="Hapus Kategori"
                          >
                            <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                          </button>
                        </TD>
                      </TR>
                    ))}
                  </AnimatePresence>
                </TBody>
              </Table>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
