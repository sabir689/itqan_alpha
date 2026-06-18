
import { motion } from 'framer-motion';
import { 
  Zap, Code2, Users, Search, Target, PenTool, Rocket 
} from 'lucide-react';

const features = [
  { icon: <Zap size={32} />, title: 'Fast Delivery', desc: 'We respect your time. Projects delivered in weeks, not months.' },
  { icon: <Code2 size={32} />, title: 'Modern Technology', desc: 'We use the latest technologies to build fast, secure, and scalable websites.' },
  { icon: <Users size={32} />, title: 'Business Focused', desc: 'We build websites that are designed to generate leads and grow your business.' },
];

const processSteps = [
  { id: '01', title: 'Discovery', desc: 'We learn about your business, goals, and target audience.', icon: <Search size={20} /> },
  { id: '02', title: 'Strategy', desc: 'We plan the structure, features, and roadmap for your project.', icon: <Target size={20} /> },
  { id: '03', title: 'Design', desc: 'We create modern UI/UX designs that your users will love.', icon: <PenTool size={20} /> },
  { id: '04', title: 'Development', desc: 'We build your website with clean, efficient, and scalable code.', icon: <Code2 size={20} /> },
  { id: '05', title: 'Launch', desc: 'We deploy your website and provide ongoing support.', icon: <Rocket size={20} /> },
];

const stats = [
  { val: '20+', label: 'Projects Completed' },
  { val: '98%', label: 'Client Satisfaction' },
  { val: '100%', label: 'Responsive Designs' },
  { val: '24h', label: 'Average Response Time' },
];

const AsceticDevSection = () => {
  return (
    <section className="bg-[#050505] text-white py-20 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-teal-400 font-mono text-sm tracking-widest uppercase mb-2">Why Choose Us</p>
          <h2 className="text-4xl md:text-5xl font-bold">Why Businesses Choose Itqan Alpha</h2>
        </motion.div>

        {/* Top Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10 }}
              className="bg-[#0a0a0a] border border-teal-900/30 p-8 rounded-2xl hover:border-teal-500/50 transition-colors"
            >
              <div className="text-teal-400 mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Process Timeline */}
        <div className="mb-24">
          <p className="text-teal-400 font-mono text-center text-sm tracking-widest uppercase mb-12">Our Process</p>
          <div className="relative">
            <div className="hidden md:block absolute top-6 left-[10%] right-[10%] border-t-2 border-dashed border-teal-900/50" />
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {processSteps.map((step, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#050505] border-2 border-teal-500 text-teal-400 flex items-center justify-center mb-4 z-10 shadow-[0_0_15px_rgba(20,184,166,0.3)]">
                    {step.icon}
                  </div>
                  <div className="font-mono text-teal-400 text-sm mb-1">{step.id}</div>
                  <h4 className="font-bold mb-2">{step.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed max-w-[160px]">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Footer */}
        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 40 }}
          className="bg-[#0a0a0a] border border-teal-900/30 rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">{stat.val}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AsceticDevSection;