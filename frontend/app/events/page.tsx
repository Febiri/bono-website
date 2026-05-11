'use client';

import { useState } from 'react';
import { 
    Calendar, 
    MapPin, 
    Clock, 
    ArrowRight,
    Search,
    PartyPopper
} from 'lucide-react';
import Link from 'next/link';

const events = [
    {
        title: 'Kwafie Festival',
        date: 'November 2026',
        location: 'Dormaa Ahenkro',
        category: 'Cultural',
        desc: 'The annual celebration of the Dormaa people to commemorate the bringing of fire to the region.'
    },
    {
        title: 'Bono Development Summit',
        date: 'June 15, 2026',
        location: 'Sunyani Technical University',
        category: 'Conference',
        desc: 'A gathering of regional leaders and stakeholders to discuss investment and development strategies.'
    },
    {
        title: 'Regional Trade Fair',
        date: 'August 1-7, 2026',
        location: 'Sunyani Jubilee Park',
        category: 'Business',
        desc: 'Showcasing the agricultural and industrial potential of all 12 districts.'
    }
];

export default function EventsPage() {
    return (
        <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
                    <div>
                        <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Calendar</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-ghana-black mt-4 mb-4">Regional Events</h1>
                        <p className="text-gray-500 max-w-xl">Join us for festivals, summits, and community gatherings across the Bono Region.</p>
                    </div>
                </div>

                {/* Events List */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {events.map((event, i) => (
                        <div key={i} className="bg-white rounded-[40px] p-8 md:p-12 border border-gray-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col md:flex-row gap-8">
                            <div className="md:w-32 flex flex-col items-center justify-center bg-ghana-black text-white rounded-3xl p-6 text-center">
                                <Calendar className="w-8 h-8 text-ghana-gold mb-2" />
                                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Scheduled</span>
                                <span className="text-sm font-bold mt-1 leading-tight">{event.date.split(' ')[0]} {event.date.split(' ')[1] || ''}</span>
                            </div>
                            <div className="flex-1 space-y-4">
                                <div className="flex items-center gap-3">
                                    <span className="bg-ghana-green/10 text-ghana-green px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                                        {event.category}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 group-hover:text-ghana-green transition-colors">{event.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{event.desc}</p>
                                <div className="flex flex-wrap gap-6 pt-4 border-t border-gray-50">
                                    <div className="flex items-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-widest">
                                        <MapPin className="w-4 h-4 text-ghana-red" />
                                        {event.location}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-400 font-bold uppercase tracking-widest">
                                        <Clock className="w-4 h-4 text-ghana-gold" />
                                        9:00 AM onwards
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Submit Event CTA */}
                <div className="mt-24 text-center py-20 bg-white rounded-[40px] border border-dashed border-gray-200">
                    <PartyPopper className="w-16 h-16 text-gray-100 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-ghana-black mb-2">Have an Event to Share?</h2>
                    <p className="text-gray-400 mb-8 max-w-sm mx-auto">Submit community events, town hall meetings, or cultural festivals to be featured on our official calendar.</p>
                    <Link href="/contact" className="btn-ghana-primary px-10">
                        Submit Event Details
                    </Link>
                </div>
            </div>
        </div>
    );
}
