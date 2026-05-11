'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    MapIcon, 
    Users, 
    Maximize2, 
    ArrowRight,
    Search,
    MapPin
} from 'lucide-react';
import Link from 'next/link';

export default function DistrictsPage() {
    const [districts, setDistricts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchDistricts = async () => {
            const { data } = await supabase
                .from('districts')
                .select('*')
                .eq('is_active', true)
                .order('name', { ascending: true });
            
            if (data) setDistricts(data);
            setLoading(false);
        };
        fetchDistricts();
    }, []);

    const filteredDistricts = districts.filter(d => 
        d.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
                    <div>
                        <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Regional Map</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-ghana-black mt-4 mb-4">Our Districts</h1>
                        <p className="text-gray-500 max-w-xl">Explore the 12 administrative districts that make up the Bono Region.</p>
                    </div>
                    <div className="relative w-full lg:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Find a district..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Districts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loading ? (
                        Array(6).fill(0).map((_, i) => (
                            <div key={i} className="h-64 bg-gray-50 rounded-[40px] animate-pulse"></div>
                        ))
                    ) : filteredDistricts.length === 0 ? (
                        <div className="col-span-full text-center py-20 bg-gray-50 rounded-[40px]">
                            <MapPin className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                            <p className="text-gray-400 font-bold">No districts found matching your search.</p>
                        </div>
                    ) : filteredDistricts.map((district) => (
                        <div key={district.id} className="group bg-gray-50 rounded-[40px] p-10 border border-gray-100 hover:bg-ghana-green hover:text-white transition-all duration-500 shadow-sm hover:shadow-2xl">
                            <div className="flex justify-between items-start mb-8">
                                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-ghana-green shadow-sm group-hover:bg-ghana-gold group-hover:text-ghana-black transition-all">
                                    <MapIcon className="w-7 h-7" />
                                </div>
                                <ArrowRight className="w-6 h-6 text-gray-200 group-hover:text-ghana-gold group-hover:translate-x-2 transition-all" />
                            </div>
                            <h3 className="text-2xl font-bold mb-6 group-hover:text-white">{district.name}</h3>
                            <div className="space-y-4 mb-10 opacity-70 group-hover:opacity-100 transition-opacity">
                                <div className="flex items-center gap-3 text-sm font-medium">
                                    <MapPin className="w-4 h-4 text-ghana-red" />
                                    Capital: {district.capital}
                                </div>
                                <div className="flex items-center gap-3 text-sm font-medium">
                                    <Users className="w-4 h-4 text-ghana-gold" />
                                    Pop: {district.population?.toLocaleString() || 'N/A'}
                                </div>
                                <div className="flex items-center gap-3 text-sm font-medium">
                                    <Maximize2 className="w-4 h-4 text-ghana-green" />
                                    Area: {district.area_km2?.toLocaleString() || 'N/A'} km²
                                </div>
                            </div>
                            <Link 
                                href={`/districts/${district.id}`}
                                className="inline-block text-[10px] font-black uppercase tracking-[0.2em] py-3 px-6 bg-white rounded-full text-ghana-black group-hover:bg-ghana-gold transition-colors shadow-sm"
                            >
                                Explore District
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
