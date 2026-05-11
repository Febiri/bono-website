'use client';

import { useState } from 'react';
import Image from "next/image";
import {
    Camera,
    MapPin,
    Compass,
    Leaf,
    ArrowRight,
    Star
} from "lucide-react";
import Link from "next/link";

const tourismSites = [
    {
        name: 'Nchiraa Waterfalls',
        location: 'Wenchi Municipality',
        category: 'Ecotourism',
        image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800&auto=format&fit=crop',
        desc: 'A stunning natural waterfall surrounded by lush tropical forest and rugged hiking trails — a perfect getaway for nature lovers.'
    },
    {
        name: 'Duasidan Monkey Sanctuary',
        location: 'Dormaa Ahenkro',
        category: 'Wildlife',
        image: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?q=80&w=800&auto=format&fit=crop',
        desc: 'Home to rare Mona monkeys living in a protected forest. Witness the unique bond between the community and these sacred animals.'
    },
    {
        name: 'Nwoase Ostrich Farm',
        location: 'Near Wenchi',
        category: 'Agritourism',
        image: 'https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?q=80&w=800&auto=format&fit=crop',
        desc: 'A unique wildlife experience where you can see live ostriches and learn about the conservation of these magnificent birds.'
    },
    {
        name: 'Dormaa Ahenkro Palace',
        location: 'Dormaa Central',
        category: 'Culture',
        image: 'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?q=80&w=800&auto=format&fit=crop',
        desc: 'The traditional seat of the Dormaa state, showcasing rich history, regal architecture, and Bono cultural heritage.'
    },
    {
        name: 'Sunyani Royal Palace',
        location: 'Sunyani Municipal',
        category: 'Culture',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
        desc: 'The historic palace of the Sunyani Chief, representing the spiritual and administrative heart of the regional capital.'
    }
];

export default function TourismPage() {
    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
                    <div className="lg:w-1/2 space-y-8">
                        <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Discover Bono</span>
                        <h1 className="text-4xl md:text-6xl font-bold text-ghana-black leading-tight">
                            Explore the <br />
                            <span className="text-ghana-green">Natural Wonders</span> <br />
                            of the Heartlands
                        </h1>
                        <p className="text-gray-500 text-lg leading-relaxed">
                            From the majestic Duasidan Monkey Sanctuary to the historical palaces of our traditional rulers, the Bono Region offers a unique blend of nature, culture, and history.
                        </p>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2 px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-sm">
                                <Leaf className="w-4 h-4 text-ghana-green" />
                                Eco-Friendly
                            </div>
                            <div className="flex items-center gap-2 px-6 py-3 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-sm">
                                <Compass className="w-4 h-4 text-ghana-gold" />
                                Guided Tours
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2 relative aspect-square">
                        <div className="absolute inset-0 bg-ghana-gold/10 rounded-full translate-x-8 translate-y-8"></div>
                        <div className="relative h-full w-full rounded-[40px] overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80"
                                alt="Bono Tourism"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Featured Sites */}
                <h2 className="text-3xl font-bold text-ghana-black mb-12 text-center">Must-Visit Destinations</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {tourismSites.map((site, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden mb-6 shadow-xl">
                                <Image
                                    src={site.image}
                                    alt={site.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-ghana-black/80 via-transparent to-transparent"></div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest text-ghana-black mb-3 inline-block">
                                        {site.category}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white mb-2">{site.name}</h3>
                                    <div className="flex items-center gap-2 text-ghana-gold text-xs font-bold uppercase tracking-widest">
                                        <MapPin className="w-3 h-3" />
                                        {site.location}
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed px-4">
                                {site.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Culture Callout */}
                <div className="mt-32 bg-ghana-black rounded-[40px] p-12 md:p-20 relative overflow-hidden text-center text-white">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/kente-cloth.png')]"></div>
                    <div className="relative z-10">
                        <Star className="w-16 h-16 text-ghana-gold mx-auto mb-8" />
                        <h2 className="text-4xl font-bold mb-6">Experience Bono Culture</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
                            Our festivals, such as the Kwafie Festival of the Dormaa people, are vibrant celebrations of history, unity, and heritage.
                        </p>
                        <Link href="/traditional-rulers" className="btn-ghana-gold px-12 py-4 text-ghana-black">
                            Learn About Our Rulers
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
