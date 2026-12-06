import { Search } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

interface TopNavbarProps {
  title: string;
  subtitle?: string;
}

export function TopNavbar({ title, subtitle }: TopNavbarProps) {
  const navigate = useNavigate();

  return (
    <header className="min-h-16 bg-card/95 border-b border-border flex items-center justify-between gap-4 px-4 sm:px-6 sticky top-14 lg:top-0 z-20 backdrop-blur-xl">
      <div className="min-w-0 py-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Spice Garden <span className="text-border">/</span> Admin</p>
        <h1 className="text-xl font-display font-bold text-foreground truncate">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="h-11 w-56 rounded-xl border border-input bg-surface-elevated pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 transition"
          />
        </div>
        <button
          type="button"
          aria-label="Open admin settings"
          onClick={() => navigate({ to: '/dashboard/settings' })}
          className="w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm cursor-pointer hover:brightness-110 transition"
        >
          RK
        </button>
      </div>
    </header>
  );
}
