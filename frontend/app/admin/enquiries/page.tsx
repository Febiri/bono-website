'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Mail, 
    Search, 
    Trash, 
    CheckCircle2,
    Clock,
    User,
    Phone,
    ArrowRight
} from 'lucide-react';

export default function AdminEnquiries() {
    const [enquiries, setEnquiries] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchEnquiries();
    }, []);

    const fetchEnquiries = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('enquiries')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (!error) setEnquiries(data || []);
        setLoading(false);
    };

    const deleteEnquiry = async (id: string) => {
        if (!confirm('Are you sure you want to delete this enquiry?')) return;
        const { error } = await supabase.from('enquiries').delete().eq('id', id);
        if (!error) fetchEnquiries();
    };

    const markAsRead = async (id: string) => {
        const { error } = await supabase
            .from('enquiries')
            .update({ status: 'read' })
            .eq('id', id);
        if (!error) fetchEnquiries();
    };

    const filteredEnquiries = enquiries.filter(e => 
        e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search by name or subject..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                    />
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <Clock className="w-4 h-4" />
                    Real-time Inbox
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {loading ? (
                    Array(3).fill(0).map((_, i) => (
                        <div key={i} className="bg-white p-8 rounded-3xl animate-pulse border border-gray-100 h-40"></div>
                    ))
                ) : filteredEnquiries.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
                        <Mail className="w-16 h-16 text-gray-100 mx-auto mb-4" />
                        <p className="text-gray-400 font-bold">No enquiries found in the inbox.</p>
                    </div>
                ) : filteredEnquiries.map((e) => (
                    <div key={e.id} className={`bg-white rounded-[32px] p-8 border ${e.status === 'new' ? 'border-ghana-green ring-1 ring-ghana-green/10 shadow-lg shadow-ghana-green/5' : 'border-gray-100 shadow-sm'} transition-all`}>
                        <div className="flex flex-col lg:flex-row justify-between gap-6">
                            <div className="flex-1 space-y-4">
                                <div className="flex items-center gap-3">
                                    {e.status === 'new' && (
                                        <span className="bg-ghana-green text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">New</span>
                                    )}
                                    <h3 className="text-lg font-bold text-gray-900">{e.subject}</h3>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed">{e.message}</p>
                                <div className="flex flex-wrap gap-6 pt-4 border-t border-gray-50">
                                    <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
                                        <User className="w-3.5 h-3.5 text-ghana-red" />
                                        {e.name}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
                                        <Mail className="w-3.5 h-3.5 text-ghana-gold" />
                                        {e.email}
                                    </div>
                                    {e.phone && (
                                        <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
                                            <Phone className="w-3.5 h-3.5 text-ghana-green" />
                                            {e.phone}
                                        </div>
                                    )}
                                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest ml-auto">
                                        <Clock className="w-3 h-3" />
                                        {new Date(e.created_at).toLocaleString()}
                                    </div>
                                </div>
                            </div>
                            <div className="flex lg:flex-col justify-end gap-2">
                                {e.status === 'new' && (
                                    <button 
                                        onClick={() => markAsRead(e.id)}
                                        className="p-3 bg-ghana-green/10 text-ghana-green rounded-2xl hover:bg-ghana-green hover:text-white transition-all"
                                        title="Mark as Read"
                                    >
                                        <CheckCircle2 className="w-5 h-5" />
                                    </button>
                                )}
                                <button 
                                    onClick={() => deleteEnquiry(e.id)}
                                    className="p-3 bg-red-50 text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all"
                                    title="Delete"
                                >
                                    <Trash className="w-5 h-5" />
                                </button>
                                <a 
                                    href={`mailto:${e.email}`}
                                    className="p-3 bg-gray-50 text-gray-400 rounded-2xl hover:bg-ghana-gold hover:text-black transition-all"
                                    title="Reply via Email"
                                >
                                    <ArrowRight className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
