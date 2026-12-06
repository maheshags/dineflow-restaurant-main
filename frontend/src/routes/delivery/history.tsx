import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { CheckCircle2, MapPin, IndianRupee } from 'lucide-react';
import type { Order } from '@/lib/types';
import deliveryService from '@/services/delivery';

export const Route = createFileRoute('/delivery/history')({
    component: DeliveryHistory,
});

function DeliveryHistory() {
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const data = await deliveryService.getOrders();
            setOrders(data);
        } catch {
            setOrders([]);
        }
    };

    const completed = orders
        .filter(o => ['delivered', 'completed'].includes(o.orderStatus))
        .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));

    return (
        <div className="px-5 pt-6 pb-6">
            <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Your activity</p>
                <h1 className="font-display font-bold text-2xl mt-1">Delivery history</h1>
                <p className="text-sm text-muted-foreground mt-1">A record of your completed orders.</p>
            </div>
            {completed.length === 0 ? (
                <div className="rounded-2xl bg-card border border-border p-8 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-success/10 text-success flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h2 className="font-semibold text-foreground">No completed deliveries yet</h2>
                    <p className="text-sm text-muted-foreground mt-1">Your completed orders will appear here.</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {completed.map(o => (
                        <div key={o.id} className="rounded-2xl bg-card border border-border p-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-mono text-muted-foreground">#{o.id.slice(-6).toUpperCase()}</p>
                                    <p className="font-semibold text-foreground mt-1">{o.customerName}</p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-success bg-success/10 border border-success/15 rounded-full px-3 py-1.5">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Delivered
                                </span>
                            </div>
                            <div className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-primary" />
                                <span>{o.deliveryAddress}</span>
                            </div>
                            <div className="mt-3 pt-3 border-t border-border flex justify-between items-center text-xs">
                                <span className="text-muted-foreground">{new Date(o.updatedAt).toLocaleString()}</span>
                                <span className="inline-flex items-center font-semibold text-foreground"><IndianRupee className="w-3 h-3" />{o.totalAmount}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
