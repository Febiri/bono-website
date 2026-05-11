'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { 
    ChevronLeft, 
    Save, 
    Briefcase,
    Loader2,
    Calendar
} from 'lucide-react';
import Link from 'next/link';

export default function NewJob() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [districts, setDistricts] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        title: '',
        organization: 'Bono Regional Coordinating Council',
        job_type: 'Full-time',
        sector: 'Public Service',
        district_id: '',
        deadline: '',
        description: '',
        how_to_apply: '',
        is_active: true
    });

    useEffect(() => {
        const fetchDistricts = async () => {
            const { data } = await supabase.from('districts').select('id, name').order('name');
            if (data) setDistricts(data);
        };
        fetchDistricts();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase
            .from('jobs')
            .insert([formData]);

        if (error) {
            alert('Error creating job: ' + error.message);
            setLoading(false);
        } else {
            router.push('/admin/jobs');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in">
            <div className="flex items-center justify-between">
                <Link href="/admin/jobs" className="flex items-center gap-2 text-gray-500 hover:text-ghana-black font-bold text-sm transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                    Back to Jobs
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Post New Job</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                    {/* Job Title */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Job Title</label>
                        <input 
                            type="text" 
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. Regional Planning Officer"
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all text-lg font-bold"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Organization</label>
                            <input 
                                type="text" 
                                name="organization"
                                value={formData.organization}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Sector</label>
                            <input 
                                type="text" 
                                name="sector"
                                value={formData.sector}
                                onChange={handleChange}
                                placeholder="e.g. Health, Education, Admin"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Job Type</label>
                            <select 
                                name="job_type"
                                value={formData.job_type}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            >
                                <option>Full-time</option>
                                <option>Contract</option>
                                <option>Internship</option>
                                <option>Volunteer</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Application Deadline</label>
                            <input 
                                type="date" 
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">District (Location)</label>
                        <select 
                            name="district_id"
                            value={formData.district_id}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                        >
                            <option value="">Regional (Sunyani Base)</option>
                            {districts.map(d => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Job Description</label>
                        <textarea 
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={8}
                            placeholder="Outline the responsibilities, requirements, and qualifications..."
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">How to Apply</label>
                        <textarea 
                            name="how_to_apply"
                            value={formData.how_to_apply}
                            onChange={handleChange}
                            rows={4}
                            placeholder="e.g. Send your CV to hr@bonoregion.gov.gh or apply in person at the RCC."
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all font-bold"
                            required
                        />
                    </div>
                </div>

                <div className="flex gap-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="flex-1 btn-ghana-primary py-4 text-base flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                        {loading ? 'Posting...' : 'Post Job'}
                    </button>
                    <Link href="/admin/jobs" className="px-8 py-4 bg-white border border-gray-200 text-gray-500 font-bold rounded-xl hover:bg-gray-50 transition-all">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}
