export default function StatusBadge({ status }) {
  const configs = {
    pending: {
      bg: 'bg-amber-50',
      text: 'text-amber-600',
      border: 'border-amber-100',
      dot: 'bg-amber-400',
      label: 'Menunggu'
    },
    in_progress: {
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      border: 'border-blue-100',
      dot: 'bg-blue-400',
      label: 'Proses'
    },
    resolved: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-600',
      border: 'border-emerald-100',
      dot: 'bg-emerald-400',
      label: 'Selesai'
    },
    rejected: {
      bg: 'bg-rose-50',
      text: 'text-rose-600',
      border: 'border-rose-100',
      dot: 'bg-rose-400',
      label: 'Ditolak'
    },
  };

  const config = configs[status] || {
    bg: 'bg-slate-100',
    text: 'text-slate-600',
    border: 'border-slate-200',
    dot: 'bg-slate-400',
    label: status
  };

  return (
    <span className={`
      inline-flex items-center gap-1.5 px-3 py-1 rounded-full 
      text-[10px] font-black uppercase tracking-widest border shadow-sm
      ${config.bg} ${config.text} ${config.border}
    `}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} animate-pulse shadow-[0_0_8px_rgba(0,0,0,0.1)]`}></span>
      {config.label}
    </span>
  );
}
