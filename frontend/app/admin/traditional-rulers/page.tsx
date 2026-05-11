'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Plus, 
    Search, 
    User, 
    Edit, 
    Trash, 
    Crown,
    MapPin
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AdminTraditionalRulers() {
    const [rulers, setRulers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchRulers();
    }, []);

    const fetchRulers = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('traditional_rulers')
            .select('*')
            .order('sort_order', { ascending: true });
        
        if (!error) setRulers(data || []);
        setLoading(false);
    };

    const deleteRuler = async (id: string) => {
        if (!confirm('Are you sure you want to delete this profile?')) return;
        const { error } = await supabase.from('traditional_rulers').delete().eq('id', id);
        if (!error) fetchRulers();
    };

    const filteredRulers = rulers.filter(r => 
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.stool_name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search by name or stool..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-gold outline-none transition-all"
                    />
                </div>
                <Link href="/admin/traditional-rulers/new" className="btn-ghana-gold px-6 flex items-center gap-2 text-ghana-black">
                    <Plus className="w-4 h-4" />
                    Add Traditional Ruler
                </Link>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Traditional Ruler</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Stool Name</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Traditional Area</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            Array(3).fill(0).map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-48"></div></td>
                                    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-24"></div></td>
                                    <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-24"></div></td>
                                    <td className="px-6 py-4"></td>
                                </tr>
                            ))
                        ) : filteredRulers.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-20 text-center text-gray-400">
                                    <div className="flex flex-col items-center gap-2">
                                        <Crown className="w-12 h-12 opacity-10" />
                                        <p>No traditional rulers found.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : filteredRulers.map((r) => (
                            <tr key={r.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden relative flex-shrink-0 border border-ghana-gold/20 shadow-sm">
                                            {r.photo_url ? (
                                                <Image src={r.photo_url} alt={r.name} fill className="object-cover" />
                                            ) : (
                                                <User className="w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-300" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900">{r.name}</p>
                                            <p className="text-xs text-ghana-gold uppercase tracking-widest font-bold">{r.title}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm font-bold text-gray-700">
                                    {r.stool_name || 'N/A'}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-3 h-3 text-ghana-green" />
                                        {r.traditional_area}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <Link 
                                            href={`/admin/traditional-rulers/${r.id}`}
                                            className="p-2 hover:bg-gray-100 text-gray-400 hover:text-ghana-gold rounded-lg transition-all"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button 
                                            onClick={() => deleteRuler(r.id)}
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
