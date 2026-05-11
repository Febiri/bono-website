'use client';

import { 
    Building2, 
    Phone, 
    Mail, 
    MapPin,
    Search,
    ChevronRight
} from 'lucide-react';

const departments = [
    {
        name: 'Regional Health Directorate',
        head: 'Dr. Kofi Mensah',
        phone: '+233 35 202 1111',
        email: 'health@bonoregion.gov.gh',
        location: 'Adjacent to Regional Hospital, Sunyani'
    },
    {
        name: 'Regional Education Office',
        head: 'Mrs. Ama Serwaa',
        phone: '+233 35 202 2222',
        email: 'education@bonoregion.gov.gh',
        location: 'Ministries Block A, Sunyani'
    },
    {
        name: 'Department of Agriculture',
        head: 'Ing. Kwabena Boateng',
        phone: '+233 35 202 3333',
        email: 'agriculture@bonoregion.gov.gh',
        location: 'Old GRA Building, Sunyani'
    },
    {
        name: 'Social Welfare & Community Dev.',
        head: 'Madam Joyce Antwi',
        phone: '+233 35 202 4444',
        email: 'social@bonoregion.gov.gh',
        location: 'Ministries Block B, Sunyani'
    }
];

export default function OfficesPage() {
    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container-custom">
                {/* Header */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
                    <div>
                        <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Directory</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-ghana-black mt-4 mb-4">Offices & Departments</h1>
                        <p className="text-gray-500 max-w-xl">Find contact information and locations for regional government bodies.</p>
                    </div>
                </div>

                {/* Departments List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {departments.map((dept, i) => (
                        <div key={i} className="bg-gray-50 rounded-[40px] p-10 border border-gray-100 hover:bg-white hover:shadow-2xl hover:border-ghana-green transition-all duration-500 group">
                            <div className="flex justify-between items-start mb-8">
                                <div className="w-16 h-16 bg-ghana-green/10 rounded-2xl flex items-center justify-center text-ghana-green group-hover:bg-ghana-green group-hover:text-white transition-all">
                                    <Building2 className="w-8 h-8" />
                                </div>
                                <ChevronRight className="w-6 h-6 text-gray-200 group-hover:text-ghana-green group-hover:translate-x-2 transition-all" />
                            </div>
                            <h3 className="text-2xl font-bold text-ghana-black mb-6">{dept.name}</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-sm font-bold text-gray-500">
                                    <div className="w-1.5 h-1.5 rounded-full bg-ghana-red"></div>
                                    Head: {dept.head}
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-500">
                                    <Phone className="w-4 h-4 text-ghana-green" />
                                    {dept.phone}
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-500">
                                    <Mail className="w-4 h-4 text-ghana-gold" />
                                    {dept.email}
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-500">
                                    <MapPin className="w-4 h-4 text-ghana-red" />
                                    {dept.location}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
