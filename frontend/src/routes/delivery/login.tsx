import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bike, Phone, Lock, Eye, EyeOff } from 'lucide-react';
import { useDeliveryAuth } from '@/hooks/use-delivery-auth';

export const Route = createFileRoute('/delivery/login')({
    component: DeliveryLoginPage,
});

function DeliveryLoginPage() {
    const navigate = useNavigate();
    const { signIn } = useDeliveryAuth();
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [show, setShow] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        const res = await signIn(phone, password);
        setLoading(false);
        if (!res.ok) {
            setError(res.error ?? 'Login failed');
            return;
        }
        navigate({ to: '/delivery' });
    };

    return (
        <div className="min-h-[100dvh] bg-background text-foreground flex justify-center font-body">
            <div className="w-full max-w-[480px] min-h-[100dvh] bg-background flex flex-col px-6 pt-[calc(env(safe-area-inset-top)+2.5rem)] pb-8">
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                    <div className="w-16 h-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mb-6 shadow-lg shadow-primary/15">
                        <Bike className="w-8 h-8" strokeWidth={1.8} />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-2">Spice Garden · Partner app</p>
                    <h1 className="text-3xl font-display font-bold">Welcome back</h1>
                    <p className="text-sm text-muted-foreground mt-2">Sign in to view your assigned deliveries.</p>
                </motion.div>

                <form onSubmit={onSubmit} className="mt-8 rounded-2xl border border-border bg-card p-5 space-y-5 shadow-sm">
                    <div>
                        <label htmlFor="delivery-phone" className="text-sm font-medium text-foreground mb-2 block">Phone number</label>
                        <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                id="delivery-phone"
                                type="tel"
                                inputMode="numeric"
                                value={phone}
                                onChange={e => setPhone(e.target.value)}
                                placeholder="Enter your phone number"
                                className="w-full h-12 rounded-xl bg-surface-elevated border border-input pl-11 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 transition-colors"
                            />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="delivery-password" className="text-sm font-medium text-foreground mb-2 block">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                id="delivery-password"
                                type={show ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full h-12 rounded-xl bg-surface-elevated border border-input pl-11 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 transition-colors"
                            />
                            <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(s => !s)} className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground">
                                {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <motion.p role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</motion.p>
                    )}

                    <button
                        type="submit"
                        disabled={loading || !phone || !password}
                        className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-1"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    );
}
