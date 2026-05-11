'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { 
    ChevronLeft, 
    Save, 
    User,
    Loader2,
    Camera,
    Crown,
    MapPin
} from 'lucide-react';
import Link from 'next/link';

export default function NewTraditionalRuler() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        title: 'Paramount Chief',
        stool_name: '',
        traditional_area: '',
        photo_url: '',
        bio: '',
        sort_order: 0,
        is_active: true
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: type === 'number' ? parseInt(value) : value 
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase
            .from('traditional_rulers')
            .insert([formData]);

        if (error) {
            alert('Error saving profile: ' + error.message);
            setLoading(false);
        } else {
            router.push('/admin/traditional-rulers');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in">
            <div className="flex items-center justify-between">
                <Link href="/admin/traditional-rulers" className="flex items-center gap-2 text-gray-500 hover:text-ghana-black font-bold text-sm transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                    Back to Traditional Rulers
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Add Traditional Ruler</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-8">
                    {/* Portrait Section */}
                    <div className="flex flex-col items-center gap-6 pb-8 border-b border-gray-100">
                        <div className="w-32 h-32 rounded-full bg-gray-100 border-4 border-white shadow-xl overflow-hidden relative group">
                            {formData.photo_url ? (
                                <img src={formData.photo_url} alt="Preview" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                                    <User className="w-12 h-12" />
                                </div>
                            )}
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="text-white w-6 h-6" />
                            </div>
                        </div>
                        <div className="w-full max-w-sm">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block text-center mb-2">Portrait URL</label>
                            <input 
                                type="text" 
                                name="photo_url"
                                value={formData.photo_url}
                                onChange={handleChange}
                                placeholder="https://example.com/ruler.jpg"
                                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-gold outline-none text-center text-sm"
                            />
                        </div>
                    </div>

                    {/* Personal Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Name</label>
                            <input 
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. Osagyefo Oseadeeyo Agyeman Badu II"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-gold outline-none transition-all font-bold"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Title</label>
                            <select 
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-gold outline-none transition-all"
                            >
                                <option>Paramount Chief</option>
                                <option>Queen Mother</option>
                                <option>Sub-Chief</option>
                                <option>Traditional Leader</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Stool/Skin Name</label>
                            <input 
                                type="text" 
                                name="stool_name"
                                value={formData.stool_name}
                                onChange={handleChange}
                                placeholder="e.g. Dormaahene"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-gold outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Traditional Area</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input 
                                    type="text" 
                                    name="traditional_area"
                                    value={formData.traditional_area}
                                    onChange={handleChange}
                                    placeholder="e.g. Dormaa Traditional Area"
                                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-gold outline-none transition-all"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Bio */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Biography / History</label>
                        <textarea 
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            rows={8}
                            placeholder="Write about the ruler's lineage, achievements, and traditional role..."
                            className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-gold outline-none transition-all leading-relaxed"
                        />
                    </div>
                </div>

                <div className="flex gap-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="flex-1 btn-ghana-gold py-4 text-base flex items-center justify-center gap-2 text-ghana-black shadow-xl shadow-ghana-gold/10"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                        {loading ? 'Saving Profile...' : 'Save Profile'}
                    </button>
                    <Link href="/admin/traditional-rulers" className="px-8 py-4 bg-white border border-gray-200 text-gray-500 font-bold rounded-xl hover:bg-gray-50 transition-all">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}
