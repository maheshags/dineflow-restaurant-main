import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { useDeliveryAuth } from '@/hooks/use-delivery-auth';
import { LogOut, Phone, Mail, Bike, Star, ShieldCheck } from 'lucide-react';
import type { DeliveryPerson, Order } from '@/lib/types';
import deliveryService from '@/services/delivery';
import { toast } from 'sonner';

export const Route = createFileRoute('/delivery/profile')({
    component: DeliveryProfile,
});

function DeliveryProfile() {
    const { user, signOut } = useDeliveryAuth();
    const navigate = useNavigate();
    const [me, setMe] = useState<DeliveryPerson | null>(user);
    const [orders, setOrders] = useState<Order[]>([]);
    const [ordersState, setOrdersState] = useState<'loading' | 'loaded' | 'error'>('loading');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const [profileResult, ordersResult] = await Promise.allSettled([
            deliveryService.getProfile(),
            deliveryService.getOrders(),
        ]);

        if (profileResult.status === 'fulfilled') {
            setMe(profileResult.value);
        } else {
            toast.error(profileResult.reason instanceof Error ? profileResult.reason.message : 'Failed to load profile');
        }

        if (ordersResult.status === 'fulfilled') {
            setOrders(ordersResult.value);
            setOrdersState('loaded');
        } else {
            setOrdersState('error');
            toast.error(ordersResult.reason instanceof Error ? ordersResult.reason.message : 'Failed to load delivery orders');
        }
    };

    if (!me) return null;

    const done = orders.filter(o => ['delivered', 'completed'].includes(o.orderStatus)).length;
    const active = orders.filter(o => !['delivered', 'completed', 'cancelled'].includes(o.orderStatus)).length;

    const onLogout = () => {
        signOut();
        navigate({ to: '/delivery/login' });
    };

    return (
        <div className="px-5 pt-6 pb-6">
            <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Your account</p>
                <h1 className="font-display font-bold text-2xl mt-1">Profile</h1>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-card border border-border p-6 text-center shadow-sm">
                <div className="w-20 h-20 rounded-2xl mx-auto bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold shadow-sm">
                    {me.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <h2 className="mt-4 font-display font-bold text-xl">{me.name}</h2>
                <p className="text-sm text-muted-foreground mt-1">{me.vehicle}</p>
                <div className="mt-3 inline-flex items-center gap-1.5 text-sm text-warning">
                    <Star className="w-4 h-4 fill-current" /> {me.rating.toFixed(1)} rating
                </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
                <Stat label="Total" value={me.totalDeliveries || (ordersState === 'loaded' ? done : '—')} />
                <Stat label="Done" value={ordersState === 'loaded' ? done : '—'} />
                <Stat label="Active" value={ordersState === 'loaded' ? active : '—'} />
            </div>

            <div className="mt-4 rounded-2xl bg-card border border-border divide-y divide-border overflow-hidden">
                <Row icon={<Phone className="w-4 h-4 text-primary" />} label="Phone" value={me.phone} />
                <Row icon={<Mail className="w-4 h-4 text-primary" />} label="Email" value={me.email} />
                <Row icon={<Bike className="w-4 h-4 text-primary" />} label="Vehicle" value={me.vehicle} />
                <Row icon={<ShieldCheck className="w-4 h-4 text-primary" />} label="Status" value={me.status} />
            </div>

            <button
                onClick={onLogout}
                className="mt-6 w-full h-12 rounded-xl border border-destructive/20 bg-destructive/10 text-destructive font-semibold text-sm flex items-center justify-center gap-2 hover:bg-destructive/15 transition-colors"
            >
                <LogOut className="w-4 h-4" /> Sign Out
            </button>
        </div>
    );
}

function Stat({ label, value }: { label: string; value: number | string }) {
    return (
        <div className="rounded-2xl bg-card border border-border p-3 text-center">
            <p className="text-lg font-bold">{value}</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</p>
        </div>
    );
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">{icon}</div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
                <p className="text-sm text-foreground truncate">{value}</p>
            </div>
        </div>
    );
}
