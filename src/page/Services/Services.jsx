
import { motion } from 'framer-motion';
import { Target, Bot, CodeXml, Megaphone, BarChart3 } from 'lucide-react';
import { Link } from 'react-router';

// Animation for Background Bubbles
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
        className="absolute rounded-full pointer-events-none z-0"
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

const bubbles = [
    { size: 150, top: '5%', left: '10%', delay: 0, duration: 10 },
    { size: 250, top: '20%', left: '60%', delay: 1, duration: 12 },
    { size: 100, top: '60%', left: '5%', delay: 2, duration: 8 },
    { size: 200, top: '50%', left: '80%', delay: 0.5, duration: 15 },
    { size: 120, top: '80%', left: '30%', delay: 3, duration: 9 },
    { size: 180, top: '10%', left: '90%', delay: 1.5, duration: 11 },
    { size: 90, top: '70%', left: '60%', delay: 2.5, duration: 7 },
];

const servicesData = [
    { icon: Target, title: 'Lead Gen & Outreach', features: ['B2B Lead Generation', 'Appointment Setting', 'Cold Email Outreach', 'LinkedIn Outreach', 'Email Infrastructure Setup', 'PPC Advertising'] },
    { icon: Bot, title: 'AI & Automation', features: ['AI Agents', 'AI Chatbots', 'AI Calling Systems', 'CRM Setup', 'Workflow Automation', 'Customer Support Auto'] },
    { icon: CodeXml, title: 'Web & App Development', features: ['Website Design', 'Web Development', 'Landing Pages', 'UI/UX Design', 'Enterprise Software', 'Mobile App Dev'] },
    { icon: Megaphone, title: 'Marketing & Branding', features: ['Branding', 'SEO', 'SEM', 'Content Marketing', 'Social Media', 'Influencer Marketing', 'Event Marketing'] },
    { icon: BarChart3, title: 'Strategy & Analytics', features: ['Analytics & Reporting', 'Data Analytics', 'Business Consulting', 'Growth Strategy', 'Performance Optimization'] }
];

const Services = () => {
    return (
        <section className="bg-[#050505] text-white py-20 px-6 font-sans relative overflow-hidden">
            {/* Background Animations */}
            {bubbles.map((b, i) => <Bubble key={i} {...b} />)}

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Leveraging AI and technology to scale businesses through data-driven strategies and custom digital solutions.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {servicesData.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <div key={index} className="bg-[#111]/80 backdrop-blur-sm p-8 rounded-2xl border border-[#222] transition-all duration-300 hover:border-[#00d4ff] hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,212,255,0.15)] group">
                                <div className="bg-gradient-to-br from-[#00d4ff20] to-[#0072ff20] w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-[#00d4ff20] group-hover:rotate-[-10deg] transition-transform">
                                    <Icon className="w-8 h-8 text-[#00d4ff]" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-2xl font-bold mb-6 group-hover:text-[#00d4ff] transition-colors">{service.title}</h3>
                                <ul className="space-y-3">
                                    {service.features.map((feature, i) => (
                                        <li key={i} className="text-gray-400 flex items-center hover:text-white hover:translate-x-1 transition-all cursor-default">
                                            <span className="text-[#0072ff] font-bold mr-3">•</span> {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>

                {/* Premium CTA */}
                <div className="max-w-8xl mx-auto bg-gradient-to-r from-teal-900/30 to-gray-900 border border-teal-800/50 p-8 md:p-12 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-500 hover:border-teal-700 hover:shadow-2xl hover:shadow-teal-900/20">

                    {/* Content */}
                    <div className="transform transition-transform duration-300 hover:scale-[1.01]">
                        <h2 className="text-3xl font-bold mb-2">Ready To Build<br />Something Better?</h2>
                        <p className="text-gray-400">Let's create a website that helps your business stand online.</p>
                    </div>

                    {/* Button with Hover Animation */}
                    <Link to="/contact">
                    <button className="bg-teal-500 hover:bg-teal-400 text-black font-semibold py-4 px-8 rounded-lg flex items-center gap-2 whitespace-nowrap transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/30 active:scale-95">
                        Start Your Project
                        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </button>
                    </Link>

                </div>
            </div>
        </section>
    );
};

export default Services;