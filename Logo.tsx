import { Sparkles } from 'lucide-react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-accent to-emerald-600 shadow-[0_0_20px_-4px_rgba(16,185,129,0.6)]">
        <Sparkles className="h-4 w-4 text-black" strokeWidth={2.5} />
      </div>
      <span className="text-[17px] font-bold tracking-tight text-text">FIC</span>
    </div>
  );
}
