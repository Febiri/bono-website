'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Plus, 
    Search, 
    Edit, 
    Trash, 
    Building2,
    MapPin,
    Phone,
    Mail
} from 'lucide-react';
import Link from 'next/link';

export default function AdminOffices() {
    const [offices, setOffices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchOffices();
    }, []);

    const fetchOffices = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('offices')
            .select(`
                *,
                districts (name)
            `)
            .order('name', { ascending: true });
        
        if (!error) setOffices(data || []);
        setLoading(false);
    };

    const deleteOffice = async (id: string) => {
        if (!confirm('Are you sure you want to delete this office?')) return;
        const { error } = await supabase.from('offices').delete().eq('id', id);
        if (!error) fetchOffices();
    };

    const filteredOffices = offices.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search offices..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green focus:border-transparent outline-none transition-all"
                    />
                </div>
                <Link href="/admin/offices/new" className="btn-ghana-primary px-6 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add New Office
                </Link>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Office Name</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">District</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Contact</th>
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
                                    <td className="px-6 py-4"></td>
                                </tr>
                            ))
                        ) : filteredOffices.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-20 text-center text-gray-400">
                                    <div className="flex flex-col items-center gap-2">
                                        <Building2 className="w-12 h-12 opacity-10" />
                                        <p>No offices found.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : filteredOffices.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div>
                                        <p className="font-bold text-gray-900">{item.name}</p>
                                        <p className="text-xs text-gray-400">{item.category}</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {item.districts?.name || 'Regional'}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    <div className="space-y-1">
                                        {item.phone && <div className="flex items-center gap-2"><Phone className="w-3 h-3" /> {item.phone}</div>}
                                        {item.email && <div className="flex items-center gap-2"><Mail className="w-3 h-3" /> {item.email}</div>}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <Link 
                                            href={`/admin/offices/${item.id}`}
                                            className="p-2 hover:bg-gray-100 text-gray-400 hover:text-ghana-green rounded-lg transition-all"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button 
                                            onClick={() => deleteOffice(item.id)}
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
