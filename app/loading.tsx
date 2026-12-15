export default function Loading() {
  return (
    <div className="w-full min-h-[50vh] flex flex-col items-center justify-center p-6 relative">
      {/* Sleek top progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-200 overflow-hidden">
        <div className="h-full bg-primary animate-pulse w-full origin-left" />
      </div>

      {/* Lightweight skeleton placeholder */}
      <div className="w-full max-w-4xl space-y-6 animate-pulse">
        <div className="h-8 bg-slate-200/70 rounded-lg w-1/3" />
        <div className="space-y-3">
          <div className="h-4 bg-slate-200/50 rounded w-full" />
          <div className="h-4 bg-slate-200/50 rounded w-5/6" />
          <div className="h-4 bg-slate-200/50 rounded w-4/6" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <div className="h-40 bg-slate-200/40 rounded-xl" />
          <div className="h-40 bg-slate-200/40 rounded-xl" />
          <div className="h-40 bg-slate-200/40 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
