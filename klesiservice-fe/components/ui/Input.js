'use client';

import { motion } from 'framer-motion';

export default function Input({ 
  label, 
  error, 
  icon: Icon, 
  className = '', 
  type = 'text',
  ...props 
}) {
  return (
    <div className="w-full space-y-2.5">
      {label && (
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-colors">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <input
          type={type}
          className={`
            w-full bg-slate-50/50 border border-slate-200 rounded-2xl 
            py-4 px-4 ${Icon ? 'pl-12' : 'pl-6'} 
            text-sm font-bold text-slate-700 outline-none 
            focus:ring-4 focus:ring-primary/5 focus:border-primary 
            transition-all placeholder:text-slate-300 placeholder:font-medium
            ${error ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-50' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <motion.p 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xs font-black text-rose-500 ml-1"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
