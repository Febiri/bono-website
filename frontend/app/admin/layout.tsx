'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { 
    LayoutDashboard, 
    Newspaper, 
    Briefcase, 
    Building2, 
    Users, 
    MapPin,
    Image as ImageIcon,
    FileText,
    Mail,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Shield
} from 'lucide-react';

const sidebarLinks = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'News & Announcements', href: '/admin/news', icon: Newspaper },
    { name: 'Development Projects', href: '/admin/projects', icon: Building2 },
    { name: 'Job Opportunities', href: '/admin/jobs', icon: Briefcase },
    { name: 'Government Leaders', href: '/admin/leaders', icon: Users },
    { name: 'Traditional Rulers', href: '/admin/traditional-rulers', icon: Users },
    { name: 'Offices & Depts', href: '/admin/offices', icon: Building2 },
    { name: 'Districts', href: '/admin/districts', icon: MapPin },
    { name: 'Media Gallery', href: '/admin/gallery', icon: ImageIcon },
    { name: 'Documents', href: '/admin/documents', icon: FileText },
    { name: 'Enquiries', href: '/admin/enquiries', icon: Mail },
    { name: 'Site Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<any>(null);
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        const checkUser = async () => {
            try {
                const { data: { session } } = await supabase.auth.getSession();
                if (!session?.user) {
                    if (pathname !== '/admin/login') {
                        router.push('/admin/login');
                    }
                } else {
                    setUser(session.user);
                    
                    // Auto-activate admin permissions if missing
                    const { data: adminRecord, error: fetchError } = await supabase
                        .from('admin_users')
                        .select('role')
                        .eq('user_id', session.user.id)
                        .single();
                    
                    if (fetchError && fetchError.code === 'PGRST116') {
                        // User not in admin_users, let's add them automatically
                        await supabase.from('admin_users').insert([{
                            user_id: session.user.id,
                            name: session.user.email?.split('@')[0],
                            role: 'super_admin'
                        }]);
                    }
                    
                    setLoading(false);
                }
            } catch (err) {
                console.error('Auth check error:', err);
                if (pathname !== '/admin/login') {
                    router.push('/admin/login');
                }
            }
        };

        checkUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: string, session: any) => {
            if (session?.user) {
                setUser(session.user);
                setLoading(false);
            } else {
                setUser(null);
                if (pathname !== '/admin/login') {
                    setLoading(true); // Show loading while redirecting
                    router.push('/admin/login');
                }
            }
        });

        return () => subscription.unsubscribe();
    }, [router, pathname]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/admin/login');
    };

    // Don't show sidebar or loading state on login page
    if (pathname === '/admin/login') return <>{children}</>;

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-ghana-green"></div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            {/* Sidebar */}
            <aside 
                className={`${isCollapsed ? 'w-20' : 'w-64'} bg-ghana-black text-white transition-all duration-300 flex flex-col z-50`}
            >
                {/* Sidebar Header */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
                    {!isCollapsed && (
                        <span className="font-bold text-lg tracking-tight">Admin <span className="text-ghana-gold">Portal</span></span>
                    )}
                    <button 
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="p-1 hover:bg-white/10 rounded-md transition-colors"
                    >
                        {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
                    <ul className="space-y-1 px-2">
                        {sidebarLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                                        pathname === link.href 
                                            ? 'bg-ghana-green text-white font-bold' 
                                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    <link.icon className="w-5 h-5 flex-shrink-0" />
                                    {!isCollapsed && <span className="text-sm truncate">{link.name}</span>}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Sidebar Footer */}
                <div className="p-4 border-t border-white/10">
                    <button 
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-3 py-2 text-gray-400 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-all"
                    >
                        <LogOut className="w-5 h-5 flex-shrink-0" />
                        {!isCollapsed && <span className="text-sm font-bold">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
                    <h1 className="text-xl font-bold text-gray-800">
                        {sidebarLinks.find(l => l.href === pathname)?.name || 'Admin Dashboard'}
                    </h1>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-gray-900">{user?.email}</p>
                            <p className="text-[10px] uppercase tracking-widest text-ghana-green font-bold">Administrator</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-ghana-gold flex items-center justify-center text-ghana-black font-bold border-2 border-white shadow-sm">
                            {user?.email?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
                    {children}
                </div>
            </main>
        </div>
    );
}
