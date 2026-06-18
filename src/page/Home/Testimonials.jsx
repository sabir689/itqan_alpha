import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Max Monroy",
      role: "CEO, FitZone",
      text: "Itqan Alpha completely transformed our website. The performance and user experience are outstanding!",
      // Unsplash profile image
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Pippy Tenery",
      role: "Marketing Head, Cloudly",
      text: "Professional, fast, and reliable. They delivered exactly what we needed and more.",
      // Unsplash profile image
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Amon Stuart",
      role: "Founder, Apex Ventures",
      text: "Great communication and incredible attention to detail. Highly recommend Itqan Alpha!",
      // Unsplash profile image
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
    }
  ];

  const faqs = [
    { q: "How long does a project take?", a: "Most projects are completed within 4-6 weeks, depending on the complexity of your requirements and features." },
    { q: "How much does a website cost?", a: "We offer tailored pricing based on your specific needs. Let's hop on a call to discuss your budget." },
    { q: "Do you redesign existing websites?", a: "Absolutely! We specialize in transforming outdated websites into modern, high-converting digital experiences." },
    { q: "Do you provide maintenance and support?", a: "Yes, we provide ongoing maintenance packages so you can focus on growing your business." }
  ];
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="bg-black text-white p-8 md:p-16 font-sans">

      {/* Testimonials Section */}
      <div className="bg-black text-white p-8 md:p-16 font-sans">
        <div className="max-w-6xl mx-auto mb-20">
          <h2 className="text-center text-xl font-semibold mb-12 tracking-widest uppercase text-teal-400">Testimonials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <div key={index} className="bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-teal-500 transition-colors">
                <div className="text-teal-400 mb-4 text-xl">★★★★★</div>
                <p className="text-gray-300 mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-gray-700"
                  />
                  <div>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="bg-black py-24 px-6 relative overflow-hidden">
        {/* Decorative Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-start">

          {/* Left Column - Sticky Heading */}
          <div className="md:col-span-4 sticky top-24">
            <h2 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
              Frequently Asked <span className="text-teal-500">Questions</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Got questions about our process, pricing, or services? We've compiled the answers you need to get started.
            </p>
            <Link to="/contact">
              <button className="group relative bg-white text-black font-bold py-4 px-8 rounded-2xl transition-all hover:scale-105 active:scale-95">
                Still have questions?
                <span className="ml-2">→</span>
              </button>
            </Link>
          </div>

          {/* Right Column - Accordion */}
          <div className="md:col-span-8 space-y-4">
            {faqs.map((item, i) => (
              <motion.div
                key={i}
                initial={false}
                className={`bg-[#0a0a0a] border ${activeIndex === i ? 'border-teal-500/50' : 'border-white/5'} rounded-3xl overflow-hidden transition-colors`}
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                  className="w-full flex justify-between items-center p-8 text-left focus:outline-none"
                >
                  <span className={`font-semibold text-lg transition-colors ${activeIndex === i ? 'text-teal-400' : 'text-white'}`}>
                    {item.q}
                  </span>
                  <motion.div
                    animate={{ rotate: activeIndex === i ? 45 : 0 }}
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0"
                  >
                    <span className="text-xl">+</span>
                  </motion.div>
                </button>

                <AnimatePresence>
                  {activeIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-8 text-gray-400 leading-relaxed"
                    >
                      {item.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <div className="max-w-6xl mx-auto bg-gradient-to-r from-teal-900/30 to-gray-900 border border-teal-800/50 p-8 md:p-12 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-500 hover:border-teal-700 hover:shadow-2xl hover:shadow-teal-900/20">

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
  );
};

export default Testimonials;