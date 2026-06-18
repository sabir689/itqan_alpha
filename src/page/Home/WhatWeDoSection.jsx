
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // Required for navigation
import { Target, Bot, CodeXml, Megaphone, BarChart3, Layout } from 'lucide-react';
import projectLaptop from '../../assets/service.png';

// 1. Component for the floating bubbles
const Bubble = ({ size, top, left, delay, duration }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{
            opacity: [0.2, 0.5, 0.2],
            y: [0, -50, 0],
            scale: [1, 1.1, 1]
        }}
        transition={{
            duration: duration || 8,
            repeat: Infinity,
            delay: delay || 0,
            ease: "easeInOut"
        }}
        className="absolute rounded-full pointer-events-none"
        style={{
            width: size,
            height: size,
            top,
            left,
            background: 'radial-gradient(circle at 30% 30%, rgba(20, 184, 166, 0.3), rgba(20, 184, 166, 0.05))',
            boxShadow: '0 0 20px rgba(20, 184, 166, 0.2), inset 0 0 10px rgba(255, 255, 255, 0.1)'
        }}
    />
);

const ServiceCard = ({ icon: Icon, title, description, path }) => (
    <div className="bg-[#0a0a0a]/80 backdrop-blur-sm border border-teal-900/30 p-8 rounded-2xl relative z-10 hover:border-teal-500/50 transition-all duration-300">
        <div className="text-teal-400 mb-4 text-2xl"><Icon size={32} /></div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">{description}</p>
        
        {/* Linked to services page */}
        <Link 
            to={path} 
            className="text-teal-400 text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all"
        >
            Learn more →
        </Link>
    </div>
);

const bubbles = [
    { size: 150, top: '5%', left: '10%', delay: 0, duration: 10 },
    { size: 250, top: '20%', left: '60%', delay: 1, duration: 12 },
    { size: 100, top: '60%', left: '5%', delay: 8, duration: 8 },
    { size: 200, top: '50%', left: '80%', delay: 0.5, duration: 15 },
];

const WhatWeDoSection = () => {
    const services = [
        { icon: Target, title: 'Lead Gen & Outreach', description: 'B2B Lead Gen, Appointment Setting, Cold Email, LinkedIn Outreach, & Infrastructure.', path: '/services' },
        { icon: Bot, title: 'AI & Automation', description: 'AI Agents, Chatbots, Calling Systems, CRM Setup, & Workflow Automation.', path: '/services' },
        { icon: CodeXml, title: 'Software Development', description: 'Enterprise Software, Mobile Apps, Game Dev, & Custom Web Applications.', path: '/services' },
        { icon: Layout, title: 'Design & Web', description: 'Website Design, Landing Page Development, UI/UX Design, & Branding.', path: '/services' },
        { icon: Megaphone, title: 'Marketing', description: 'SEO, SEM, PPC, Content Marketing, Social Media, & Influencer Campaigns.', path: '/services' },
        { icon: BarChart3, title: 'Strategy & Analytics', description: 'Data Analytics, Business Consulting, Growth Strategy, & Performance Optimization.', path: '/services' },
    ];

    return (
        <section className="bg-[#050505] py-20 px-6 relative overflow-hidden">
            {bubbles.map((bubble, i) => <Bubble key={i} {...bubble} />)}

            <div className="container mx-auto relative z-10">
                <div className="mb-16">
                    <h4 className="text-teal-400 font-mono text-xs tracking-[0.2em] uppercase mb-2">Our Expertise</h4>
                    <h2 className="text-5xl font-bold text-white">What We Do</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                    {services.map((s, i) => <ServiceCard key={i} {...s} />)}
                </div>

                <div className="bg-[#0a0a0a]/80 backdrop-blur-sm border border-teal-900/30 rounded-3xl p-8 lg:p-12 grid lg:grid-cols-12 gap-8 items-start relative z-10">
                    <div className="lg:col-span-6 ">
                        <img src={projectLaptop} alt="Project Mockup" className="w-full h-auto object-contain rounded-2xl" />
                    </div>

                    <div className="lg:col-span-3">
                        <p className="text-teal-400 font-mono text-xs uppercase tracking-widest mb-2">Featured Project</p>
                        <h3 className="text-4xl font-bold text-white mb-6">Apex E-commerce Re-platforming</h3>
                        <p className="text-gray-400 mb-8 text-sm">We designed and developed a modern, high-performance platform that delivers results.</p>
                        <Link to="/services" className="inline-block border border-teal-500 text-teal-400 px-6 py-3 rounded-lg hover:bg-teal-500 hover:text-black transition-all">
                            View Case Study →
                        </Link>
                    </div>

                    <div className="lg:col-span-3 bg-[#050505]/50 border border-teal-900/30 p-8 rounded-2xl">
                        <div className="space-y-8">
                            {[
                                { val: '+78%', label: 'Increase In Conversion' },
                                { val: '+42%', label: 'Higher Average Order Value' },
                                { val: '-35%', label: 'Load Time Reduction' }
                            ].map((stat, i) => (
                                <div key={i}>
                                    <div className="text-4xl font-bold text-teal-400">{stat.val}</div>
                                    <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhatWeDoSection;