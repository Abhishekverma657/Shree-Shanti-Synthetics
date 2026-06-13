import React from 'react';
import { motion } from 'framer-motion';
import slider1 from '../assets/slider1.png';

const About = () => {
  return (
    <div className="pt-24 min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Header */}
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">About Our Legacy</h1>
          <p className="text-xl text-gray-400">
            Pioneering excellence in the textile industry through state-of-the-art manufacturing and uncompromising quality standards.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-white mb-6">Our Journey</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Founded with a vision to redefine fabric manufacturing, Shree Shanti Synthetics has grown from a local enterprise to a globally recognized name. Our factory in Bhilwara stands as a testament to our dedication to the craft.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              We leverage advanced weaving technology and source the finest raw materials to produce our signature Cotton, Fancy, and TR fabrics. Every thread we weave carries our promise of durability and elegance.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img src={slider1} alt="Factory" className="rounded-2xl shadow-2xl border border-gray-800" />
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <motion.div 
            className="bg-gray-900 p-10 rounded-2xl border border-gray-800"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-blue-400 mb-4">Our Mission</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              To consistently deliver superior quality textiles that inspire designers and comfort consumers, while maintaining sustainable and ethical manufacturing practices.
            </p>
          </motion.div>
          
          <motion.div 
            className="bg-gray-900 p-10 rounded-2xl border border-gray-800"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-indigo-400 mb-4">Our Vision</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              To be the global benchmark in the textile industry, known for our technological innovation, impeccable craftsmanship, and unwavering commitment to client satisfaction.
            </p>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default About;
