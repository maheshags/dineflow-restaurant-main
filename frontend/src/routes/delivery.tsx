import { createFileRoute, Outlet, Link, useLocation, Navigate } from '@tanstack/react-router';
import { Home, History, User } from 'lucide-react';
import { DeliveryAuthProvider, useDeliveryAuth } from '@/hooks/use-delivery-auth';
import { useDeliveryNotifications } from '@/hooks/use-notifications';
import { motion } from 'framer-motion';

export const Route = createFileRoute('/delivery')({
    component: DeliveryLayout,
    head: () => ({
        meta: [
            { title: 'Spice Garden — Delivery Partner' },
            { name: 'description', content: 'Manage your deliveries' },
        ],
    }),
});

function DeliveryLayout() {
    return (
        <DeliveryAuthProvider>
            <DeliveryShell />
        </DeliveryAuthProvider>
    );
}

const PUBLIC_PATHS = ['/delivery/login'];

function DeliveryShell() {
    const location = useLocation();
    const { isAuthed, personId } = useDeliveryAuth();
    const isPublic = PUBLIC_PATHS.includes(location.pathname);

    // Enable delivery notifications only after login.
    useDeliveryNotifications(personId, isAuthed && !isPublic);

    if (!isAuthed && !isPublic) {
        return <Navigate to="/delivery/login" />;
    }

    // Login screen renders its own full-screen layout
    if (isPublic) {
        return <Outlet />;
    }

    return (
        <div className="min-h-[100dvh] bg-background text-foreground flex justify-center font-body">
            {/* App frame — mobile-first, max width like an APK on a phone */}
            <div className="w-full max-w-[480px] min-h-[100dvh] bg-background relative flex flex-col shadow-2xl overflow-x-hidden">
                <main className="flex-1 pb-24">
                    <Outlet />
                </main>
                <BottomNav />
            </div>
        </div>
    );
}

type DeliveryTab = {
    to: '/delivery' | '/delivery/history' | '/delivery/profile';
    label: string;
    icon: typeof Home;
    exact: boolean;
};

const tabs: DeliveryTab[] = [
    { to: '/delivery', label: 'Home', icon: Home, exact: true },
    { to: '/delivery/history', label: 'History', icon: History, exact: false },
    { to: '/delivery/profile', label: 'Profile', icon: User, exact: false },
];

function BottomNav() {
    const location = useLocation();

    return (
        <nav aria-label="Delivery app navigation" className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-background/90 border-t border-border backdrop-blur-xl z-40">
            <div className="flex items-center justify-around px-2 pt-2 pb-3 safe-bottom">
                {tabs.map(tab => {
                    const isActive = tab.exact
                        ? location.pathname === tab.to
                        : location.pathname.startsWith(tab.to);
                    const Icon = tab.icon;
                    return (
                        <Link
                            key={tab.to}
                            to={tab.to}
                            aria-current={isActive ? 'page' : undefined}
                            className="flex min-h-11 min-w-[72px] flex-col items-center justify-center gap-1 px-3 py-1 relative"
                        >
                            <div className="relative">
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-pill-delivery"
                                        className="absolute -inset-2 bg-primary/15 rounded-2xl"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <Icon
                                    className={`w-5 h-5 relative z-10 transition-colors ${isActive ? 'text-primary' : 'text-white/50'}`}
                                />
                            </div>
                            <span className={`text-[10px] font-medium relative z-10 ${isActive ? 'text-primary' : 'text-white/50'}`}>
                                {tab.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
