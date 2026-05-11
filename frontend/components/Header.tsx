'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Bars3Icon, XMarkIcon, ChevronDownIcon } from "@heroicons/react/24/outline";

const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About the Region', href: '/about' },
    { 
        name: 'Government', 
        href: '#',
        children: [
            { name: 'Leadership', href: '/leadership', description: 'Regional Minister, DCEs, and MPs' },
            { name: 'Traditional Rulers', href: '/traditional-rulers', description: 'Paramount Chiefs and Queen Mothers' },
            { name: 'Offices & Departments', href: '/offices', description: 'Directory of regional government bodies' },
            { name: 'Districts', href: '/districts', description: 'Information on all 12 districts' },
        ]
    },
    { name: 'Development Projects', href: '/projects' },
    { name: 'News', href: '/news' },
    { name: 'Jobs', href: '/jobs' },
    { name: 'Tourism', href: '/tourism' },
];

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [governmentMenuOpen, setGovernmentMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white'}`}>
            {/* Ghana Colors Accent Bar */}
            <div className="h-1.5 w-full flex">
                <div className="flex-1 bg-[#CE1126]"></div>
                <div className="flex-1 bg-[#FCD116]"></div>
                <div className="flex-1 bg-[#006B3F]"></div>
            </div>

            <nav className="container-custom py-3">
                <div className="flex items-center justify-between">
                    {/* Logo Area */}
                    <Link href="/" className="flex items-center gap-3 md:gap-4 group">
                        <div className="flex items-center">
                            <Image 
                                src="/images/ghana-arms.png" 
                                alt="Ghana Coat of Arms" 
                                width={60} 
                                height={60} 
                                className="w-12 h-12 md:w-14 md:h-14 object-contain"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-lg md:text-xl leading-tight text-ghana-black group-hover:text-ghana-green transition-colors">
                                Bono Region <span className="text-ghana-green">Portal</span>
                            </span>
                            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium text-gray-500">
                                Gateway to the Bono Region
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navigation.map((item) => (
                            <div key={item.name} className="relative group h-full flex items-center">
                                {item.children ? (
                                    <button
                                        onMouseEnter={() => setGovernmentMenuOpen(true)}
                                        className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-gray-700 hover:text-ghana-green transition-colors rounded-lg group whitespace-nowrap"
                                    >
                                        {item.name}
                                        <ChevronDownIcon className={`h-4 w-4 transition-transform ${governmentMenuOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className="px-3 py-2 text-sm font-semibold text-gray-700 hover:text-ghana-green transition-colors rounded-lg whitespace-nowrap"
                                    >
                                        {item.name}
                                    </Link>
                                )}
                                
                                {item.children && (
                                    <div 
                                        className={`absolute top-full left-0 w-[280px] bg-white shadow-2xl rounded-xl p-4 border border-gray-100 transition-all duration-200 transform ${governmentMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}
                                        onMouseLeave={() => setGovernmentMenuOpen(false)}
                                    >
                                        <div className="grid gap-4">
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    href={child.href}
                                                    className="group/item flex flex-col p-2 rounded-lg hover:bg-gray-50 transition-all"
                                                    onClick={() => setGovernmentMenuOpen(false)}
                                                >
                                                    <span className="text-sm font-bold text-gray-900 group-hover/item:text-ghana-green">
                                                        {child.name}
                                                    </span>
                                                    <span className="text-xs text-gray-500">
                                                        {child.description}
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* CTAs & Mobile Toggle */}
                    <div className="flex items-center gap-3">
                        <Link 
                            href="/contact" 
                            className="hidden md:flex btn-ghana-primary px-5 py-2 text-xs uppercase tracking-wider"
                        >
                            Contact RCC
                        </Link>
                        
                        <button
                            type="button"
                            className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <XMarkIcon className="h-6 w-6" />
                            ) : (
                                <Bars3Icon className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="lg:hidden mt-4 bg-white border-t border-gray-100 pt-4 pb-6 animate-in">
                        <div className="flex flex-col gap-2">
                            {navigation.map((item) => (
                                <div key={item.name}>
                                    {item.children ? (
                                        <div className="flex flex-col">
                                            <span className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
                                                {item.name}
                                            </span>
                                            {item.children.map((child) => (
                                                <Link
                                                    key={child.name}
                                                    href={child.href}
                                                    className="px-6 py-2 text-base font-semibold text-gray-700 hover:text-ghana-green"
                                                    onClick={() => setMobileMenuOpen(false)}
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}
                                        </div>
                                    ) : (
                                        <Link
                                            href={item.href}
                                            className="px-4 py-2 text-base font-semibold text-gray-700 hover:text-ghana-green"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            {item.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                            <div className="px-4 mt-4">
                                <Link 
                                    href="/contact" 
                                    className="btn-ghana-primary w-full py-3" 
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Contact Office
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}

