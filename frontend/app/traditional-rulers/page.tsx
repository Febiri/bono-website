'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';
import { 
    User, 
    MapPin,
    Crown
} from 'lucide-react';

export default function TraditionalRulers() {
    const [rulers, setRulers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRulers = async () => {
            const { data } = await supabase
                .from('traditional_rulers')
                .select('*')
                .order('sort_order', { ascending: true });
            
            if (data) setRulers(data);
            setLoading(false);
        };
        fetchRulers();
    }, []);

    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            {/* Hero Section */}
            <div className="container-custom mb-20">
                <div className="bg-ghana-black rounded-[40px] p-12 md:p-20 relative overflow-hidden text-center text-white">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/kente-cloth.png')]"></div>
                    <div className="relative z-10">
                        <Crown className="w-16 h-16 text-ghana-gold mx-auto mb-8" />
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Traditional Heritage</h1>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                            The Bono Region is deeply rooted in tradition. We honor our Paramount Chiefs and Queen Mothers who serve as the custodians of our culture and land.
                        </p>
                    </div>
                </div>
            </div>

            <div className="container-custom">
                {/* Rulers Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {loading ? (
                        Array(3).fill(0).map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="aspect-[4/5] bg-gray-100 rounded-3xl mb-4"></div>
                                <div className="h-6 bg-gray-100 rounded w-3/4 mb-2"></div>
                                <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                            </div>
                        ))
                    ) : rulers.length === 0 ? (
                        <div className="col-span-full text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                            <Crown className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                            <p className="text-gray-400 font-bold">Traditional profiles are being updated.</p>
                        </div>
                    ) : rulers.map((ruler) => (
                        <div key={ruler.id} className="group">
                            <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden mb-8 shadow-2xl">
                                {ruler.photo_url ? (
                                    <Image src={ruler.photo_url} alt={ruler.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                                ) : (
                                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300">
                                        <User className="w-24 h-24" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-ghana-black via-transparent to-transparent opacity-80"></div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <span className="bg-ghana-gold text-ghana-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                                        {ruler.title}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white mb-2">{ruler.name}</h3>
                                    <p className="text-ghana-gold font-bold text-sm tracking-widest uppercase">{ruler.stool_name}</p>
                                </div>
                            </div>
                            <div className="px-4">
                                <div className="flex items-center gap-2 text-ghana-green font-bold text-sm mb-4">
                                    <MapPin className="w-4 h-4" />
                                    {ruler.traditional_area}
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                                    {ruler.bio || `Profile of the ${ruler.stool_name} in the ${ruler.traditional_area}.`}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
