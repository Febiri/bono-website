'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Plus, 
    Search, 
    User, 
    Edit, 
    Trash, 
    UserCheck,
    MapPin,
    Building
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AdminLeaders() {
    const [leaders, setLeaders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchLeaders();
    }, []);

    const fetchLeaders = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('leaders')
            .select(`
                *,
                districts (name)
            `)
            .order('sort_order', { ascending: true });
        
        if (!error) setLeaders(data || []);
        setLoading(false);
    };

    const deleteLeader = async (id: string) => {
        if (!confirm('Are you sure you want to delete this leader profile?')) return;
        const { error } = await supabase.from('leaders').delete().eq('id', id);
        if (!error) fetchLeaders();
    };

    const filteredLeaders = leaders.filter(l => 
        (filter === 'all' || l.category === filter) &&
        l.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                    <div className="relative w-full sm:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                        />
                    </div>
                    <select 
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none bg-white text-sm font-bold"
                    >
                        <option value="all">All Categories</option>
                        <option value="regional_admin">Regional Admin</option>
                        <option value="dce">DCEs</option>
                        <option value="mp">MPs</option>
                    </select>
                </div>
                <Link href="/admin/leaders/new" className="btn-ghana-primary px-6 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add New Leader
                </Link>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Leader</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Category</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">District</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Contact Info</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            Array(3).fill(0).map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-48"></div></td>
                                    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-24"></div></td>
                                    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-32"></div></td>
                                    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-32"></div></td>
                                    <td className="px-6 py-4"></td>
                                </tr>
                            ))
                        ) : filteredLeaders.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="px-6 py-20 text-center text-gray-400">
                                    <div className="flex flex-col items-center gap-2">
                                        <UserCheck className="w-12 h-12 opacity-10" />
                                        <p>No leader profiles found.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : filteredLeaders.map((l) => (
                            <tr key={l.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden relative flex-shrink-0 border border-gray-100 shadow-sm">
                                            {l.photo_url ? (
                                                <Image src={l.photo_url} alt={l.name} fill className="object-cover" />
                                            ) : (
                                                <User className="w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-300" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{l.name}</p>
                                            <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">{l.title}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm font-bold">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                        l.category === 'regional_admin' ? 'bg-red-100 text-red-700' :
                                        l.category === 'dce' ? 'bg-ghana-green/10 text-ghana-green' :
                                        'bg-ghana-gold/10 text-ghana-gold'
                                    }`}>
                                        {l.category.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-3 h-3" />
                                        {l.districts?.name || 'Regional Head'}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-xs text-gray-500">
                                    <p>{l.email || 'N/A'}</p>
                                    <p>{l.phone || 'N/A'}</p>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <Link 
                                            href={`/admin/leaders/${l.id}`}
                                            className="p-2 hover:bg-gray-100 text-gray-400 hover:text-ghana-green rounded-lg transition-all"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button 
                                            onClick={() => deleteLeader(l.id)}
                                            className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-all"
                                        >
                                            <Trash className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
