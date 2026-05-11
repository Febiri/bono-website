'use client';

import Image from "next/image";
import Link from "next/link";
import { 
    ArrowRightIcon, 
    NewspaperIcon, 
    BriefcaseIcon, 
    MapIcon, 
    UserGroupIcon, 
    BuildingOffice2Icon,
    CameraIcon
} from "@heroicons/react/24/outline";

const stats = [
    { label: 'Population', value: '1,208,651', sub: '2021 Census' },
    { label: 'Districts', value: '12', sub: 'Administrative Units' },
    { label: 'Total Area', value: '39,557', sub: 'Square Kilometers' },
    { label: 'Regional Capital', value: 'Sunyani', sub: 'Gateway City' },
];

const quickLinks = [
    { name: 'Government Leaders', icon: UserGroupIcon, href: '/leadership', color: 'bg-ghana-red' },
    { name: 'Development Projects', icon: BuildingOffice2Icon, href: '/projects', color: 'bg-ghana-gold' },
    { name: 'Job Opportunities', icon: BriefcaseIcon, href: '/jobs', color: 'bg-ghana-green' },
    { name: 'Regional News', icon: NewspaperIcon, href: '/news', color: 'bg-ghana-black' },
    { name: 'Explore Tourism', icon: CameraIcon, href: '/tourism', color: 'bg-ghana-red' },
    { name: 'Districts Directory', icon: MapIcon, href: '/districts', color: 'bg-ghana-green' },
];

export default function Home() {
    return (
        <div className="flex flex-col w-full">
            {/* 1. HERO SECTION */}
            <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
                <Image 
                    src="/images/hero-landscape.png" 
                    alt="Bono Region Landscape" 
                    fill 
                    className="object-cover brightness-[0.4]"
                    priority
                />
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl animate-in">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-12 h-1 bg-ghana-gold"></div>
                            <span className="text-ghana-gold uppercase tracking-[0.3em] font-bold text-sm">Official Government Portal</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]">
                            Welcome to the <br />
                            <span className="text-ghana-gold">Bono Region</span>
                        </h1>
                        <p className="text-xl text-gray-200 mb-10 leading-relaxed font-light max-w-2xl">
                            The heart of Ghana's agricultural and economic growth. Discover our rich culture, administrative leadership, and transformative development projects.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/about" className="btn-ghana-gold px-10 py-4 text-base group">
                                Explore the Region
                                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link href="/projects" className="btn-ghana-primary px-10 py-4 text-base bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all">
                                View Development Projects
                            </Link>
                        </div>
                    </div>
                </div>
                
                {/* Ghana colors strip at bottom of hero */}
                <div className="absolute bottom-0 left-0 w-full h-2 flex">
                    <div className="flex-1 bg-[#CE1126]"></div>
                    <div className="flex-1 bg-[#FCD116]"></div>
                    <div className="flex-1 bg-[#006B3F]"></div>
                </div>
            </section>

            {/* 2. STATS BAR */}
            <section className="bg-white py-12 border-b border-gray-100">
                <div className="container-custom">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, i) => (
                            <div key={i} className="flex flex-col items-center text-center group">
                                <span className="text-3xl md:text-4xl font-bold text-ghana-black mb-1 group-hover:text-ghana-green transition-colors">
                                    {stat.value}
                                    {stat.label === 'Total Area' && <span className="text-sm align-top ml-1 font-medium">km²</span>}
                                </span>
                                <span className="text-sm font-bold uppercase tracking-widest text-ghana-green mb-1">{stat.label}</span>
                                <span className="text-xs text-gray-400">{stat.sub}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. QUICK LINKS GRID */}
            <section className="py-24 bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-ghana-black mb-4">How can we help you?</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Quickly access regional services, information, and opportunities across the Bono Region.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {quickLinks.map((link, i) => (
                            <Link key={i} href={link.href} className="group bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all">
                                <div className={`w-14 h-14 ${link.color} rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                                    <link.icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-ghana-black mb-2 group-hover:text-ghana-green transition-colors">{link.name}</h3>
                                <p className="text-sm text-gray-500 mb-6 leading-relaxed">Access the official database of {link.name.toLowerCase()} in the Bono Region.</p>
                                <div className="flex items-center text-ghana-green font-bold text-xs uppercase tracking-widest">
                                    Learn More <ArrowRightIcon className="w-4 h-4 ml-2" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. MINISTER'S MESSAGE */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container-custom">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="relative w-full lg:w-1/2 aspect-square max-w-md">
                            <div className="absolute inset-0 bg-ghana-gold translate-x-4 translate-y-4 rounded-3xl"></div>
                            <div className="relative h-full w-full rounded-3xl overflow-hidden shadow-2xl">
                                <Image 
                                    src="/images/minister.png" 
                                    alt="Regional Minister" 
                                    fill 
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-ghana-green text-white p-6 rounded-2xl shadow-xl max-w-[240px]">
                                <p className="text-sm italic font-medium">"Our vision is to transform the Bono Region into a modern economic hub through innovation and inclusive governance."</p>
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2">
                            <div className="mb-6">
                                <span className="text-ghana-red font-bold uppercase tracking-widest text-xs">Regional Leadership</span>
                                <h2 className="text-4xl font-bold text-ghana-black mt-2 mb-4">Message from the Regional Minister</h2>
                                <div className="w-20 h-1.5 bg-ghana-gold rounded-full"></div>
                            </div>
                            <div className="prose prose-lg text-gray-600 mb-10 leading-relaxed">
                                <p>Welcome to the official portal of the Bono Region. As your Regional Minister, my commitment is to ensure that every citizen and investor has access to the information and services they need to thrive.</p>
                                <p>This digital gateway reflects our dedication to transparency, accountability, and the efficient delivery of government services across all our 12 districts.</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="font-bold text-ghana-black text-xl">Hon. Justina Owusu-Banahene</span>
                                <span className="text-ghana-green font-semibold uppercase tracking-widest text-sm">Bono Regional Minister</span>
                            </div>
                            <Link href="/leadership/minister" className="inline-flex items-center mt-8 text-ghana-red font-bold hover:gap-3 transition-all">
                                Read Full Biography <ArrowRightIcon className="w-5 h-5 ml-2" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. NEWS & PROJECTS HUB */}
            <section className="py-32 relative overflow-hidden bg-ghana-black">
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-ghana-green/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-ghana-red/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
                
                <div className="container-custom relative z-10">
                    <div className="max-w-4xl mx-auto text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-ghana-gold text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                            Stay Updated
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                            Regional <span className="text-ghana-gold">Updates</span> Hub
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
                            The latest insights, press releases, and development milestones from across our 12 administrative districts.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {/* News Portal Card */}
                        <Link href="/news" className="group relative overflow-hidden rounded-[40px] p-1 bg-gradient-to-br from-white/20 to-transparent">
                            <div className="relative h-full bg-[#111] rounded-[39px] p-10 md:p-14 transition-all duration-500 group-hover:bg-transparent overflow-hidden">
                                {/* Hover background effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-ghana-gold/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-ghana-gold/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                                        <NewspaperIcon className="w-8 h-8 text-ghana-gold" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-4">News & Press</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-xs">
                                        Official statements, media releases, and community stories from the Regional Coordinating Council.
                                    </p>
                                    <div className="flex items-center gap-2 text-ghana-gold font-black text-xs uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                                        Enter News Portal <ArrowRightIcon className="w-4 h-4" />
                                    </div>
                                </div>

                                {/* Abstract decorative shape */}
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-white/5 rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
                            </div>
                        </Link>

                        {/* Projects Portal Card */}
                        <Link href="/projects" className="group relative overflow-hidden rounded-[40px] p-1 bg-gradient-to-br from-white/20 to-transparent">
                            <div className="relative h-full bg-[#111] rounded-[39px] p-10 md:p-14 transition-all duration-500 group-hover:bg-transparent overflow-hidden">
                                {/* Hover background effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-ghana-green/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                
                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-ghana-green/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                                        <BuildingOffice2Icon className="w-8 h-8 text-ghana-green" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-4">Regional Projects</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-xs">
                                        Track the progress of infrastructure, education, and healthcare initiatives across the region.
                                    </p>
                                    <div className="flex items-center gap-2 text-ghana-green font-black text-xs uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                                        View Projects Track <ArrowRightIcon className="w-4 h-4" />
                                    </div>
                                </div>

                                {/* Abstract decorative shape */}
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-white/5 rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
