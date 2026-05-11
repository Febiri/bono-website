'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { 
    Save, 
    ArrowLeft, 
    MapPin, 
    Users, 
    Maximize2,
    Info,
    CheckCircle2
} from 'lucide-react';
import Link from 'next/link';

export default function DistrictForm() {
    const { id } = useParams();
    const router = useRouter();
    const isNew = id === 'new';

    const [loading, setLoading] = useState(!isNew);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    
    const [formData, setFormData] = useState({
        name: '',
        capital: '',
        area_km2: '',
        population: '',
        dce_name: '',
        description: '',
        is_active: true
    });

    useEffect(() => {
        if (!isNew) {
            fetchDistrict();
        }
    }, [id]);

    const fetchDistrict = async () => {
        const { data, error } = await supabase
            .from('districts')
            .select('*')
            .eq('id', id)
            .single();
        
        if (!error && data) {
            setFormData({
                name: data.name || '',
                capital: data.capital || '',
                area_km2: data.area_km2?.toString() || '',
                population: data.population?.toString() || '',
                dce_name: data.dce_name || '',
                description: data.description || '',
                is_active: data.is_active
            });
        }
        setLoading(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMessage(null);

        const dataToSave = {
            ...formData,
            area_km2: formData.area_km2 ? parseFloat(formData.area_km2) : null,
            population: formData.population ? parseInt(formData.population) : null
        };

        let error;
        if (isNew) {
            const { error: err } = await supabase
                .from('districts')
                .insert([dataToSave]);
            error = err;
        } else {
            const { error: err } = await supabase
                .from('districts')
                .update(dataToSave)
                .eq('id', id);
            error = err;
        }

        if (error) {
            setMessage('Error: ' + error.message);
        } else {
            setMessage('District saved successfully!');
            setTimeout(() => router.push('/admin/districts'), 1500);
        }
        setSaving(false);
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading district data...</div>;

    return (
        <div className="max-w-4xl space-y-8 pb-20">
            <div className="flex items-center justify-between">
                <Link href="/admin/districts" className="flex items-center gap-2 text-gray-500 hover:text-ghana-black transition-colors font-bold">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Districts
                </Link>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12">
                <div className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 bg-ghana-green/10 rounded-2xl flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-ghana-green" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{isNew ? 'Add New District' : 'Edit District'}</h1>
                        <p className="text-gray-500 text-sm">Fill in the official details of the district.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* District Name */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">District Name</label>
                            <input 
                                type="text" 
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none"
                                placeholder="e.g. Sunyani Municipal"
                            />
                        </div>

                        {/* Capital */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">District Capital</label>
                            <input 
                                type="text" 
                                required
                                value={formData.capital}
                                onChange={(e) => setFormData({...formData, capital: e.target.value})}
                                className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none"
                                placeholder="e.g. Sunyani"
                            />
                        </div>

                        {/* DCE Name */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">DCE / MCE Name</label>
                            <input 
                                type="text" 
                                value={formData.dce_name}
                                onChange={(e) => setFormData({...formData, dce_name: e.target.value})}
                                className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none"
                                placeholder="Hon. Name Surname"
                            />
                        </div>

                        {/* Population */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Population</label>
                            <div className="relative">
                                <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input 
                                    type="number" 
                                    value={formData.population}
                                    onChange={(e) => setFormData({...formData, population: e.target.value})}
                                    className="w-full pl-12 pr-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none"
                                    placeholder="0"
                                />
                            </div>
                        </div>

                        {/* Area */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Area (sq km)</label>
                            <div className="relative">
                                <Maximize2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input 
                                    type="number" 
                                    step="0.01"
                                    value={formData.area_km2}
                                    onChange={(e) => setFormData({...formData, area_km2: e.target.value})}
                                    className="w-full pl-12 pr-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>

                        {/* Active Status */}
                        <div className="space-y-2 flex flex-col justify-end">
                            <label className="flex items-center gap-3 cursor-pointer p-3 bg-gray-50 rounded-xl border border-gray-200">
                                <input 
                                    type="checkbox" 
                                    checked={formData.is_active}
                                    onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
                                    className="w-5 h-5 rounded border-gray-300 text-ghana-green focus:ring-ghana-green"
                                />
                                <span className="text-sm font-bold text-gray-700">District is Active</span>
                            </label>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Description</label>
                        <div className="relative">
                            <Info className="absolute left-4 top-4 w-4 h-4 text-gray-400" />
                            <textarea 
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none min-h-[150px]"
                                placeholder="Describe the district's economic activities, landmarks, etc."
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4 pt-6">
                        <button 
                            type="submit" 
                            disabled={saving}
                            className="btn-ghana-primary px-10 py-4 text-base shadow-xl shadow-ghana-green/20 flex items-center gap-2 disabled:opacity-50"
                        >
                            <Save className="w-5 h-5" />
                            {saving ? 'Saving...' : 'Save District Data'}
                        </button>
                        {message && (
                            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm ${message.includes('Error') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                                {!message.includes('Error') && <CheckCircle2 className="w-4 h-4" />}
                                {message}
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
