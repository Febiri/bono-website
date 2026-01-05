'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function AddGalleryItemPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        category: 'Ceremony',
        imageUrl: '',
        is_published: true
    });

    const categories = ["Ceremony", "Project", "Culture", "Scenery", "Event"];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await api.gallery.create({
                ...formData,
                created_at: new Date().toISOString()
            });
            router.push('/dashboard/gallery');
        } catch (error) {
            console.error('Failed to add image:', error);
            alert('Failed to add image to gallery');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="flex items-center gap-4 mb-8">
                <Link href="/dashboard/gallery" className="p-2 hover:bg-gray-100 rounded-full">
                    <ArrowLeftIcon className="w-6 h-6" />
                </Link>
                <h1 className="text-3xl font-bold text-gray-900">Add to Gallery</h1>
            </div>

            <div className="card max-w-4xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title/Caption</label>
                        <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            className="input"
                            placeholder="Image description"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                            className="input"
                        >
                            {categories.map(c => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                        <input
                            type="url"
                            required
                            value={formData.imageUrl}
                            onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                            className="input"
                            placeholder="https://..."
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="is_published"
                            checked={formData.is_published}
                            onChange={e => setFormData({ ...formData, is_published: e.target.checked })}
                            className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                        />
                        <label htmlFor="is_published" className="text-sm font-medium text-gray-700">Publish Immediately</label>
                    </div>

                    <div className="flex justify-end gap-4">
                        <Link href="/dashboard/gallery" className="btn btn-secondary">Cancel</Link>
                        <button type="submit" disabled={loading} className="btn btn-primary">
                            {loading ? 'Adding...' : 'Add Image'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
