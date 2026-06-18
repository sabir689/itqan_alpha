
import { motion } from 'framer-motion';
import hero from '../../assets/hero.png';
import { Link } from 'react-router';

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

const HeroSection = () => {
    const bubbles = [
        { size: 150, top: '5%', left: '10%', delay: 0, duration: 10 },
        { size: 250, top: '20%', left: '60%', delay: 1, duration: 12 },
        { size: 100, top: '60%', left: '5%', delay: 2, duration: 8 },
        { size: 200, top: '50%', left: '80%', delay: 0.5, duration: 15 },
        { size: 120, top: '80%', left: '30%', delay: 3, duration: 9 },
        { size: 180, top: '10%', left: '90%', delay: 1.5, duration: 11 },
        { size: 90, top: '70%', left: '60%', delay: 2.5, duration: 7 },
    ];

    return (
        <section className="relative min-h-screen bg-[#050505] text-white flex items-center overflow-hidden">
            {/* Visual Bubbles Layer */}
            {bubbles.map((b, i) => (
                <Bubble key={i} {...b} />
            ))}

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center z-10">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <div className="badge badge-outline mt-10 text-teal-400 font-mono text-xs p-3">
                        BIG IDEAS, DIGITAL EXPERIENCES
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                        Transforming Vision Into <span className="text-teal-400">Custom Software Solutions</span> That Drive Growth.
                    </h1>
                    <p className="text-gray-400 text-lg max-w-md">
                        We create robust web and mobile applications for ambitious businesses, powered by modern technology and dedicated support.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link to="/contact">
                        <button className="btn bg-teal-400 hover:bg-teal-500 text-black border-none px-8">
                            Request a Consultation
                        </button>
                        </Link>
                       <Link to="/portfolio">
                        <button className="btn btn-outline text-white hover:bg-white hover:text-black border-gray-600 px-8">
                            Our Case Studies
                        </button></Link>
                    </div>

                    <div className="flex items-center gap-4 pt-8 mb-10">
                        <div className="avatar-group -space-x-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="avatar border-2 border-[#050505]">
                                    <div className="w-10">
                                        <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-gray-300">
                            90+ businesses trust Itqan Alpha to grow their brand online.
                        </p>
                    </div>
                </motion.div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center"
                >
                    <img src={hero} alt="Hero Visual" className="w-full max-w-2xl object-contain drop-shadow-[0_0_15px_rgba(20,184,166,0.3)]" />
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;