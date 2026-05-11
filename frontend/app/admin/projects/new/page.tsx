'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { 
    ChevronLeft, 
    Save, 
    Building2,
    Loader2
} from 'lucide-react';
import Link from 'next/link';

export default function NewProject() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [districts, setDistricts] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        title: '',
        category: 'Road',
        status: 'Ongoing',
        district_id: '',
        agency: '',
        budget_ghs: '',
        progress_percent: 0,
        description: '',
        funding_source: 'Government of Ghana',
        is_featured: false
    });

    useEffect(() => {
        const fetchDistricts = async () => {
            const { data } = await supabase.from('districts').select('id, name').order('name');
            if (data) setDistricts(data);
        };
        fetchDistricts();
    }, []);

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
            .from('projects')
            .insert([formData]);

        if (error) {
            alert('Error creating project: ' + error.message);
            setLoading(false);
        } else {
            router.push('/admin/projects');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in">
            <div className="flex items-center justify-between">
                <Link href="/admin/projects" className="flex items-center gap-2 text-gray-500 hover:text-ghana-black font-bold text-sm transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                    Back to Projects
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Add New Project</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                    {/* Basic Info */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Project Title</label>
                        <input 
                            type="text" 
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. Construction of Sunyani-Odumase Road"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all text-lg font-bold"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Category</label>
                            <select 
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            >
                                <option>Road</option>
                                <option>Health</option>
                                <option>Education</option>
                                <option>Water & Sanitation</option>
                                <option>Agriculture</option>
                                <option>Energy</option>
                                <option>Housing</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">District</label>
                            <select 
                                name="district_id"
                                value={formData.district_id}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                                required
                            >
                                <option value="">Select District...</option>
                                {districts.map(d => (
                                    <option key={d.id} value={d.id}>{d.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Current Status</label>
                            <select 
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            >
                                <option>Planned</option>
                                <option>Ongoing</option>
                                <option>Completed</option>
                                <option>Stalled</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Progress (%)</label>
                            <input 
                                type="number" 
                                name="progress_percent"
                                min="0"
                                max="100"
                                value={formData.progress_percent}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all font-bold text-ghana-green"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Contracting Agency</label>
                            <input 
                                type="text" 
                                name="agency"
                                value={formData.agency}
                                onChange={handleChange}
                                placeholder="e.g. Ministry of Roads & Highways"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Budget (GHS)</label>
                            <input 
                                type="number" 
                                name="budget_ghs"
                                value={formData.budget_ghs}
                                onChange={handleChange}
                                placeholder="e.g. 5000000"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Project Description</label>
                        <textarea 
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={6}
                            placeholder="Provide details about the project scope, objectives, and impact..."
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                        />
                    </div>

                    <div className="flex items-center gap-3 p-4 bg-ghana-gold/5 rounded-2xl border border-ghana-gold/10">
                        <input 
                            type="checkbox" 
                            id="is_featured"
                            checked={formData.is_featured}
                            onChange={(e) => setFormData(prev => ({ ...prev, is_featured: e.target.checked }))}
                            className="w-5 h-5 accent-ghana-gold rounded"
                        />
                        <label htmlFor="is_featured" className="text-sm font-bold text-ghana-gold">Feature on homepage</label>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="flex-1 btn-ghana-primary py-4 text-base flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                        {loading ? 'Adding Project...' : 'Save Project'}
                    </button>
                    <Link href="/admin/projects" className="px-8 py-4 bg-white border border-gray-200 text-gray-500 font-bold rounded-xl hover:bg-gray-50 transition-all">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}
