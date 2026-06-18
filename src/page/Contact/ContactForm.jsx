/* eslint-disable no-unused-vars */
import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

// --- Background Bubble Component ---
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

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    try {
      await emailjs.send(
        'service_6hnrk33', // Replace with your Service ID
        'template_ied77q4', // Replace with your Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          service: formData.service,
          message: formData.message,
        },
        'DN1Om8KDCu95QdbCK' // Replace with your Public Key
      );
      setStatus('Message sent successfully!');
      setFormData({ name: '', email: '', service: '', message: '' });
    } catch (error) {
      setStatus('Failed to send. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#050505] text-white py-24 px-6 relative overflow-hidden">
      {/* Background Bubbles */}
      {bubbles.map((b, i) => <Bubble key={i} {...b} />)}

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Build Together</h2>
          <p className="text-gray-400">Tell us about your project—we respond within 24 hours.</p>
        </div>

        {/* Pulsing Neon Glow Form */}
        <motion.form 
          onSubmit={handleSubmit}
          animate={{
            boxShadow: [
              "0 0 15px rgba(20, 184, 166, 0.2)",
              "0 0 30px rgba(20, 184, 166, 0.4)",
              "0 0 15px rgba(20, 184, 166, 0.2)"
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="bg-[#111]/80 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <input 
              type="text" placeholder="Name" required value={formData.name}
              className="bg-[#0a0a0a] border border-white/10 p-4 rounded-xl focus:border-teal-500 outline-none transition-all"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <input 
              type="email" placeholder="Email" required value={formData.email}
              className="bg-[#0a0a0a] border border-white/10 p-4 rounded-xl focus:border-teal-500 outline-none transition-all"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          
          <select 
            className="w-full bg-[#0a0a0a] border border-white/10 p-4 rounded-xl mb-6 focus:border-teal-500 outline-none transition-all text-gray-400"
            value={formData.service}
            onChange={(e) => setFormData({...formData, service: e.target.value})}
          >
            <option value="">Select a Service</option>
            <option>AI & Automation</option>
            <option>Web & App Development</option>
            <option>E-Commerce</option>
            <option>Strategy & Analytics</option>
          </select>

          <textarea 
            placeholder="Tell us about your goals..." rows="4" required value={formData.message}
            className="w-full bg-[#0a0a0a] border border-white/10 p-4 rounded-xl mb-8 focus:border-teal-500 outline-none transition-all"
            onChange={(e) => setFormData({...formData, message: e.target.value})}
          />

          <button 
            type="submit" disabled={isSubmitting}
            className="w-full bg-teal-500 hover:bg-teal-400 text-black font-bold py-4 rounded-xl transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
          
          {status && <p className="text-center mt-4 text-sm text-teal-400">{status}</p>}
        </motion.form>
      </div>
    </section>
  );
};

export default ContactForm;