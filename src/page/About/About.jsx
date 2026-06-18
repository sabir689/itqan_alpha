import abid from '../../assets/abid.png'
import { motion } from 'framer-motion';
// eslint-disable-next-line no-unused-vars
import { FaGithub, FaLinkedin, FaEnvelope, FaGlobe, FaCheckCircle, FaUsers, FaChartLine, FaBullseye } from 'react-icons/fa';

// --- Updated Animated Bubbles Component ---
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

const About = () => {
    const bubbles = [
        { size: 150, top: '5%', left: '10%', delay: 0, duration: 10 },
        { size: 250, top: '20%', left: '60%', delay: 1, duration: 12 },
        { size: 100, top: '60%', left: '5%', delay: 2, duration: 8 },
        { size: 200, top: '50%', left: '80%', delay: 0.5, duration: 15 },
        { size: 120, top: '80%', left: '30%', delay: 3, duration: 9 },
        { size: 180, top: '10%', left: '90%', delay: 1.5, duration: 11 },
        { size: 90, top: '70%', left: '60%', delay: 2.5, duration: 7 },
    ];

    const missions = [
        { icon: FaBullseye, title: "Our Mission", desc: "To empower brands by crafting high-performance, aesthetically pleasing digital experiences that drive growth." },
        { icon: FaCheckCircle, title: "Our Values", desc: "Integrity, innovation, and client-centricity guide every line of code we write." },
        { icon: FaUsers, title: "Our Approach", desc: "We believe in collaborative transparency, ensuring our clients are involved at every stage of development." }
    ];

    return (
        <section className="relative bg-[#050505] text-white py-24 px-6 overflow-hidden">
            {/* Background Bubbles Layer */}
            {bubbles.map((b, i) => <Bubble key={i} {...b} />)}

            <div className="max-w-6xl mx-auto relative z-10">
                
                {/* Intro Section */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
                    <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                        <h2 className="text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                            About Itqan Alpha
                        </h2>
                        <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                            We are a team of passionate developers and designers who love creating modern, fast, and user-focused websites.
                        </p>
                    </motion.div>
                    
                    <motion.div whileHover={{ scale: 1.02 }} className="rounded-3xl p-1 bg-gradient-to-br from-teal-500 to-transparent">
                        <div className="rounded-[22px] overflow-hidden bg-[#050505]">
                           <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085" alt="Workspace" className="w-full h-full object-cover" />
                        </div>
                    </motion.div>
                </div>

                {/* Mission & Values Section */}
                <div className="grid md:grid-cols-3 gap-8 mb-24">
                    {missions.map((item, i) => (
                        <div key={i} className="p-8 rounded-3xl border border-white/5 bg-[#111]/30 backdrop-blur-lg hover:border-teal-500/30 transition-all">
                            <item.icon className="text-4xl text-teal-500 mb-6" />
                            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {[
                        { val: "20+", label: "Projects Completed" },
                        { val: "98%", label: "Client Satisfaction" },
                        { val: "3+", label: "Years Experience" }
                    ].map((stat, i) => (
                        <motion.div key={i} whileHover={{ y: -10 }} className="bg-[#111]/40 backdrop-blur-xl p-8 rounded-3xl border border-white/10 text-center hover:border-teal-500/50 transition-colors">
                            <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-teal-500 mb-2">{stat.val}</div>
                            <div className="text-gray-400 font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Founder Section */}
                <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} className="relative bg-[#111]/30 backdrop-blur-2xl p-10 md:p-16 rounded-[40px] border border-white/5 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-4xl font-bold mb-4">Meet The Founder</h3>
                        <p className="text-teal-500 font-semibold mb-6 uppercase tracking-widest text-sm">ABID | Full Stack Developer | SEO EXPERT</p>
                        <p className="text-gray-400 mb-8 text-lg leading-relaxed">
                            I started Itqan Alpha with a mission to help businesses stand out online with modern websites that are fast, beautiful, and built to convert.
                        </p>
                        <div className="flex gap-6">
                            {[FaGithub, FaLinkedin, FaEnvelope, FaGlobe].map((Icon, i) => (
                                <Icon key={i} className="text-2xl text-gray-500 hover:text-teal-500 transition-all cursor-pointer hover:scale-125" />
                            ))}
                        </div>
                    </div>
                    <div className="relative group">
                         <div className="absolute inset-0 bg-teal-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                         <img src={abid} alt="Aniket" className="relative rounded-3xl w-full h-[400px] object-cover border border-white/10" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;