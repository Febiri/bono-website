'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';
import Link from 'next/link';
import { 
    Calendar, 
    User, 
    ArrowLeft, 
    ChevronLeft,
    Clock,
    Share2,
    Newspaper
} from 'lucide-react';

export default function NewsDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [article, setArticle] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.slug) {
            fetchArticle();
        }
    }, [params.slug]);

    const fetchArticle = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('news')
            .select('*')
            .eq('slug', params.slug)
            .single();
        
        if (error) {
            console.error('Error fetching article:', error);
        } else {
            setArticle(data);
        }
        setLoading(false);
    };

    if (loading) {
        return (
            <div className="pt-40 pb-24 container-custom animate-pulse">
                <div className="h-4 bg-gray-100 rounded w-24 mb-8"></div>
                <div className="h-12 bg-gray-100 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-100 rounded w-1/4 mb-12"></div>
                <div className="aspect-video bg-gray-100 rounded-[40px]"></div>
            </div>
        );
    }

    if (!article) {
        return (
            <div className="pt-40 pb-24 text-center">
                <Newspaper className="w-16 h-16 text-gray-100 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
                <Link href="/news" className="btn-ghana-primary px-8 inline-flex">
                    Back to News
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container-custom">
                {/* Back Button */}
                <Link href="/news" className="inline-flex items-center gap-2 text-gray-400 hover:text-ghana-green font-bold text-sm mb-12 transition-colors group">
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to News
                </Link>

                <article className="max-w-4xl mx-auto">
                    {/* Header */}
                    <header className="mb-12 text-center lg:text-left">
                        <span className="bg-ghana-green/10 text-ghana-green px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 inline-block">
                            {article.category}
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-ghana-black leading-tight mb-8">
                            {article.title}
                        </h1>
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 text-[10px] font-black uppercase tracking-widest text-gray-400">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-ghana-red" />
                                {new Date(article.published_at).toLocaleDateString(undefined, { dateStyle: 'long' })}
                            </div>
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4 text-ghana-green" />
                                {article.author}
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-ghana-gold" />
                                5 min read
                            </div>
                        </div>
                    </header>

                    {/* Cover Image */}
                    {article.cover_image_url && (
                        <div className="relative aspect-video rounded-[40px] overflow-hidden shadow-2xl mb-16">
                            <Image 
                                src={article.cover_image_url} 
                                alt={article.title} 
                                fill 
                                className="object-cover"
                            />
                        </div>
                    )}

                    {/* Content */}
                    <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed whitespace-pre-wrap font-medium">
                        {article.content}
                    </div>

                    {/* Footer / Share */}
                    <div className="mt-20 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-black uppercase tracking-widest text-gray-400">Share Article</span>
                            <div className="flex gap-2">
                                <button className="p-3 rounded-2xl bg-gray-50 hover:bg-ghana-green hover:text-white transition-all">
                                    <Share2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <Link href="/news" className="btn-ghana-primary px-10">
                            Read More News
                        </Link>
                    </div>
                </article>
            </div>
        </div>
    );
}
