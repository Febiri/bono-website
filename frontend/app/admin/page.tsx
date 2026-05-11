'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Newspaper, 
    Building, 
    Briefcase, 
    Mail,
    Plus,
    ArrowUpRight,
    Settings
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        news: 0,
        projects: 0,
        jobs: 0,
        enquiries: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            const [news, projects, jobs, enquiries] = await Promise.all([
                supabase.from('news').select('id', { count: 'exact' }),
                supabase.from('projects').select('id', { count: 'exact' }),
                supabase.from('jobs').select('id', { count: 'exact' }),
                supabase.from('enquiries').select('id', { count: 'exact' })
            ]);

            setStats({
                news: news.count || 0,
                projects: projects.count || 0,
                jobs: jobs.count || 0,
                enquiries: enquiries.count || 0
            });
            setLoading(false);
        };
        fetchStats();
    }, []);

    const cards = [
        { name: 'News Articles', value: stats.news, icon: Newspaper, color: 'text-blue-600', bg: 'bg-blue-50', href: '/admin/news' },
        { name: 'Active Projects', value: stats.projects, icon: Building, color: 'text-ghana-green', bg: 'bg-green-50', href: '/admin/projects' },
        { name: 'Job Openings', value: stats.jobs, icon: Briefcase, color: 'text-ghana-gold', bg: 'bg-yellow-50', href: '/admin/jobs' },
        { name: 'Pending Enquiries', value: stats.enquiries, icon: Mail, color: 'text-red-600', bg: 'bg-red-50', href: '/admin/enquiries' },
    ];

    return (
        <div className="space-y-8 animate-in">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card) => (
                    <Link 
                        key={card.name} 
                        href={card.href}
                        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 ${card.bg} ${card.color} rounded-xl`}>
                                <card.icon className="w-6 h-6" />
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-ghana-green transition-colors" />
                        </div>
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">{card.name}</h3>
                        <p className="text-3xl font-black text-gray-900 mt-1">
                            {loading ? '...' : card.value}
                        </p>
                    </Link>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        Quick Actions
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        <Link href="/admin/news/new" className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl hover:bg-ghana-green hover:text-white transition-all group">
                            <Plus className="w-5 h-5 text-ghana-green group-hover:text-white" />
                            <span className="font-bold text-sm">Post News</span>
                        </Link>
                        <Link href="/admin/projects/new" className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl hover:bg-ghana-green hover:text-white transition-all group">
                            <Plus className="w-5 h-5 text-ghana-green group-hover:text-white" />
                            <span className="font-bold text-sm">Add Project</span>
                        </Link>
                        <Link href="/admin/jobs/new" className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl hover:bg-ghana-green hover:text-white transition-all group">
                            <Plus className="w-5 h-5 text-ghana-green group-hover:text-white" />
                            <span className="font-bold text-sm">New Job</span>
                        </Link>
                        <Link href="/admin/leaders/new" className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl hover:bg-ghana-green hover:text-white transition-all group">
                            <Plus className="w-5 h-5 text-ghana-green group-hover:text-white" />
                            <span className="font-bold text-sm">Add Leader</span>
                        </Link>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center">
                    <div className="w-16 h-16 bg-ghana-gold/10 rounded-full flex items-center justify-center mb-4">
                        <Settings className="w-8 h-8 text-ghana-gold" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Portal Settings</h2>
                    <p className="text-gray-500 text-sm mb-6 max-w-xs">Update your region's branding, contact information, and public site configuration.</p>
                    <Link href="/admin/settings" className="btn-ghana-primary px-8">
                        Configure Site
                    </Link>
                </div>
            </div>
        </div>
    );
}
