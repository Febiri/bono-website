'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { 
    ChevronLeft, 
    Save, 
    X,
    Camera,
    Loader2
} from 'lucide-react';
import Link from 'next/link';

export default function NewArticle() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        category: 'Regional News',
        author: 'RCC Communications',
        cover_image_url: '',
        body_html: '',
        is_published: false
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: value,
            slug: name === 'title' ? value.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') : prev.slug
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase
            .from('news')
            .insert([{
                ...formData,
                published_at: new Date().toISOString()
            }]);

        if (error) {
            alert('Error creating article: ' + error.message);
            setLoading(false);
        } else {
            router.push('/admin/news');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in">
            <div className="flex items-center justify-between">
                <Link href="/admin/news" className="flex items-center gap-2 text-gray-500 hover:text-ghana-black font-bold text-sm transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                    Back to News
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Create New Article</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                    {/* Title & Slug */}
                    <div className="grid gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Article Title</label>
                            <input 
                                type="text" 
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Enter a descriptive title..."
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all text-lg font-bold"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">URL Slug</label>
                            <div className="flex items-center gap-2 text-sm text-gray-400 bg-gray-50 px-4 py-2 rounded-xl border border-gray-200">
                                <span>/news/</span>
                                <input 
                                    type="text" 
                                    name="slug"
                                    value={formData.slug}
                                    onChange={handleChange}
                                    className="bg-transparent outline-none flex-1 font-medium text-ghana-green"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Metadata */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Category</label>
                            <select 
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            >
                                <option>Regional News</option>
                                <option>Government Announcement</option>
                                <option>Development Update</option>
                                <option>Event</option>
                                <option>Press Release</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Author</label>
                            <input 
                                type="text" 
                                name="author"
                                value={formData.author}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            />
                        </div>
                    </div>

                    {/* Cover Image */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Cover Image URL</label>
                        <div className="flex gap-4">
                            <input 
                                type="text" 
                                name="cover_image_url"
                                value={formData.cover_image_url}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            />
                            <button type="button" className="p-3 bg-gray-100 text-gray-400 rounded-xl hover:bg-gray-200 transition-all">
                                <Camera className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                    {/* Body Content */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Article Content (HTML/Markdown)</label>
                        <textarea 
                            name="body_html"
                            value={formData.body_html}
                            onChange={handleChange}
                            rows={12}
                            placeholder="Write your article content here..."
                            className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all font-mono text-sm"
                            required
                        />
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-3 p-4 bg-ghana-green/5 rounded-2xl border border-ghana-green/10">
                        <input 
                            type="checkbox" 
                            id="is_published"
                            checked={formData.is_published}
                            onChange={(e) => setFormData(prev => ({ ...prev, is_published: e.target.checked }))}
                            className="w-5 h-5 accent-ghana-green rounded"
                        />
                        <label htmlFor="is_published" className="text-sm font-bold text-ghana-green">Publish immediately</label>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="flex-1 btn-ghana-primary py-4 text-base flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                        {loading ? 'Saving...' : 'Save Article'}
                    </button>
                    <Link href="/admin/news" className="px-8 py-4 bg-white border border-gray-200 text-gray-500 font-bold rounded-xl hover:bg-gray-50 transition-all">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}
