'use client';

import { motion } from 'framer-motion';
import { PackageOpen } from 'lucide-react';
import Button from './Button';

export default function EmptyState({ 
  title = "Tidak ada data ditemukan", 
  description = "Belum ada informasi yang dapat ditampilkan saat ini.", 
  icon: Icon = PackageOpen,
  actionLabel,
  onAction,
  className = "" 
}) {
  return (
    <div className={`flex flex-col items-center justify-center py-20 px-6 text-center ${className}`}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 15 }}
        className="w-24 h-24 bg-slate-100 rounded-[40px] flex items-center justify-center text-slate-400 mb-8"
      >
        <Icon size={48} strokeWidth={1.5} />
      </motion.div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 max-w-sm mb-8">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="secondary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
