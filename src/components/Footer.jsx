import React from 'react';
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ background: '#060b14', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-black text-base">SS</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight tracking-wider">SHREE SHANTI</p>
                <p className="text-blue-400 font-semibold text-xs tracking-widest uppercase">Synthetics</p>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Bhilwara's trusted name in premium textile manufacturing since 2005.
            </p>
          </div>

          {/* Links */}
          <div>
            <h5 className="text-white font-semibold text-sm mb-5 tracking-wider uppercase">Navigation</h5>
            <ul className="space-y-3">
              {[['Home', '/'], ['About Us', '/about'], ['Products', '/products'], ['Contact', '/contact']].map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="text-gray-500 hover:text-blue-400 text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h5 className="text-white font-semibold text-sm mb-5 tracking-wider uppercase">Products</h5>
            <ul className="space-y-3">
              {['Cotton Fabric', 'Fancy Fabric', 'TR Fabric', 'School Uniforms', 'Hospital Scrubs', 'Corporate Wear'].map(name => (
                <li key={name}>
                  <Link to="/products" className="text-gray-500 hover:text-blue-400 text-sm transition-colors">{name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white font-semibold text-sm mb-5 tracking-wider uppercase">Contact Us</h5>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">+91 9672658889</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <a href="mailto:Shanti.synthetics99@gmail.com" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
                  Shanti.synthetics99@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Gandhi Nagar, Bhilwara, Rajasthan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-gray-600 text-xs">
            &copy; {new Date().getFullYear()} Shree Shanti Synthetics. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs">
            Made with ♥ in Bhilwara, Rajasthan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
