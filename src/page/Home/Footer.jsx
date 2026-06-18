import {
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#030712] text-white border-t border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo & About */}
          <div>
            <h2 className="text-2xl font-bold">
              <span className="text-cyan-400">A</span>SCETIC DEV
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Building modern digital experiences that help businesses grow.
            </p>

            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan-400 hover:text-cyan-400 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan-400 hover:text-cyan-400 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan-400 hover:text-cyan-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-cyan-400 hover:text-cyan-400 transition"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>

            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-cyan-400">Web Design</a></li>
              <li><a href="#" className="hover:text-cyan-400">Web Development</a></li>
              <li><a href="#" className="hover:text-cyan-400">Web Applications</a></li>
              <li><a href="#" className="hover:text-cyan-400">SEO Optimization</a></li>
              <li><a href="#" className="hover:text-cyan-400">Maintenance</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>

            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-cyan-400">About Us</a></li>
              <li><a href="#" className="hover:text-cyan-400">Portfolio</a></li>
              <li><a href="#" className="hover:text-cyan-400">Process</a></li>
              <li><a href="#" className="hover:text-cyan-400">Testimonials</a></li>
              <li><a href="#" className="hover:text-cyan-400">Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>

            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-cyan-400">Blog</a></li>
              <li><a href="#" className="hover:text-cyan-400">FAQ</a></li>
              <li><a href="#" className="hover:text-cyan-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-cyan-400">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Let's Talk</h3>

            <p className="text-gray-400 mb-4">
              Have a project in mind? Let's build something amazing together.
            </p>

            <div className="space-y-3">
              <a
                href="mailto:hello@asceticdev.com"
                className="block text-cyan-400 hover:text-cyan-300"
              >
                hello@asceticdev.com
              </a>

              <a
                href="tel:+8801700000000"
                className="block text-cyan-400 hover:text-cyan-300"
              >
                +880 1700 000000
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-gray-500 text-sm">
          © 2026 Itqan Alpha. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;