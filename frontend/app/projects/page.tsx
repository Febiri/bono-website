'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Building, 
    MapPin, 
    ArrowRight,
    CheckCircle2,
    Clock,
    AlertCircle,
    Activity
} from 'lucide-react';

export default function ProjectsPage() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            const { data } = await supabase
                .from('projects')
                .select(`
                    *,
                    districts (name)
                `)
                .eq('is_active', true)
                .order('created_at', { ascending: false });
            
            if (data) setProjects(data);
            setLoading(false);
        };
        fetchProjects();
    }, []);

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Completed': return <CheckCircle2 className="w-4 h-4 text-ghana-green" />;
            case 'Ongoing': return <Activity className="w-4 h-4 text-blue-500" />;
            case 'Planned': return <Clock className="w-4 h-4 text-ghana-gold" />;
            case 'Stalled': return <AlertCircle className="w-4 h-4 text-red-500" />;
            default: return null;
        }
    };

    return (
        <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Development</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-ghana-black mt-4 mb-6">Regional Projects</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">Tracking infrastructure development and social interventions across the 12 districts of the Bono Region.</p>
                </div>

                {/* Projects List */}
                <div className="space-y-6">
                    {loading ? (
                        Array(3).fill(0).map((_, i) => (
                            <div key={i} className="bg-white rounded-3xl p-8 animate-pulse border border-gray-100">
                                <div className="h-6 bg-gray-100 rounded w-1/2 mb-4"></div>
                                <div className="h-4 bg-gray-100 rounded w-1/4"></div>
                            </div>
                        ))
                    ) : projects.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                            <Building className="w-16 h-16 text-gray-100 mx-auto mb-4" />
                            <p className="text-gray-400 font-bold">No active projects to display at this time.</p>
                        </div>
                    ) : projects.map((project) => (
                        <div key={project.id} className="bg-white rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col lg:flex-row gap-12 items-start lg:items-center">
                            <div className="flex-1 space-y-6">
                                <div className="flex flex-wrap items-center gap-4">
                                    <span className="px-4 py-1.5 bg-ghana-green/10 text-ghana-green rounded-full text-[10px] font-black uppercase tracking-widest">
                                        {project.category}
                                    </span>
                                    <div className="flex items-center gap-2 px-4 py-1.5 bg-gray-50 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-500">
                                        {getStatusIcon(project.status)}
                                        {project.status}
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                        <MapPin className="w-3 h-3" />
                                        {project.districts?.name || 'Multiple Districts'}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold text-ghana-black mb-4 leading-tight">{project.title}</h3>
                                    <p className="text-gray-500 leading-relaxed max-w-3xl">
                                        {project.description}
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-8 pt-4">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Agency</p>
                                        <p className="text-sm font-bold text-gray-700">{project.agency}</p>
                                    </div>
                                    {project.budget_ghs && (
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Budget (Est.)</p>
                                            <p className="text-sm font-bold text-gray-700">GH₵ {project.budget_ghs.toLocaleString()}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="w-full lg:w-64 space-y-4">
                                <div className="bg-gray-50 rounded-3xl p-6">
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Progress</span>
                                        <span className="text-xl font-black text-ghana-green">{project.progress_percent}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-gray-100">
                                        <div 
                                            className="h-full bg-ghana-green transition-all duration-1000" 
                                            style={{ width: `${project.progress_percent}%` }}
                                        ></div>
                                    </div>
                                </div>
                                <button className="w-full py-4 bg-ghana-black text-white rounded-2xl font-bold text-sm hover:bg-ghana-green transition-all">
                                    Full Project Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
