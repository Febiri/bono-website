'use client';

import Link from "next/link";
import Image from "next/image";

const footerLinks = {
    region: [
        { name: 'About Bono Region', href: '/about' },
        { name: 'Districts', href: '/districts' },
        { name: 'Traditional Rulers', href: '/traditional-rulers' },
        { name: 'Tourism & Culture', href: '/tourism' },
    ],
    government: [
        { name: 'Leadership', href: '/leadership' },
        { name: 'Development Projects', href: '/projects' },
        { name: 'Offices & Departments', href: '/offices' },
        { name: 'Documents Library', href: '/documents' },
    ],
    resources: [
        { name: 'News & Announcements', href: '/news' },
        { name: 'Job Opportunities', href: '/jobs' },
        { name: 'Events Calendar', href: '/events' },
        { name: 'Contact Us', href: '/contact' },
    ]
};

export default function Footer() {
    return (
        <footer className="bg-ghana-black text-white pt-20 pb-10">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="flex flex-col gap-6">
                        <Link href="/" className="flex items-center gap-4">
                            <Image 
                                src="/images/ghana-arms.png" 
                                alt="Ghana Coat of Arms" 
                                width={60} 
                                height={60} 
                                className="w-14 h-14 object-contain"
                            />
                            <div className="flex flex-col">
                                <span className="font-bold text-xl leading-tight">
                                    Bono Region <span className="text-ghana-gold">Portal</span>
                                </span>
                                <span className="text-[10px] uppercase tracking-widest text-gray-400">
                                    Official Government Platform
                                </span>
                            </div>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            The official digital gateway to the Bono Region of Ghana. Promoting transparency, development, and regional growth.
                        </p>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-ghana-green transition-colors cursor-pointer">
                                <span className="text-xs">FB</span>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-ghana-green transition-colors cursor-pointer">
                                <span className="text-xs">TW</span>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-ghana-green transition-colors cursor-pointer">
                                <span className="text-xs">IG</span>
                            </div>
                        </div>
                    </div>

                    {/* Links Sections */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title} className="flex flex-col gap-6">
                            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-ghana-gold">
                                {title}
                            </h3>
                            <ul className="flex flex-col gap-4">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <Link 
                                            href={link.href} 
                                            className="text-sm text-gray-400 hover:text-white transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-xs text-gray-500 text-center md:text-left">
                        © {new Date().getFullYear()} Bono Regional Coordinating Council. All Rights Reserved.
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                        Powered by <span className="font-bold text-gray-300">DevSpace Systems</span>
                    </div>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="text-xs text-gray-500 hover:text-white">Privacy Policy</Link>
                        <Link href="/terms" className="text-xs text-gray-500 hover:text-white">Terms of Use</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
