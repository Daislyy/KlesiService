'use client';

export default function LoadingSkeleton({ 
  type = 'card', 
  count = 1, 
  className = '' 
}) {
  const skeletons = {
    card: (
      <div className={`bg-white border border-slate-100 rounded-[32px] p-6 space-y-4 ${className}`}>
        <div className="flex gap-3 items-center">
          <div className="w-12 h-12 bg-slate-100 rounded-2xl animate-pulse"></div>
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-slate-100 rounded-full w-1/3 animate-pulse"></div>
            <div className="h-3 bg-slate-100 rounded-full w-1/4 animate-pulse"></div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-slate-100 rounded-full w-full animate-pulse"></div>
          <div className="h-4 bg-slate-100 rounded-full w-5/6 animate-pulse"></div>
        </div>
      </div>
    ),
    tableRow: (
      <div className={`flex items-center gap-4 py-5 px-6 border-b border-slate-50 ${className}`}>
        <div className="w-8 h-8 bg-slate-100 rounded-lg animate-pulse"></div>
        <div className="h-4 bg-slate-100 rounded-full flex-1 animate-pulse"></div>
        <div className="h-4 bg-slate-100 rounded-full w-24 animate-pulse"></div>
        <div className="h-8 bg-slate-100 rounded-full w-16 animate-pulse"></div>
      </div>
    ),
    stat: (
      <div className={`bg-white border border-slate-100 rounded-[32px] p-8 space-y-4 ${className}`}>
        <div className="w-14 h-14 bg-slate-100 rounded-2xl animate-pulse"></div>
        <div className="h-3 bg-slate-100 rounded-full w-1/2 animate-pulse"></div>
        <div className="h-10 bg-slate-100 rounded-full w-2/3 animate-pulse"></div>
      </div>
    ),
    list: (
      <div className={`flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 ${className}`}>
        <div className="w-10 h-10 bg-slate-200 rounded-xl animate-pulse"></div>
        <div className="space-y-2 flex-1">
          <div className="h-3 bg-slate-200 rounded-full w-1/4 animate-pulse"></div>
          <div className="h-3 bg-slate-200 rounded-full w-1/2 animate-pulse"></div>
        </div>
      </div>
    )
  };

  return (
    <div className="space-y-4 w-full">
      {[...Array(count)].map((_, i) => (
        <div key={i}>{skeletons[type]}</div>
      ))}
    </div>
  );
}
