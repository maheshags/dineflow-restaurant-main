import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { ArrowLeft, ChefHat, Bike, CheckCircle2, Clock, Package, RefreshCw, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Route = createFileRoute('/user/orders')({
    component: UserOrders,
});

import API_BASE_URL from '../../services/api';

const stages = [
    { key: 'placed', label: 'Order Placed', icon: Package },
    { key: 'preparing', label: 'Preparing', icon: ChefHat },
    { key: 'ontheway', label: 'On the way', icon: Bike },
    { key: 'delivered', label: 'Delivered', icon: CheckCircle2 },
];

function statusToStage(s: string): number {
    const status = s.toLowerCase();
    if (['pending', 'accepted'].includes(status)) return 0;
    if (['preparing', 'ready'].includes(status)) return 1;
    if (['assigned', 'picked', 'out_for_delivery'].includes(status)) return 2;
    if (status === 'delivered') return 3;
    if (status === 'cancelled') return -1; // -1 for not applicable
    return 0;
}

function getBadgeColor(s: string): string {
    const status = s.toLowerCase();
    switch (status) {
        case 'pending': return 'bg-warning/10 text-warning border border-warning/20';
        case 'preparing': return 'bg-primary/10 text-primary border border-primary/20';
        case 'out_for_delivery': return 'bg-info/10 text-info border border-info/20';
        case 'delivered': return 'bg-success/10 text-success border border-success/20';
        case 'cancelled': return 'bg-destructive/10 text-destructive border border-destructive/20';
        default: return 'bg-primary/10 text-primary border border-primary/20';
    }
}

function UserOrders() {
    const navigate = useNavigate();
    const [tab, setTab] = useState<'active' | 'past'>('active');
    
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [refreshing, setRefreshing] = useState(false);

    const fetchOrders = async () => {
        setError('');
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate({ to: '/user/login' });
                return;
            }
            
            const res = await fetch(`${API_BASE_URL}/orders/my-orders`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            
            if (!res.ok) {
                throw new Error(data.message || 'Failed to fetch orders');
            }
            // Backend already returns latest orders first via sort({ createdAt: -1 })
            setOrders(data.data || []);
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Error fetching orders');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [navigate]);

    const handleRefresh = () => {
        setRefreshing(true);
        fetchOrders();
    };

    const activeList = orders.filter(o => o.orderStatus !== 'delivered' && o.orderStatus !== 'cancelled');
    const pastList = orders.filter(o => o.orderStatus === 'delivered' || o.orderStatus === 'cancelled');
    const list = tab === 'active' ? activeList : pastList;

    if (loading) {
        return (
            <div className="min-h-[80dvh] flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="px-5 py-20 text-center">
                <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                    <AlertCircle className="w-9 h-9 text-destructive" />
                </div>
                <h2 className="font-display font-bold text-lg mt-5 text-destructive">Error loading orders</h2>
                <p className="text-sm text-muted-foreground mt-1">{error}</p>
                <button onClick={handleRefresh} className="inline-flex items-center mt-6 min-h-11 px-6 rounded-full bg-surface-elevated border border-border text-sm font-semibold mx-auto gap-2">
                    <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div>
            <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-xl border-b border-border px-5 pt-[calc(env(safe-area-inset-top)+1rem)] pb-3">
                <div className="flex items-center gap-3">
                    <Link to="/user" aria-label="Back to home" className="w-11 h-11 rounded-xl bg-surface-elevated border border-border flex items-center justify-center">
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                    <h1 className="font-display font-bold text-lg flex-1">My Orders</h1>
                    <button aria-label="Refresh orders" onClick={handleRefresh} className="w-11 h-11 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                        <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                    </button>
                </div>

                <div className="mt-3 grid grid-cols-2 bg-surface-elevated border border-border p-1 rounded-xl">
                    <button
                        onClick={() => setTab('active')}
                        className={`min-h-11 rounded-lg text-xs font-semibold transition-colors ${tab === 'active' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
                    >
                        Active ({activeList.length})
                    </button>
                    <button
                        onClick={() => setTab('past')}
                        className={`min-h-11 rounded-lg text-xs font-semibold transition-colors ${tab === 'past' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
                    >
                        Past ({pastList.length})
                    </button>
                </div>
            </header>

            <div className="px-5 pt-4 pb-24 space-y-4">
                {list.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                            <Clock className="w-8 h-8 text-primary" />
                        </div>
                        <p className="text-sm text-muted-foreground mt-3">No {tab} orders yet</p>
                        <Link to="/user/menu" search={{}} className="inline-flex items-center mt-4 min-h-11 px-5 rounded-full bg-primary text-primary-foreground text-xs font-semibold shadow-sm">
                            Browse Menu
                        </Link>
                    </div>
                ) : list.map((order, idx) => {
                    const stage = statusToStage(order.orderStatus);
                    return (
                        <motion.div
                            key={order._id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="bg-card rounded-2xl p-4 border border-border shadow-sm"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="font-display font-medium text-xs text-muted-foreground">Order #{order._id.slice(-6).toUpperCase()}</p>
                                    <p className="text-[10px] text-muted-foreground mt-1">
                                        {new Date(order.placedAt || order.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                                    </p>
                                </div>
                                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${getBadgeColor(order.orderStatus)}`}>
                                    {order.orderStatus.replace(/_/g, ' ').toUpperCase()}
                                </span>
                            </div>

                            <div className="mt-3 space-y-2">
                                {order.items.map((it: any) => (
                                    <div key={it._id || it.food} className="flex gap-3">
                                        {it.image && (
                                            <img src={it.image} alt={it.name} loading="lazy" className="w-10 h-10 rounded-lg object-cover bg-surface-elevated" />
                                        )}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between text-xs">
                                                <span className="font-semibold text-foreground truncate mr-2">{it.name}</span>
                                                <span className="font-medium">₹{it.price * it.quantity}</span>
                                            </div>
                                            <span className="text-[10px] text-muted-foreground">Qty: {it.quantity}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            {/* Customer Details Display */}
                            <div className="mt-3 pt-3 border-t border-border text-[11px] text-muted-foreground">
                                <p className="font-medium text-foreground mb-0.5">{order.customerDetails?.name} • {order.customerDetails?.phone}</p>
                                <p className="truncate">{order.customerDetails?.location || order.customerDetails?.address}</p>
                                <p className="truncate text-[10px] mt-0.5 opacity-80">{order.customerDetails?.address}</p>
                            </div>

                            {/* UI Stage mapping for active orders */}
                            {tab === 'active' && stage >= 0 && (
                                <div className="mt-4 pt-4 border-t border-[oklch(0.28_0.012_260)]">
                                    <div className="flex justify-between mb-2">
                                        {stages.map((s, i) => {
                                            const reached = i <= stage;
                                            const Icon = s.icon;
                                            return (
                                                <div key={s.key} className="flex flex-col items-center flex-1 relative">
                                                    {i < stages.length - 1 && (
                                                        <div className={`absolute top-3 left-1/2 w-full h-0.5 ${i < stage ? 'bg-primary' : 'bg-border'}`} />
                                                    )}
                                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center relative z-10 transition-colors duration-500 ${reached                                                     ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-surface-elevated text-muted-foreground'
                                                        }`}>
                                                        <Icon className="w-3 h-3" />
                                                    </div>
                                                    <span className={`text-[9px] mt-1 text-center truncate w-full px-1 ${reached ? 'text-primary font-bold' : 'text-muted-foreground'}`}>
                                                        {s.label}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            <div className="mt-3 flex items-center justify-between pt-3 border-t border-border">
                                <span className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1.5">
                                    <span className={`w-1.5 h-1.5 rounded-full ${order.paymentStatus === 'paid' ? 'bg-success' : 'bg-yellow-500'}`} />
                                    {order.paymentMethod?.toUpperCase()}
                                </span>
                                <span className="font-display font-bold text-primary">₹{order.totalAmount}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}