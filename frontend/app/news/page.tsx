'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';
import Link from 'next/link';
import { 
    Calendar, 
    User, 
    ArrowRight,
    Search,
    Newspaper
} from 'lucide-react';

export default function NewsPage() {
    const [news, setNews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchNews = async () => {
            const { data } = await supabase
                .from('news')
                .select('*')
                .eq('is_published', true)
                .order('published_at', { ascending: false });
            
            if (data) setNews(data);
            setLoading(false);
        };
        fetchNews();
    }, []);

    const filteredNews = news.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
                    <div>
                        <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Press Center</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-ghana-black mt-4 mb-4">News & Announcements</h1>
                        <p className="text-gray-500 max-w-xl">Stay informed about government initiatives and regional developments.</p>
                    </div>
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search news..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                        />
                    </div>
                </div>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {loading ? (
                        Array(6).fill(0).map((_, i) => (
                            <div key={i} className="bg-white rounded-[40px] overflow-hidden animate-pulse border border-gray-100">
                                <div className="aspect-video bg-gray-100"></div>
                                <div className="p-8 space-y-4">
                                    <div className="h-6 bg-gray-100 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                                </div>
                            </div>
                        ))
                    ) : filteredNews.length === 0 ? (
                        <div className="col-span-full text-center py-20 bg-white rounded-[40px] border border-gray-100">
                            <Newspaper className="w-16 h-16 text-gray-100 mx-auto mb-4" />
                            <p className="text-gray-400 font-bold">No news articles found at the moment.</p>
                        </div>
                    ) : filteredNews.map((item) => (
                        <Link 
                            key={item.id} 
                            href={`/news/${item.slug}`}
                            className="group bg-white rounded-[40px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col"
                        >
                            <div className="relative aspect-video overflow-hidden">
                                {item.cover_image_url ? (
                                    <Image src={item.cover_image_url} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                                ) : (
                                    <div className="w-full h-full bg-ghana-black flex items-center justify-center">
                                        <Newspaper className="w-12 h-12 text-white/20" />
                                    </div>
                                )}
                                <div className="absolute top-6 left-6">
                                    <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-ghana-black">
                                        {item.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-10 flex-1 flex flex-col">
                                <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3 text-ghana-red" />
                                        {new Date(item.published_at).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <User className="w-3 h-3 text-ghana-green" />
                                        {item.author}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold text-ghana-black mb-4 leading-tight group-hover:text-ghana-green transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-8">
                                    {item.excerpt || 'Read the full story and stay updated with regional developments.'}
                                </p>
                                <div className="mt-auto flex items-center text-ghana-red font-bold text-xs uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                                    Read Article <ArrowRight className="w-4 h-4 ml-2" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
