'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Plus, 
    Search, 
    Edit, 
    Trash, 
    MapPin,
    Users,
    Maximize2
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDistricts() {
    const [districts, setDistricts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchDistricts();
    }, []);

    const fetchDistricts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('districts')
            .select('*')
            .order('name', { ascending: true });
        
        if (!error) setDistricts(data || []);
        setLoading(false);
    };

    const deleteDistrict = async (id: string) => {
        if (!confirm('Are you sure you want to delete this district? This will fail if there are any linked projects, leaders, or offices.')) return;
        
        const { error } = await supabase.from('districts').delete().eq('id', id);
        
        if (error) {
            alert('Error deleting district: ' + error.message + '\n\nNote: You cannot delete a district that still has linked data (Leaders, Projects, etc).');
        } else {
            fetchDistricts();
        }
    };

    const filteredDistricts = districts.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search districts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green focus:border-transparent outline-none transition-all"
                    />
                </div>
                <Link href="/admin/districts/new" className="btn-ghana-primary px-6 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add New District
                </Link>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">District Name</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Capital</th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Stats</th>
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
                        ) : filteredDistricts.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-6 py-20 text-center text-gray-400">
                                    <div className="flex flex-col items-center gap-2">
                                        <MapPin className="w-12 h-12 opacity-10" />
                                        <p>No districts found.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : filteredDistricts.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <p className="font-bold text-gray-900">{item.name}</p>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {item.capital}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-1"><Users className="w-3 h-3" /> {item.population?.toLocaleString()}</div>
                                        <div className="flex items-center gap-1"><Maximize2 className="w-3 h-3" /> {item.area_km2} km²</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        <Link 
                                            href={`/admin/districts/${item.id}`}
                                            className="p-2 hover:bg-gray-100 text-gray-400 hover:text-ghana-green rounded-lg transition-all"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button 
                                            onClick={() => deleteDistrict(item.id)}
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
