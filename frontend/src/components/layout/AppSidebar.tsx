import { useState } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, ShoppingCart, UtensilsCrossed, Layers, Package,
  Users, Star, CreditCard, BarChart3, Settings, ChevronLeft, ChevronRight, LogOut, Bike, Menu, X,
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/orders', icon: ShoppingCart, label: 'Orders' },
  { to: '/dashboard/menu', icon: UtensilsCrossed, label: 'Menu' },
  { to: '/dashboard/categories', icon: Layers, label: 'Categories' },
  { to: '/dashboard/inventory', icon: Package, label: 'Inventory' },
  { to: '/dashboard/customers', icon: Users, label: 'Customers' },
  { to: '/dashboard/delivery', icon: Bike, label: 'Delivery Team' },
  { to: '/dashboard/reviews', icon: Star, label: 'Reviews' },
  { to: '/dashboard/payments', icon: CreditCard, label: 'Payments' },
  { to: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
] as const;

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { logout } = useAuth();

  const isActive = (to: string) => location.pathname === to ||
    (to !== '/dashboard' && location.pathname.startsWith(to));

  return (
    <>
    <div className="fixed inset-x-0 top-0 z-40 border-b border-sidebar-border bg-sidebar-bg/95 backdrop-blur-xl lg:hidden">
      <details className="group">
        <summary aria-label="Toggle dashboard navigation" className="flex h-14 list-none cursor-pointer items-center gap-3 px-4 [&::-webkit-details-marker]:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">S</div>
          <span className="font-display font-bold text-sidebar-foreground">Spice Garden</span>
          <span className="ml-auto text-sidebar-foreground/80">
            <Menu className="h-5 w-5 group-open:hidden" />
            <X className="hidden h-5 w-5 group-open:block" />
          </span>
        </summary>
        <div className="border-t border-sidebar-border bg-sidebar-bg px-3 py-3 shadow-xl">
          <nav aria-label="Admin navigation" className="max-h-[calc(100dvh-8rem)] overflow-y-auto space-y-1">
            {navItems.map((item, index) => {
              const active = item.to === '/dashboard'
                ? location.pathname === '/dashboard'
                : isActive(item.to);
              const section = index === 0 ? 'Workspace' : index === 1 ? 'Operations' : index === 4 ? 'Management' : index === 8 ? 'Business' : null;

              return (
                <div key={item.to}>
                  {section && <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/50">{section}</p>}
                  <Link
                    to={item.to}
                    onClick={event => {
                      const details = event.currentTarget.closest('details');
                      if (details) details.open = false;
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${active
                      ? 'bg-primary text-primary-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                    }`}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {item.label}
                  </Link>
                </div>
              );
            })}
          </nav>
          <button
            onClick={event => {
              const details = event.currentTarget.closest('details');
              if (details) details.open = false;
              logout();
            }}
            className="mt-3 flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-destructive/15 hover:text-destructive"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </details>
    </div>
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="relative hidden flex-col border-r border-sidebar-border bg-sidebar-bg h-screen sticky top-0 overflow-hidden lg:flex"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border">
        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg shrink-0">
          S
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="font-display font-bold text-sidebar-foreground whitespace-nowrap overflow-hidden"
            >
              Spice Garden
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav aria-label="Admin navigation" className="flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-thin">
        {navItems.map((item, index) => {
          const active = item.to === '/dashboard'
            ? location.pathname === '/dashboard'
            : isActive(item.to);
          const section = index === 0 ? 'Workspace' : index === 1 ? 'Operations' : index === 4 ? 'Management' : index === 8 ? 'Business' : null;

          return (
            <div key={item.to}>
              {!collapsed && section && <p className="px-3 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/45">{section}</p>}
              <Link
                to={item.to}
                aria-current={active ? 'page' : undefined}
                title={collapsed ? item.label : undefined}
                className={`flex min-h-11 items-center gap-3 px-3 rounded-xl text-sm font-medium transition-all duration-150 group
                  ${active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                  }`}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            </div>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-2 pb-4">
        <button
          onClick={logout}
          className="flex min-h-11 items-center gap-3 px-3 rounded-xl text-sm font-medium text-sidebar-foreground hover:bg-destructive/15 hover:text-destructive transition-colors w-full"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className={`absolute ${collapsed ? 'top-16 right-4' : 'top-3 right-3'} w-10 h-10 rounded-xl bg-card border border-border shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors z-10`}
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </motion.aside>
    </>
  );
}