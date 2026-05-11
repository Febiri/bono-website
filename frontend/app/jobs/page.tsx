'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Briefcase, 
    MapPin, 
    Calendar,
    ArrowRight,
    Building2,
    Search,
    Filter
} from 'lucide-react';
import Link from 'next/link';

export default function JobsPage() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            const { data } = await supabase
                .from('jobs')
                .select(`
                    *,
                    districts (name)
                `)
                .eq('is_active', true)
                .order('created_at', { ascending: false });
            
            if (data) setJobs(data);
            setLoading(false);
        };
        fetchJobs();
    }, []);

    const filteredJobs = jobs.filter(j => 
        j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.organization.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
                    <div>
                        <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Opportunities</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-ghana-black mt-4 mb-4">Job Board</h1>
                        <p className="text-gray-500 max-w-xl">Connecting citizens with careers in the public and private sectors of the Bono Region.</p>
                    </div>
                    <div className="relative w-full lg:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search by role or company..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Jobs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {loading ? (
                        Array(4).fill(0).map((_, i) => (
                            <div key={i} className="bg-white rounded-[40px] p-10 animate-pulse border border-gray-100">
                                <div className="h-6 bg-gray-100 rounded w-3/4 mb-4"></div>
                                <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                            </div>
                        ))
                    ) : filteredJobs.length === 0 ? (
                        <div className="col-span-full text-center py-20 bg-white rounded-[40px] border border-gray-100">
                            <Briefcase className="w-16 h-16 text-gray-100 mx-auto mb-4" />
                            <p className="text-gray-400 font-bold">No active job vacancies found at this time.</p>
                        </div>
                    ) : filteredJobs.map((job) => (
                        <div key={job.id} className="bg-white rounded-[40px] p-10 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all group">
                            <div className="flex justify-between items-start mb-8">
                                <div className="w-16 h-16 bg-ghana-gold/10 rounded-2xl flex items-center justify-center text-ghana-gold group-hover:bg-ghana-gold group-hover:text-black transition-all">
                                    <Building2 className="w-8 h-8" />
                                </div>
                                <span className="bg-ghana-green/10 text-ghana-green px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    {job.job_type}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold text-ghana-black mb-2 group-hover:text-ghana-green transition-colors">{job.title}</h3>
                            <p className="text-gray-400 font-bold text-sm mb-6">{job.organization}</p>
                            
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                    <MapPin className="w-4 h-4 text-ghana-red" />
                                    {job.districts?.name || 'Regional (Multiple)'}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                    <Calendar className="w-4 h-4 text-ghana-green" />
                                    Deadline: {new Date(job.deadline).toLocaleDateString()}
                                </div>
                            </div>

                            <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-10">
                                {job.description}
                            </p>

                            <Link 
                                href={`/jobs/${job.id}`}
                                className="inline-flex items-center gap-2 text-ghana-black font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all"
                            >
                                View Application Details <ArrowRight className="w-4 h-4 text-ghana-green" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
