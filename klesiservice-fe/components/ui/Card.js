'use client';

import { motion } from 'framer-motion';

export default function Card({ 
  children, 
  className = '', 
  padding = 'p-6',
  animate = true,
  hover = false
}) {
  const Component = animate ? motion.div : 'div';
  
  return (
    <Component
      initial={animate ? { opacity: 0, y: 10 } : undefined}
      whileInView={animate ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true }}
      className={`bg-white rounded-[32px] border border-slate-100/60 shadow-sm ${padding} ${
        hover ? 'hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 hover:-translate-y-1' : ''
      } ${className}`}
    >
      {children}
    </Component>
  );
}
