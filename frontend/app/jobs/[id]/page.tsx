'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';
import { 
    Briefcase, 
    MapPin, 
    Calendar, 
    ChevronLeft,
    Building2,
    Clock,
    Send,
    CheckCircle2
} from 'lucide-react';

export default function JobDetailPage() {
    const params = useParams();
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchJob();
        }
    }, [params.id]);

    const fetchJob = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('jobs')
            .select(`
                *,
                districts (name)
            `)
            .eq('id', params.id)
            .single();
        
        if (error) {
            console.error('Error fetching job:', error);
        } else {
            setJob(data);
        }
        setLoading(false);
    };

    if (loading) {
        return <div className="pt-40 container-custom animate-pulse h-screen"></div>;
    }

    if (!job) {
        return (
            <div className="pt-40 pb-24 text-center">
                <Briefcase className="w-16 h-16 text-gray-100 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Job Posting Not Found</h1>
                <Link href="/jobs" className="btn-ghana-primary px-8 inline-flex">
                    Back to Jobs
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
            <div className="container-custom">
                {/* Back Button */}
                <Link href="/jobs" className="inline-flex items-center gap-2 text-gray-400 hover:text-ghana-green font-bold text-sm mb-12 transition-colors group">
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Job Board
                </Link>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Left Column: Job Details */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-gray-100">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                                <div className="flex items-center gap-6">
                                    <div className="w-20 h-20 bg-ghana-gold/10 rounded-3xl flex items-center justify-center text-ghana-gold">
                                        <Building2 className="w-10 h-10" />
                                    </div>
                                    <div>
                                        <h1 className="text-3xl font-black text-ghana-black leading-tight mb-2">{job.title}</h1>
                                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">{job.organization}</p>
                                    </div>
                                </div>
                                <span className="bg-ghana-green text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    {job.job_type}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pb-12 mb-12 border-b border-gray-50">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Location</p>
                                    <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                        <MapPin className="w-4 h-4 text-ghana-red" />
                                        {job.districts?.name || 'Regional'}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Deadline</p>
                                    <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                        <Calendar className="w-4 h-4 text-ghana-green" />
                                        {new Date(job.deadline).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Sector</p>
                                    <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                        <Briefcase className="w-4 h-4 text-ghana-gold" />
                                        {job.sector}
                                    </div>
                                </div>
                            </div>

                            <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                                <h3 className="text-ghana-black font-bold mb-4">Role Description</h3>
                                <div className="whitespace-pre-wrap mb-12">{job.description}</div>
                                
                                <h3 className="text-ghana-black font-bold mb-4">How to Apply</h3>
                                <div className="bg-ghana-gold/5 p-8 rounded-3xl border border-ghana-gold/10 font-bold text-ghana-black whitespace-pre-wrap">
                                    {job.how_to_apply}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-ghana-black rounded-[40px] p-10 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-ghana-gold/10 rounded-full blur-3xl"></div>
                            <h2 className="text-xl font-bold mb-6 relative z-10">Application Reminder</h2>
                            <ul className="space-y-4 relative z-10">
                                <li className="flex items-start gap-3 text-sm text-gray-400">
                                    <CheckCircle2 className="w-5 h-5 text-ghana-green shrink-0" />
                                    Ensure all documents are attached.
                                </li>
                                <li className="flex items-start gap-3 text-sm text-gray-400">
                                    <CheckCircle2 className="w-5 h-5 text-ghana-green shrink-0" />
                                    Review the specific district requirements.
                                </li>
                                <li className="flex items-start gap-3 text-sm text-gray-400">
                                    <CheckCircle2 className="w-5 h-5 text-ghana-green shrink-0" />
                                    Apply before the deadline.
                                </li>
                            </ul>
                            <div className="mt-10 p-6 bg-white/10 rounded-2xl border border-white/10">
                                <p className="text-xs font-bold uppercase tracking-widest text-ghana-gold mb-2">Deadline</p>
                                <p className="text-xl font-black">{new Date(job.deadline).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-[40px] p-10 border border-gray-100 text-center">
                            <h3 className="font-bold text-gray-900 mb-2">Need Assistance?</h3>
                            <p className="text-sm text-gray-500 mb-6">Contact the regional HR department for clarification on this role.</p>
                            <Link href="/contact" className="btn-ghana-primary w-full py-4 flex items-center justify-center gap-2">
                                <Send className="w-4 h-4" />
                                Contact HR
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
