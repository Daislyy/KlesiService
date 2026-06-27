'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Reusable SearchBar component with multiple variants.
 * 
 * @param {string} value - Controlled search value
 * @param {function} onChange - Callback when search value changes
 * @param {string} placeholder - Placeholder text
 * @param {string} variant - Visual variant: 'default' | 'header' | 'compact'
 * @param {string} className - Additional CSS classes for the wrapper
 * @param {string} inputClassName - Additional CSS classes for the input
 * @param {number} debounceMs - Debounce delay in milliseconds (0 = no debounce)
 * @param {function} onSubmit - Optional callback on Enter key press
 * @param {boolean} autoFocus - Whether to auto-focus the input
 * @param {string} id - Unique ID for the input element
 */
export default function SearchBar({
  value = '',
  onChange,
  placeholder = 'Cari...',
  variant = 'default',
  className = '',
  inputClassName = '',
  debounceMs = 0,
  onSubmit,
  autoFocus = false,
  id,
  ...props
}) {
  const [localValue, setLocalValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);
  const debounceTimer = useRef(null);
  const inputRef = useRef(null);

  // Sync external value changes
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const emitChange = useCallback((newValue) => {
    if (onChange) {
      if (debounceMs > 0) {
        if (debounceTimer.current) clearTimeout(debounceTimer.current);
        debounceTimer.current = setTimeout(() => {
          onChange(newValue);
        }, debounceMs);
      } else {
        onChange(newValue);
      }
    }
  }, [onChange, debounceMs]);

  // Cleanup debounce timer
  useEffect(() => {
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, []);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    emitChange(newValue);
  };

  const handleClear = () => {
    setLocalValue('');
    if (onChange) onChange('');
    if (inputRef.current) inputRef.current.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && onSubmit) {
      e.preventDefault();
      onSubmit(localValue);
    }
    if (e.key === 'Escape') {
      handleClear();
    }
  };

  // Variant-specific styles
  const variantStyles = {
    default: {
      wrapper: 'relative w-full',
      input: 'w-full bg-white border border-slate-200 rounded-2xl pl-11 pr-10 py-3.5 text-sm font-medium outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm shadow-slate-200/50',
      icon: 'absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400',
      iconFocused: 'text-primary',
    },
    header: {
      wrapper: 'relative',
      input: 'bg-slate-50 border-none rounded-xl pl-10 pr-10 py-2 text-sm focus:ring-2 focus:ring-primary/10 transition-all w-64 font-medium',
      icon: 'absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300',
      iconFocused: 'text-primary',
    },
    compact: {
      wrapper: 'relative w-full',
      input: 'w-full bg-white border border-slate-200 rounded-2xl pl-11 pr-10 py-3 text-sm font-medium outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all',
      icon: 'absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400',
      iconFocused: 'text-primary',
    },
  };

  const styles = variantStyles[variant] || variantStyles.default;

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <Search 
        className={`${styles.icon} transition-colors duration-200 ${
          isFocused ? styles.iconFocused : ''
        }`} 
      />
      <input
        ref={inputRef}
        id={id}
        type="text"
        placeholder={placeholder}
        value={localValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoFocus={autoFocus}
        className={`${styles.input} ${inputClassName}`}
        {...props}
      />
      <AnimatePresence>
        {localValue && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            onClick={handleClear}
            type="button"
            className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-300 hover:text-slate-500 hover:bg-slate-100 transition-colors`}
            aria-label="Hapus pencarian"
          >
            <X className="w-3.5 h-3.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
