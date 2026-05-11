'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Plus, 
    Search, 
    Edit, 
    Trash, 
    Image as ImageIcon,
    Camera,
    Play
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AdminGallery() {
    const [photos, setPhotos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchPhotos();
    }, []);

    const fetchPhotos = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('gallery_photos')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (!error) setPhotos(data || []);
        setLoading(false);
    };

    const deletePhoto = async (id: string) => {
        if (!confirm('Are you sure you want to delete this photo?')) return;
        const { error } = await supabase.from('gallery_photos').delete().eq('id', id);
        if (!error) fetchPhotos();
    };

    const filteredPhotos = photos.filter(item => 
        (item.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.category || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search gallery..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div className="flex gap-2">
                    <Link href="/admin/gallery/new-photo" className="btn-ghana-primary px-6 flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Add Photo
                    </Link>
                    <Link href="/admin/gallery/new-video" className="bg-ghana-gold text-ghana-black px-6 py-2 rounded-xl font-bold flex items-center gap-2">
                        <Play className="w-4 h-4" />
                        Add Video
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {loading ? (
                    Array(8).fill(0).map((_, i) => (
                        <div key={i} className="aspect-square bg-gray-100 rounded-2xl animate-pulse"></div>
                    ))
                ) : filteredPhotos.length === 0 ? (
                    <div className="col-span-full py-20 text-center text-gray-400">
                        <Camera className="w-12 h-12 mx-auto mb-4 opacity-10" />
                        <p>No gallery items found.</p>
                    </div>
                ) : filteredPhotos.map((item) => (
                    <div key={item.id} className="group relative aspect-square bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                        <Image 
                            src={item.image_url} 
                            alt={item.title || ''} 
                            fill 
                            className="object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4 p-4 text-center">
                            <p className="text-white font-bold text-sm">{item.title}</p>
                            <div className="flex gap-2">
                                <Link 
                                    href={`/admin/gallery/${item.id}`}
                                    className="p-2 bg-white/20 hover:bg-white/40 text-white rounded-lg transition-all"
                                >
                                    <Edit className="w-4 h-4" />
                                </Link>
                                <button 
                                    onClick={() => deletePhoto(item.id)}
                                    className="p-2 bg-red-500/20 hover:bg-red-500/40 text-white rounded-lg transition-all"
                                >
                                    <Trash className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <div className="absolute top-3 left-3">
                            <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-[8px] font-black uppercase tracking-widest text-ghana-black rounded-full">
                                {item.category || 'General'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
