'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { 
    Mail, 
    Phone, 
    MapPin, 
    Send,
    CheckCircle2,
    Loader2
} from 'lucide-react';

export default function ContactPage() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: 'General Enquiry',
        message: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { error } = await supabase
            .from('enquiries')
            .insert([formData]);

        if (error) {
            alert('Error sending message: ' + error.message);
            setLoading(false);
        } else {
            setSuccess(true);
            setLoading(false);
            setFormData({ name: '', email: '', phone: '', subject: 'General Enquiry', message: '' });
        }
    };

    return (
        <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="max-w-3xl mb-16">
                    <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Get in Touch</span>
                    <h1 className="text-4xl md:text-6xl font-bold text-ghana-black mt-4 mb-6">Contact the Regional Coordinating Council</h1>
                    <p className="text-gray-500 text-lg leading-relaxed">
                        Have a question about regional development, services, or opportunities? Our team is here to assist you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl shadow-gray-200/50 border border-gray-100">
                        {success ? (
                            <div className="text-center py-20 space-y-6 animate-in">
                                <div className="w-20 h-20 bg-ghana-green/10 rounded-full flex items-center justify-center mx-auto">
                                    <CheckCircle2 className="w-10 h-10 text-ghana-green" />
                                </div>
                                <h2 className="text-2xl font-bold text-ghana-black">Message Sent Successfully!</h2>
                                <p className="text-gray-500">Thank you for reaching out. We will get back to you shortly.</p>
                                <button 
                                    onClick={() => setSuccess(false)}
                                    className="btn-ghana-primary px-10"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Name</label>
                                        <input 
                                            type="text" 
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                                            placeholder="Enter full name"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                                        <input 
                                            type="email" 
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
                                        <input 
                                            type="text" 
                                            value={formData.phone}
                                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                                            placeholder="+233..."
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Subject</label>
                                        <select 
                                            value={formData.subject}
                                            onChange={(e) => setFormData({...formData, subject: e.target.value})}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                                        >
                                            <option>General Enquiry</option>
                                            <option>Development Projects</option>
                                            <option>Business & Investment</option>
                                            <option>Media Enquiry</option>
                                            <option>Feedback/Complaints</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Message</label>
                                    <textarea 
                                        rows={6}
                                        value={formData.message}
                                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-ghana-green outline-none transition-all"
                                        placeholder="How can we help you?"
                                        required
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className="w-full btn-ghana-primary py-4 text-base flex items-center justify-center gap-2 shadow-xl shadow-ghana-green/20"
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                                    {loading ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Contact Info & Map */}
                    <div className="space-y-12">
                        <div className="grid sm:grid-cols-2 gap-8">
                            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                                <div className="w-12 h-12 bg-ghana-red/10 rounded-2xl flex items-center justify-center text-ghana-red mb-6">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-ghana-black mb-2">Office Location</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    Bono Regional Coordinating Council,<br />
                                    Administrative Capital, Sunyani,<br />
                                    Bono Region, Ghana.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                                <div className="w-12 h-12 bg-ghana-green/10 rounded-2xl flex items-center justify-center text-ghana-green mb-6">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-ghana-black mb-2">Direct Contact</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">
                                    Tel: +233 (0) 35 202 3456<br />
                                    Email: info@bonoregion.gov.gh<br />
                                    Web: www.bonoregion.gov.gh
                                </p>
                            </div>
                        </div>

                        {/* Styled Map Placeholder */}
                        <div className="relative aspect-video rounded-[40px] overflow-hidden shadow-2xl bg-gray-200 border-4 border-white">
                            <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/lon,lat,zoom/1000x600?access_token=PLACEHOLDER')] bg-cover bg-center">
                                {/* This is a stylized placeholder for the map */}
                                <div className="absolute inset-0 bg-ghana-black/10 flex items-center justify-center">
                                    <div className="bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4">
                                        <div className="w-10 h-10 bg-ghana-red rounded-full flex items-center justify-center text-white">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-ghana-black">RCC Headquarters</p>
                                            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Sunyani, Bono Region</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
