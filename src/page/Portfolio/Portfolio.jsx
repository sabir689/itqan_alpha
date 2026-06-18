import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

const projects = [
  // AI & Automation (5)
  { id: 1, title: 'AI Lead Qualifier', category: 'AI & Automation', result: '+300% Speed', desc: 'Automated SDR qualification with LLM agents.', tech: ['OpenAI', 'Node.js'], img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80' },
  { id: 2, title: 'Smart Voice Agent', category: 'AI & Automation', result: '+50% Appts', desc: '24/7 AI voice calling system for clinics.', tech: ['Vapi', 'Python'], img: 'https://i.ibb.co.com/fY4q2mqX/voice.png' },
  { id: 3, title: 'CRM Automation', category: 'AI & Automation', result: '+40% ROI', desc: 'Seamless lead routing from landing to closing.', tech: ['HubSpot', 'Zapier'], img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80' },
  { id: 4, title: 'Support Chatbot', category: 'AI & Automation', result: '+90% CSAT', desc: 'Intelligent support bot for e-commerce stores.', tech: ['LangChain', 'OpenAI'], img: 'https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?auto=format&fit=crop&w=600&q=80' },
  { id: 5, title: 'Data Extraction AI', category: 'AI & Automation', result: '+75% Time', desc: 'Automated invoice processing and data entry.', tech: ['Python', 'AWS'], img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80' },

  // Websites (5)
  { id: 6, title: 'Fitness Landing Page', category: 'Websites', result: '+65% Leads', desc: 'High-conversion site for boutique gyms.', tech: ['Next.js', 'Framer'], img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80' },
  { id: 7, title: 'Marketing Agency Site', category: 'Websites', result: '+60% Traffic', desc: 'Multi-lingual agency site with advanced SEO.', tech: ['Next.js', 'Sanity'], img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80' },
  { id: 8, title: 'Law Firm Portal', category: 'Websites', result: '+45% Leads', desc: 'Professional site focused on trust and conversion.', tech: ['React', 'Tailwind'], img: 'https://i.ibb.co.com/mFYMRFh9/clio.jpg' },
  { id: 9, title: 'Real Estate Showcase', category: 'Websites', result: '+50% Views', desc: 'Immersive property viewing experience.', tech: ['Next.js', 'GSAP'], img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80' },
  { id: 10, title: 'Restaurant Site', category: 'Websites', result: '+45% Bookings', desc: 'Dynamic menu and booking site.', tech: ['React', 'Firebase'], img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80' },

  // Web Applications (5)
  { id: 11, title: 'Fintech Dashboard', category: 'Web Applications', result: '+70% Ret.', desc: 'Wealth tracking app with secure login.', tech: ['React', 'Node.js'], img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80' },
  { id: 12, title: 'Project Management', category: 'Web Applications', result: '+50% Velocity', desc: 'Agile team collaboration software.', tech: ['React', 'PostgreSQL'], img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80' },
  { id: 13, title: 'Learning Platform', category: 'Web Applications', result: '+80% Usage', desc: 'Custom LMS for corporate training.', tech: ['Next.js', 'Supabase'], img: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80' },
  { id: 14, title: 'Inventory Tracker', category: 'Web Applications', result: '+35% Savings', desc: 'Internal stock management system.', tech: ['Vue', 'Express'], img: 'https://i.ibb.co.com/PZ1DHXvZ/dada.webp' },
  { id: 15, title: 'Health Tracker App', category: 'Web Applications', result: '+60% User', desc: 'Patient vitals logging platform.', tech: ['React Native', 'AWS'], img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80' },

  // E-Commerce (5)
  { id: 16, title: 'Luxury Retail Store', category: 'E-Commerce', result: '+55% Sales', desc: 'High-end shopping experience.', tech: ['Next.js', 'Stripe'], img: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=600&q=80' },
  { id: 17, title: 'Fashion Catalog', category: 'E-Commerce', result: '+40% Revenue', desc: 'AI-recommendation shopping site.', tech: ['Shopify', 'React'], img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80' },
  { id: 18, title: 'Subscription Box', category: 'E-Commerce', result: '+45% LTV', desc: 'Recurring revenue billing portal.', tech: ['Next.js', 'Paypal'], img: 'https://i.ibb.co.com/GfnnmdJF/dadad.jpg' },
  { id: 19, title: 'Electronics Shop', category: 'E-Commerce', result: '+30% Conv.', desc: 'Fast filtering product store.', tech: ['React', 'MongoDB'], img: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80' },
  { id: 20, title: 'Digital Goods Store', category: 'E-Commerce', result: '+50% Sales', desc: 'Instant file delivery portal.', tech: ['Next.js', 'Stripe'], img: 'https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=600&q=80' },

  // Dashboards (5)
  { id: 21, title: 'SaaS Analytics', category: 'Dashboards', result: '+42% Eff.', desc: 'Real-time KPI visualization suite.', tech: ['React', 'D3.js'], img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80' },
  { id: 22, title: 'Crypto Monitor', category: 'Dashboards', result: '+80% Volume', desc: 'Live market tracking platform.', tech: ['React', 'WebSocket'], img: 'https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&w=600&q=80' },
  { id: 23, title: 'Ad Spend Manager', category: 'Dashboards', result: '+25% Growth', desc: 'Predictive ROI optimization tool.', tech: ['Python', 'React'], img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80' },
  { id: 24, title: 'Energy Grid Dashboard', category: 'Dashboards', result: '+20% Saving', desc: 'Corporate energy usage monitoring.', tech: ['React', 'Node.js'], img: 'https://i.ibb.co.com/3mQHbZGd/power.png' },
  { id: 25, title: 'User Behavior Map', category: 'Dashboards', result: '+60% Ret.', desc: 'Heatmap visualization interface.', tech: ['React', 'Firebase'], img: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=600&q=80' }
];

const categories = ['All', 'AI & Automation', 'Websites', 'Web Applications', 'E-Commerce', 'Dashboards'];

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('All');
  const filtered = activeTab === 'All' ? projects : projects.filter(p => p.category === activeTab);

  return (
    <section className="bg-[#050505] text-white py-16 md:py-24 px-6 relative overflow-hidden">
      {/* Background Bubbles Rendered */}
      {bubbles.map((b, i) => <Bubble key={i} {...b} />)}

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-8 md:mb-12 text-center">Case Studies</h2>

        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 md:px-6 md:py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 ${activeTab === cat
                ? 'bg-teal-500 text-black shadow-lg shadow-teal-500/20'
                : 'bg-[#111]/80 backdrop-blur-sm text-gray-400 hover:bg-[#222] hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#111]/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/5 hover:border-teal-500/30 transition-colors group"
              >
                <div className="h-56 overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6 md:p-8">
                  <span className="text-teal-500 text-[10px] font-bold uppercase tracking-widest">{p.category}</span>
                  <h3 className="text-xl font-bold mt-2 mb-3">{p.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">{p.desc}</p>
                  <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                    <div className="text-3xl font-black">{p.result}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
export default Portfolio;