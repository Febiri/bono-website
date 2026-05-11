'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';
import { 
    User, 
    Mail, 
    Phone, 
    MapPin,
    Building2,
    Users2
} from 'lucide-react';

const categories = [
    { id: 'regional_admin', name: 'Regional Administration', icon: Building2 },
    { id: 'dce', name: 'DCEs & MCEs', icon: MapPin },
    { id: 'mp', name: 'Members of Parliament', icon: Users2 },
];

export default function Leadership() {
    const [activeCategory, setActiveCategory] = useState('regional_admin');
    const [leaders, setLeaders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLeaders();
    }, [activeCategory]);

    const fetchLeaders = async () => {
        setLoading(true);
        const { data } = await supabase
            .from('leaders')
            .select(`
                *,
                districts (name)
            `)
            .eq('category', activeCategory)
            .order('sort_order', { ascending: true });
        
        if (data) setLeaders(data);
        setLoading(false);
    };

    return (
        <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Governance</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-ghana-black mt-4 mb-6">Regional Leadership</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">Meet the men and women dedicated to the development and governance of the Bono Region.</p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all shadow-sm ${
                                activeCategory === cat.id 
                                    ? 'bg-ghana-green text-white shadow-ghana-green/20' 
                                    : 'bg-white text-gray-500 hover:bg-gray-100'
                            }`}
                        >
                            <cat.icon className="w-5 h-5" />
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Leaders Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loading ? (
                        Array(6).fill(0).map((_, i) => (
                            <div key={i} className="bg-white rounded-3xl p-8 animate-pulse border border-gray-100">
                                <div className="w-32 h-32 rounded-full bg-gray-100 mx-auto mb-6"></div>
                                <div className="h-6 bg-gray-100 rounded w-3/4 mx-auto mb-2"></div>
                                <div className="h-4 bg-gray-100 rounded w-1/2 mx-auto"></div>
                            </div>
                        ))
                    ) : leaders.length === 0 ? (
                        <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-gray-100">
                            <User className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                            <p className="text-gray-400 font-bold">No profiles found for this category yet.</p>
                        </div>
                    ) : leaders.map((leader) => (
                        <div key={leader.id} className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                            <div className="relative w-40 h-40 mx-auto mb-8">
                                <div className="absolute inset-0 bg-ghana-gold/20 rounded-full scale-110 group-hover:scale-125 transition-transform duration-500"></div>
                                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg">
                                    {leader.photo_url ? (
                                        <Image src={leader.photo_url} alt={leader.name} fill className="object-cover" />
                                    ) : (
                                        <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-300">
                                            <User className="w-16 h-16" />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="text-center mb-8">
                                <h3 className="text-xl font-bold text-ghana-black mb-1">{leader.name}</h3>
                                <p className="text-ghana-green font-bold text-xs uppercase tracking-widest">{leader.title}</p>
                                {leader.districts && (
                                    <p className="text-gray-400 text-sm mt-2 font-medium flex items-center justify-center gap-1">
                                        <MapPin className="w-3 h-3" />
                                        {leader.districts.name}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-3 pt-6 border-t border-gray-50">
                                {leader.email && (
                                    <div className="flex items-center gap-3 text-sm text-gray-500">
                                        <Mail className="w-4 h-4 text-ghana-red" />
                                        {leader.email}
                                    </div>
                                )}
                                {leader.phone && (
                                    <div className="flex items-center gap-3 text-sm text-gray-500">
                                        <Phone className="w-4 h-4 text-ghana-green" />
                                        {leader.phone}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
