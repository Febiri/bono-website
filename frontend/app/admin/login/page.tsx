'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';

export default function AdminLogin() {
    const [isRegistering, setIsRegistering] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const router = useRouter();

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        if (isRegistering) {
            try {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                });
                if (error) {
                    setError(error.message);
                } else if (data.user) {
                    // Create admin_user record for the new user
                    const { error: adminError } = await supabase
                        .from('admin_users')
                        .insert([{
                            user_id: data.user.id,
                            name: email.split('@')[0],
                            role: 'super_admin' // First registered user gets full access
                        }]);
                    
                    if (adminError) {
                        console.error('Error creating admin_user record:', adminError);
                    }

                    setSuccess('Account created! You have been granted administrative access.');
                    setIsRegistering(false);
                }
            } catch (err: any) {
                if (err.message === 'Failed to fetch') {
                    setError(`Network Error: Could not connect to Supabase at ${process.env.NEXT_PUBLIC_SUPABASE_URL}. Please check your internet connection or browser settings.`);
                } else {
                    setError(err.message || 'An unexpected error occurred during registration.');
                }
            }
        } else {
            try {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) {
                    setError(error.message);
                } else {
                    router.push('/admin');
                }
            } catch (err: any) {
                if (err.message === 'Failed to fetch') {
                    setError(`Network Error: Could not connect to Supabase at ${process.env.NEXT_PUBLIC_SUPABASE_URL}. Please check your internet connection or browser settings.`);
                } else {
                    setError(err.message || 'An unexpected error occurred during login.');
                }
            }
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                {/* Ghana colors strip */}
                <div className="h-2 flex">
                    <div className="flex-1 bg-ghana-red"></div>
                    <div className="flex-1 bg-ghana-gold"></div>
                    <div className="flex-1 bg-ghana-green"></div>
                </div>

                <div className="p-8 md:p-12">
                    <div className="flex flex-col items-center mb-10">
                        <Image 
                            src="/images/ghana-arms.png" 
                            alt="Ghana Coat of Arms" 
                            width={100} 
                            height={100} 
                            className="mb-6 w-20 h-20 object-contain"
                        />
                        <h1 className="text-2xl font-bold text-gray-900 text-center">
                            {isRegistering ? 'Create Admin Account' : 'Admin Access'}
                        </h1>
                        <p className="text-gray-500 text-sm text-center mt-2 tracking-wide uppercase font-semibold">Bono Region Portal CMS</p>
                    </div>

                    <form onSubmit={handleAuth} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Email Address</label>
                            <input 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green focus:border-transparent outline-none transition-all text-gray-900"
                                placeholder="admin@bonoregion.gov.gh"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Password</label>
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green focus:border-transparent outline-none transition-all text-gray-900"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl border border-red-100 font-medium">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="bg-green-50 text-green-600 text-sm p-4 rounded-xl border border-green-100 font-medium">
                                {success}
                            </div>
                        )}

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full btn-ghana-primary py-4 text-base shadow-xl shadow-ghana-green/20 disabled:opacity-50"
                        >
                            {loading ? 'Processing...' : (isRegistering ? 'Register Account' : 'Sign In to Dashboard')}
                        </button>
                    </form>

                    <div className="mt-8 text-center space-y-4">
                        <button 
                            onClick={() => setIsRegistering(!isRegistering)}
                            className="text-sm font-bold text-gray-500 hover:text-ghana-green"
                        >
                            {isRegistering ? 'Already have an account? Sign In' : 'Need an account? Register as Admin'}
                        </button>
                        <br />
                        <Link href="/" className="inline-block text-sm font-bold text-ghana-green hover:underline pt-4">
                            ← Back to Public Website
                        </Link>
                    </div>
                </div>
            </div>
            
            <p className="mt-8 text-gray-400 text-[10px] uppercase tracking-[0.3em] font-bold">
                Bono Regional Coordinating Council • Ghana
            </p>
        </div>
    );
}

// Add Link import
import Link from 'next/link';
