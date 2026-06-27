'use client';

export function Table({ children, className = '' }) {
  return (
    <div className="w-full overflow-x-auto rounded-[32px] border border-slate-100 bg-white shadow-sm">
      <table className={`w-full text-left border-collapse ${className}`}>
        {children}
      </table>
    </div>
  );
}

export function THead({ children }) {
  return (
    <thead className="bg-slate-50/50 border-b border-slate-100">
      {children}
    </thead>
  );
}

export function TBody({ children }) {
  return (
    <tbody className="divide-y divide-slate-50">
      {children}
    </tbody>
  );
}

export function TH({ children, className = '' }) {
  return (
    <th className={`px-6 py-5 text-xs font-black text-slate-400 uppercase tracking-widest ${className}`}>
      {children}
    </th>
  );
}

export function TR({ children, className = '', hover = true }) {
  return (
    <tr className={`
      transition-colors duration-200
      ${hover ? 'hover:bg-slate-50/50' : ''}
      ${className}
    `}>
      {children}
    </tr>
  );
}

export function TD({ children, className = '' }) {
  return (
    <td className={`px-6 py-5 text-sm text-slate-600 font-medium ${className}`}>
      {children}
    </td>
  );
}
