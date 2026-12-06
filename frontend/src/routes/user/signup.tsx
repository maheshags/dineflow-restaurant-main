import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Mail, Lock, User, Loader2, Eye, EyeOff, AlertCircle, Phone, CheckCircle2 } from 'lucide-react';
import { useUserAuth } from '@/hooks/use-user-auth';
import { toast } from 'sonner';

export const Route = createFileRoute('/user/signup')({
    component: UserSignupPage,
    head: () => ({
        meta: [
            { title: 'Create account — Spice Garden' },
            { name: 'description', content: 'Sign up for a Spice Garden account' },
        ],
    }),
});

import API_BASE_URL from '../../services/api';

function UserSignupPage() {
    const navigate = useNavigate();
    const { signIn } = useUserAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [phoneError, setPhoneError] = useState('');
    const [toastShown, setToastShown] = useState(false);

    // Helper function for phone validation (Indian numbers)
    const validatePhone = (phone: string) => {
        // Remove all non-digit characters
        const digits = phone.replace(/\D/g, '');

        if (!digits) {
            return '';
        }

        // Indian mobile numbers start with 6-9 and have 10 digits
        if (/^[6-9]\d{9}$/.test(digits)) {
            return '';
        }

        if (digits.length !== 10) {
            return 'Phone number must be 10 digits';
        }

        return 'Invalid phone number';
    };

    useEffect(() => {
        const timeout = setTimeout(() => {
            setPhoneError(validatePhone(formData.phone));
        }, 500);
        return () => clearTimeout(timeout);
    }, [formData.phone]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        } else if (formData.name.trim().length > 50) {
            newErrors.name = 'Name must be less than 50 characters';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else {
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!emailRegex.test(formData.email.trim())) {
                newErrors.email = 'Please enter a valid email address';
            }
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (formData.phone.trim() && phoneError) {
            newErrors.phone = phoneError;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error('Please fix the errors in the form');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/auth/user-register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name.trim(),
                    email: formData.email.trim().toLowerCase(),
                    password: formData.password,
                    phone: formData.phone.trim(),
                    address: '' // Default empty address, can be added later
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            // Store auth data
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            // Update user auth context
            signIn(data.user.phone, data.user.name);

            setSuccess(true);

            // Navigate to user home after delay
            setTimeout(() => {
                navigate({ to: '/user' });
            }, 2000);

        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[100dvh] bg-background text-foreground flex items-center justify-center py-8 px-4">
            <div className="w-full max-w-[480px] bg-card rounded-2xl border border-border shadow-xl overflow-hidden relative">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

                {/* Header */}
                <div className="relative z-10 px-8 pt-8 pb-6">
                    <div className="flex justify-center mb-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/15"
                        >
                            <UtensilsCrossed className="w-10 h-10 text-primary-foreground" />
                        </motion.div>
                    </div>

                    <h1 className="font-display font-bold text-2xl text-center mb-2">
                        Create your account
                    </h1>
                    <p className="text-sm text-muted-foreground text-center">
                        Join Spice Garden and start ordering delicious meals
                    </p>
                    {success && (
                        <div className="mt-4 p-3 bg-success/10 border border-success/20 rounded-xl flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-success" />
                        <p className="text-sm text-success">Account created successfully! Redirecting...</p>
                        </div>
                    )}
                </div>

                {/* Form */}
                <div className="relative z-10 px-8 pb-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name Field */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                Full Name
                            </label>
                            <div className="relative flex items-center">
                                <User className="absolute left-3 w-4 h-4 text-muted-foreground" />
                                <div className="w-px h-6 bg-border ml-9" />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. Aarav Sharma"
                                    className="w-full h-12 bg-surface-elevated border border-input rounded-xl px-4 pl-12 text-sm outline-none focus:ring-2 focus:ring-ring/40 transition-all placeholder:text-muted-foreground"
                                    disabled={success}
                                />
                            </div>
                            {errors.name && (
                                <p className="text-xs text-destructive mt-1 ml-12">{errors.name}</p>
                            )}
                        </div>

                        {/* Email Field */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                Email Address
                            </label>
                            <div className="relative flex items-center">
                                <Mail className="absolute left-3 w-4 h-4 text-muted-foreground" />
                                <div className="w-px h-6 bg-border ml-9" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your.email@example.com"
                                    className="w-full h-12 bg-surface-elevated border border-input rounded-xl px-4 pl-12 text-sm outline-none focus:ring-2 focus:ring-ring/40 transition-all placeholder:text-muted-foreground"
                                    disabled={success}
                                />
                            </div>
                            {errors.email && (
                                <p className="text-xs text-destructive mt-1 ml-12">{errors.email}</p>
                            )}
                        </div>

                        {/* Phone Field */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                Phone Number (Optional)
                            </label>
                            <div className="relative flex items-center">
                                <Phone className="absolute left-3 w-4 h-4 text-muted-foreground" />
                                <div className="w-px h-6 bg-border ml-9" />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="98765 43210"
                                    className="w-full h-12 bg-surface-elevated border border-input rounded-xl px-4 pl-12 text-sm outline-none focus:ring-2 focus:ring-ring/40 transition-all placeholder:text-muted-foreground"
                                    disabled={success}
                                />
                            </div>
                            {phoneError && (
                                <p className="text-xs text-destructive mt-1 ml-12">{phoneError}</p>
                            )}
                            <p className="text-[10px] text-muted-foreground mt-1 ml-12">Indian mobile numbers only (10 digits)</p>
                        </div>

                        {/* Password Field */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                Password
                            </label>
                            <div className="relative flex items-center">
                                <Lock className="absolute left-3 w-4 h-4 text-muted-foreground" />
                                <div className="w-px h-6 bg-border ml-9" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Minimum 6 characters"
                                    className="w-full h-12 bg-surface-elevated border border-input rounded-xl px-4 pl-12 pr-12 text-sm outline-none focus:ring-2 focus:ring-ring/40 transition-all placeholder:text-muted-foreground"
                                    disabled={success}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    className="absolute right-1 w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-xs text-destructive mt-1 ml-12">{errors.password}</p>
                            )}
                        </div>

                        {/* Confirm Password Field */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                                Confirm Password
                            </label>
                            <div className="relative flex items-center">
                                <Lock className="absolute left-3 w-4 h-4 text-muted-foreground" />
                                <div className="w-px h-6 bg-border ml-9" />
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Repeat your password"
                                    className="w-full h-12 bg-surface-elevated border border-input rounded-xl px-4 pl-12 pr-12 text-sm outline-none focus:ring-2 focus:ring-ring/40 transition-all placeholder:text-muted-foreground"
                                    disabled={success}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                    className="absolute right-1 w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-xs text-destructive mt-1 ml-12">{errors.confirmPassword}</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading || success}
                            className="w-full min-h-12 rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2 shadow-sm"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" /> Creating account...
                                </>
                            ) : success ? (
                                <>
                                    <CheckCircle2 className="w-5 h-5" /> Account created!
                                </>
                            ) : (
                                'Create Account'
                            )}
                        </button>

                        {/* Terms */}
                        <div className="text-center mt-6">
                            <p className="text-[10px] text-muted-foreground leading-relaxed">
                                By creating an account, you agree to our Terms & Privacy Policy
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
