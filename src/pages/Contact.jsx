import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-24 min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Contact Us</h1>
          <p className="text-xl text-gray-400">
            We are here to help you with your fabric needs. Get in touch with us for inquiries, bulk orders, or custom requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Get In Touch</h2>
              <p className="text-gray-400 text-lg mb-8">
                Our dedicated support team is available to answer all your questions and help you find the perfect textile solutions for your business.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-blue-900/30 flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                  <Phone className="text-blue-400" size={28} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-2">Phone</h4>
                  <p className="text-gray-400 text-lg">+91 9672658889</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-blue-900/30 flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                  <Mail className="text-blue-400" size={28} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-2">Email</h4>
                  <a href="mailto:Shanti.synthetics99@gmail.com" className="text-blue-400 hover:text-blue-300 text-lg transition-colors">
                    Shanti.synthetics99@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-blue-900/30 flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                  <MapPin className="text-blue-400" size={28} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-2">Office Address</h4>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    Shop No. 206, 2nd Floor, Ashok Tower,<br/>
                    Opp. Punjab National Bank,<br/>
                    Gandhi Nagar, Bhilwara
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-blue-900/30 flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                  <MapPin className="text-blue-400" size={28} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-2">Factory Address</h4>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    Riico Industrial Area, Kota Road,<br/>
                    New Iras, Bhilwara
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gray-900 rounded-3xl p-8 md:p-12 border border-gray-800 shadow-2xl"
          >
            <h3 className="text-3xl font-bold text-white mb-8">Send us a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                  <input type="text" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input type="email" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Subject</label>
                <input type="text" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="Bulk Order Inquiry" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea rows="5" className="w-full bg-gray-950 border border-gray-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" placeholder="Tell us about your requirements..."></textarea>
              </div>

              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg py-5 rounded-xl transition-colors shadow-lg">
                Send Message
              </button>
            </form>
          </motion.div>

        </div>

        {/* Map Section (Placeholder) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full h-[500px] bg-gray-900 rounded-3xl border border-gray-800 overflow-hidden relative"
        >
          {/* This is a placeholder for a Google Map iframe. 
              You can replace the src with an actual embed URL from Google Maps. */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115201.21634591745!2d74.56839385966347!3d25.33388725832742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3968c2368ee3a4a1%3A0x2d4fa5fbce8cb7d4!2sBhilwara%2C%20Rajasthan%2C%20India!5e0!3m2!1sen!2sus!4v1718285514081!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(80%)' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location Map"
          ></iframe>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;
