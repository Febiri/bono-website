'use client';

import Image from "next/image";
import { 
    MapIcon, 
    HistoryIcon, 
    GlobeIcon, 
    ZapIcon,
    ArrowRightIcon,
    LeafIcon,
    BuildingIcon
} from "lucide-react";
import Link from "next/link";

export default function About() {
    return (
        <div className="flex flex-col w-full bg-white">
            {/* 1. HERO SECTION */}
            <section className="relative h-[60vh] flex items-center overflow-hidden">
                <Image 
                    src="/images/hero-landscape.png" 
                    alt="Bono Region Landscape" 
                    fill 
                    className="object-cover brightness-50"
                />
                <div className="container-custom relative z-10 text-center text-white">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-ghana-gold">About Bono Region</h1>
                    <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
                        The "Heart of Ghana" — a region defined by its rich history, agricultural abundance, and dynamic people.
                    </p>
                </div>
            </section>

            {/* 2. HISTORY & GEOGRAPHY */}
            <section className="py-24">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-3 px-4 py-2 bg-ghana-red/10 text-ghana-red rounded-full text-xs font-black uppercase tracking-widest">
                                <HistoryIcon className="w-4 h-4" />
                                Our Heritage
                            </div>
                            <h2 className="text-4xl font-bold text-ghana-black leading-tight">
                                A Region Born from <br /> 
                                <span className="text-ghana-green">Historical Significance</span>
                            </h2>
                            <div className="prose prose-lg text-gray-600 leading-relaxed">
                                <p>
                                    The Bono Region was created on 13 February 2019 following the 2018 referendum which divided the former Brong-Ahafo Region. Sunyani, known as the "Green City" of Ghana, serves as its administrative capital.
                                </p>
                                <p>
                                    Historically, the Bono people are among the oldest ethnic groups in Ghana, with the Bono Manso kingdom dating back to the 13th century. This region was a major trade hub and the first to practice large-scale gold mining and cocoa production.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-6 pt-8">
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h4 className="font-bold text-ghana-black mb-1">Created</h4>
                                    <p className="text-sm text-gray-500">February 13, 2019</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <h4 className="font-bold text-ghana-black mb-1">Capital</h4>
                                    <p className="text-sm text-gray-500">Sunyani</p>
                                </div>
                            </div>
                        </div>
                        <div className="relative aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl">
                            <Image 
                                src="/images/hero-landscape.png" 
                                alt="Geography" 
                                fill 
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-ghana-green/20 mix-blend-overlay"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. CORE PILLARS */}
            <section className="py-24 bg-ghana-black text-white">
                <div className="container-custom">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl font-bold mb-4 text-white">The Pillars of our Region</h2>
                        <div className="w-20 h-1 bg-ghana-gold mx-auto"></div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-12">
                        <div className="space-y-6 group">
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-ghana-gold group-hover:bg-ghana-gold group-hover:text-black transition-all">
                                <LeafIcon className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Agriculture</h3>
                            <p className="text-gray-400 leading-relaxed">Known as the breadbasket of Ghana, we lead in cocoa, cashew, and food crop production.</p>
                        </div>
                        <div className="space-y-6 group">
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-ghana-green group-hover:bg-ghana-green group-hover:text-white transition-all">
                                <BuildingIcon className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Trade & Commerce</h3>
                            <p className="text-gray-400 leading-relaxed">Strategically located as a gateway between the south and the north of Ghana.</p>
                        </div>
                        <div className="space-y-6 group">
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-ghana-red group-hover:bg-ghana-red group-hover:text-white transition-all">
                                <GlobeIcon className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Tourism</h3>
                            <p className="text-gray-400 leading-relaxed">Home to the Bui Dam, historical sites in Wenchi, and the Kintampo Waterfalls nearby.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. DISTRICTS PREVIEW */}
            <section className="py-24">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                        <div>
                            <h2 className="text-4xl font-bold text-ghana-black mb-4">Our 12 Administrative Districts</h2>
                            <p className="text-gray-500 max-w-xl">Each district contributes uniquely to the socioeconomic fabric of the Bono Region.</p>
                        </div>
                        <Link href="/districts" className="btn-ghana-primary px-10 flex items-center gap-2">
                            View Districts Directory <ArrowRightIcon className="w-5 h-5" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {[
                            'Sunyani Municipal', 'Sunyani West', 'Berekum East', 'Berekum West', 
                            'Dormaa Central', 'Dormaa East', 'Dormaa West', 'Banda', 
                            'Tain', 'Wenchi Municipal', 'Jaman North', 'Jaman South'
                        ].map((d, i) => (
                            <div key={i} className="p-6 bg-gray-50 rounded-2xl text-center border border-gray-100 hover:border-ghana-green transition-all hover:shadow-lg group">
                                <MapIcon className="w-6 h-6 text-gray-300 mx-auto mb-3 group-hover:text-ghana-green" />
                                <span className="text-xs font-bold text-gray-700">{d}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
