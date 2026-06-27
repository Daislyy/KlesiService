'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function Button({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'primary', 
  size = 'md', 
  isLoading = false, 
  disabled = false,
  className = '',
  icon: Icon
}) {
  const baseStyles = "relative inline-flex items-center justify-center font-black uppercase tracking-widest transition-all duration-300 rounded-2xl overflow-hidden active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100";
  
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-900/10",
    secondary: "bg-white text-slate-900 border-2 border-slate-100 hover:border-primary hover:text-primary shadow-sm",
    outline: "bg-transparent border-2 border-slate-200 text-slate-600 hover:border-primary hover:text-primary",
    ghost: "bg-transparent text-slate-500 hover:bg-slate-50",
    danger: "bg-rose-500 text-white hover:bg-rose-600 shadow-xl shadow-rose-500/20",
  };

  const sizes = {
    sm: "px-4 py-2 text-[10px]",
    md: "px-6 py-3.5 text-xs",
    lg: "px-8 py-4.5 text-sm",
  };

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={isLoading || disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {isLoading ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <>
          {Icon && <Icon className="mr-2 w-4 h-4" />}
          {children}
        </>
      )}
      
      {/* Subtle shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-shine pointer-events-none" />
    </motion.button>
  );
}
