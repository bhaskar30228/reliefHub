'use client';

import { useState, useEffect, FC} from 'react';
import {
    ArrowRight,
    AlertTriangle,
    Users,
    Truck,
    MapPin,
    LifeBuoy,
    X,
    CheckCircle,
    Target
} from 'lucide-react';
import Footer from '@/components/Footer';

// --- TYPE DEFINITIONS (Kept for potential future use) ---
export interface EmergencyAlert {
    id: number;
    message: string;
    timestamp: string;
    severity: 'Critical' | 'High' | 'Moderate';
}

export interface HelpRequest {
    id: number;
    type: string;
    details: string;
    location: string;
    urgency: 'Critical' | 'High' | 'Moderate';
    timestamp: string;
    lat: number;
    lng: number;
}

export interface Resource {
    id: number;
    name: string;
    type: string;
    quantity: number;
    location: string;
    provider: string;
    lat: number;
    lng: number;
}

export interface NGO {
    id: number;
    name: string;
    specialization: string;
    active_personnel: number;
}


// --- NAVBAR COMPONENT ---
export const Navbar: FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const body = document.body;
        if (isMenuOpen) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = 'auto';
        }
        return () => { body.style.overflow = 'auto'; };
    }, [isMenuOpen]);

    const navLinks = [
        { href: '/dashboard', label: 'Dashboard' },
        { href: '/request', label: 'Request' },
        { href: '/resources', label: 'Resources' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <a href="#" className="flex-shrink-0 flex items-center gap-3 group">
                        <LifeBuoy className="h-8 w-8 text-blue-600 transition-transform duration-300 group-hover:rotate-12" />
                        <span className="text-2xl font-bold text-gray-800 tracking-tight">Relief<span className="text-blue-600">Hub</span></span>
                    </a>

                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map(link => (
                            <a key={link.label} href={link.href} className="font-semibold text-gray-600 hover:text-blue-600 transition-colors duration-300">{link.label}</a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-4">
                        <a href="/request" className="hidden sm:flex items-center gap-2 text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold rounded-full px-6 py-3 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/30">
                            <AlertTriangle size={18} />
                            <span>Report Emergency</span>
                        </a>
                        <button onClick={() => setIsMenuOpen(true)} className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100" aria-label="Open menu">
                           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`fixed inset-0 bg-black/30 z-40 transition-opacity md:hidden ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMenuOpen(false)}></div>
            <div className={`fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white z-50 shadow-xl transition-transform duration-300 ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="pt-5 pb-6 px-5 h-full flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                         <a href="#" className="flex items-center gap-3">
                            <LifeBuoy className="h-8 w-8 text-blue-600" />
                            <span className="text-xl font-bold text-gray-800">Relief<span className="text-blue-600">Hub</span></span>
                        </a>
                        <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-md text-gray-500 hover:bg-gray-100" aria-label="Close menu">
                            <X className="h-6 w-6" />
                        </button>
                    </div>
                    <nav className="flex-1 space-y-2">
                        {navLinks.map(link => (
                             <a key={link.label} href={link.href} onClick={() => setIsMenuOpen(false)} className="block p-3 rounded-lg font-medium text-gray-700 hover:bg-gray-50">{link.label}</a>
                        ))}
                    </nav>
                    <div className="py-6">
                        <a href="/request" className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-transparent rounded-full shadow-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-600">
                             <AlertTriangle size={18} />
                             <span>Report Emergency</span>
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};




// --- NEW HOME PAGE COMPONENT ---
export default function Home() {
    
    const features = [
        { icon: <MapPin />, title: "Live Geospatial Map", desc: "Visualize real-time requests and resource locations for optimal coordination." },
        { icon: <AlertTriangle />, title: "Instant Alerts", desc: "Broadcast critical information and emergency alerts to all stakeholders instantly." },
        { icon: <Users />, title: "NGO & Volunteer Hub", desc: "A central platform for NGOs to coordinate efforts and for volunteers to find opportunities." },
        { icon: <Truck />, title: "Smart Resource Logistics", desc: "Efficiently manage and track the allocation of essential supplies like food, water, and medical aid." },
    ];
    
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Navbar />

            {/* HERO SECTION */}
            <main className="flex-1">
                <section className="relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
                    <div className="absolute inset-0 bg-black/20"></div>
                     <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                            Connecting Help, Instantly.
                        </h1>
                        <p className="text-lg md:text-xl text-blue-100/90 max-w-3xl mx-auto mb-8">
                            ReliefHub is a unified platform for real-time disaster response coordination, bringing together victims, NGOs, and government agencies to deliver aid faster and more effectively.
                        </p>
                        <div className="flex justify-center gap-4 flex-wrap">
                            <a href="/dashboard" className="inline-flex items-center gap-2 text-white bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 font-semibold rounded-full px-8 py-4 transition-all duration-300 transform hover:scale-105 shadow-lg">
                                View Live Dashboard <ArrowRight size={20} />
                            </a>
                        </div>
                    </div>
                </section>
                
                {/* OUR MISSION SECTION */}
                <section className="py-20 bg-slate-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Mission</h2>
                            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                                To minimize suffering during disasters by leveraging technology to create a transparent, efficient, and collaborative relief ecosystem.
                            </p>
                        </div>
                        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                            <div className="flex flex-col items-center">
                                <div className="p-4 bg-blue-100 text-blue-600 rounded-full mb-4">
                                    <Target size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Speed & Efficiency</h3>
                                <p className="text-gray-600 mt-2">Reduce response times by providing a clear, real-time picture of the situation on the ground.</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="p-4 bg-green-100 text-green-600 rounded-full mb-4">
                                    <CheckCircle size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Transparency</h3>
                                <p className="text-gray-600 mt-2">Ensure aid reaches those who need it most by tracking resources from donation to delivery.</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="p-4 bg-purple-100 text-purple-600 rounded-full mb-4">
                                    <Users size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Collaboration</h3>
                                <p className="text-gray-600 mt-2">Break down silos between organizations to foster a coordinated and powerful joint response.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FEATURES SECTION */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                                A Unified Platform for Critical Response
                            </h2>
                            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                                Our platform provides the essential tools to streamline every aspect of disaster response.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {features.map((feature, index) => (
                                <div key={index} className="text-center p-6 bg-slate-50 rounded-2xl border border-gray-200/80 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                                    <div className="text-blue-600 bg-blue-100 p-4 rounded-xl inline-block mb-5">
                                        {feature.icon}
                                    </div>
                                    <h3 className="font-bold text-xl mb-2 text-gray-900">{feature.title}</h3>
                                    <p className="text-gray-600">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CALL TO ACTION SECTION */}
                 <section className="bg-slate-50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                         <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Join Us in Making a Difference
                        </h2>
                        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto mb-8">
                            Whether you are an individual, an NGO, or a government agency, you can play a vital role in building resilient communities.
                        </p>
                        <a href="#" className="inline-flex items-center gap-2 text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 font-semibold rounded-full px-8 py-4 transition-all duration-300 transform hover:scale-105 shadow-lg">
                            Learn How You Can Help
                        </a>
                    </div>
                </section>

            </main>
            <Footer/>
        </div>
    );
}

