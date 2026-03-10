// src/components/Footer.jsx
import { FiArrowUpRight } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-black text-white px-6 md:px-16 lg:px-24 py-12">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10 mb-10">
        {/* Left: Contact */}
        <div>
          <h3 className="text-xl font-bold mb-4">Let's Talk</h3>
          <a
            href="mailto:hamza.saadat2024@gmail.com"
            className="flex items-center gap-2 text-purple-400 hover:text-white transition"
          >
            hamza.saadat2024@gmail.com
            <FiArrowUpRight className="rotate-45" />
          </a>

          {/* Subscribe box */}
          <div className="mt-6">
            <h4 className="text-lg font-semibold mb-2">Get in touch</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-l-md text-black focus:outline-none"
              />
              <button className="bg-purple-600 px-4 py-2 rounded-r-md hover:bg-purple-800 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Right: Navigation */}
        <div className="flex gap-16">
          {/* Column 1 */}
          <ul className="space-y-2">
            <li><a href="/about" className="hover:text-purple-400">About Me</a></li>
            <li><a href="/services" className="hover:text-purple-400">Services</a></li>
            <li><a href="/contact" className="hover:text-purple-400">Contact Me</a></li>
            <li><a href="/projects" className="hover:text-purple-400">Projects</a></li>
            <li><a href="/blog" className="hover:text-purple-400">Blog Post</a></li>
            <li><a href="/bookmark" className="hover:text-purple-400">Bookmark</a></li>
            <li><a href="/404" className="hover:text-purple-400">404</a></li>
          </ul>

          {/* Column 2 */}
          <ul className="space-y-2">
            <li><a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">LinkedIn</a></li>
            <li><a href="https://behance.net/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">Behance</a></li>
            <li><a href="https://dribbble.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">Dribbble</a></li>
            <li><a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">Instagram</a></li>
            <li><a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400">Twitter</a></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-700 mb-6" />

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <span>Hamza Saadat</span>
        <span>© Hamza 2026</span>
      </div>
    </footer>
  );
};

export default Footer;
