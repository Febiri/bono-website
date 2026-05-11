'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { 
    MapIcon, 
    Users, 
    Maximize2, 
    ChevronLeft,
    Building2,
    Briefcase,
    Newspaper,
    MapPin
} from 'lucide-react';

export default function DistrictDetailPage() {
    const params = useParams();
    const [district, setDistrict] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchDistrict();
        }
    }, [params.id]);

    const fetchDistrict = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('districts')
            .select('*')
            .eq('id', params.id)
            .single();
        
        if (error) {
            console.error('Error fetching district:', error);
        } else {
            setDistrict(data);
        }
        setLoading(false);
    };

    if (loading) {
        return <div className="pt-40 container-custom animate-pulse h-screen"></div>;
    }

    if (!district) {
        return (
            <div className="pt-40 pb-24 text-center">
                <MapPin className="w-16 h-16 text-gray-100 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-gray-900 mb-4">District Not Found</h1>
                <Link href="/districts" className="btn-ghana-primary px-8 inline-flex">
                    Back to Districts
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container-custom">
                {/* Back Button */}
                <Link href="/districts" className="inline-flex items-center gap-2 text-gray-400 hover:text-ghana-green font-bold text-sm mb-12 transition-colors group">
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Districts Directory
                </Link>

                {/* Hero Header */}
                <div className="bg-ghana-black rounded-[40px] p-12 md:p-20 text-white relative overflow-hidden mb-16">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/kente-cloth.png')]"></div>
                    <div className="relative z-10">
                        <span className="bg-ghana-gold text-ghana-black px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">
                            Administrative District
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black mb-8">{district.name}</h1>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Capital</p>
                                <p className="text-xl font-bold">{district.capital}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Population</p>
                                <p className="text-xl font-bold">{district.population?.toLocaleString() || 'N/A'}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Land Area</p>
                                <p className="text-xl font-bold">{district.area_km2?.toLocaleString() || 'N/A'} km²</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Code</p>
                                <p className="text-xl font-bold uppercase">{district.id.split('-')[0]}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-16">
                    {/* Left: About */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold text-ghana-black mb-6">About the District</h2>
                            <div className="prose prose-lg text-gray-600 leading-relaxed max-w-none">
                                <p>
                                    {district.description || `The ${district.name} is one of the key administrative divisions in the Bono Region. With its capital at ${district.capital}, the district plays a vital role in the regional economy through its unique contributions to agriculture, trade, and culture.`}
                                </p>
                            </div>
                        </section>

                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                <Building2 className="w-10 h-10 text-ghana-green mb-4" />
                                <h3 className="font-bold text-ghana-black mb-1">Projects</h3>
                                <p className="text-xs text-gray-500">View local development</p>
                            </div>
                            <div className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                <Briefcase className="w-10 h-10 text-ghana-gold mb-4" />
                                <h3 className="font-bold text-ghana-black mb-1">Jobs</h3>
                                <p className="text-xs text-gray-500">Local opportunities</p>
                            </div>
                            <div className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-xl transition-all">
                                <Newspaper className="w-10 h-10 text-ghana-red mb-4" />
                                <h3 className="font-bold text-ghana-black mb-1">News</h3>
                                <p className="text-xs text-gray-500">District announcements</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Info Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <MapIcon className="w-5 h-5 text-ghana-green" />
                                District Quick Info
                            </h3>
                            <div className="space-y-6">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">MCE / DCE</p>
                                    <p className="font-bold text-gray-700">Hon. Executive Officer</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Address</p>
                                    <p className="text-sm text-gray-500">District Assembly Office,<br />{district.capital}, Bono Region.</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Major Activity</p>
                                    <p className="text-sm text-gray-500">Agriculture, Small-scale Trade, Community Development</p>
                                </div>
                            </div>
                        </div>

                        <Link href="/contact" className="block p-10 bg-ghana-green rounded-[40px] text-white text-center hover:shadow-2xl hover:shadow-ghana-green/20 transition-all">
                            <h3 className="font-bold text-lg mb-2">Contact Assembly</h3>
                            <p className="text-xs text-white/70">Send a message to the {district.name} Assembly</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
