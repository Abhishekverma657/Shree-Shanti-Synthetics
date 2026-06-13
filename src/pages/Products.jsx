import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Package, Truck, HeartHandshake } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import cotton from '../assets/cotton.png';
import fancy from '../assets/fancy.png';
import tr from '../assets/tr.png';
import school from '../assets/school.png';
import hospital from '../assets/hospital.png';
import corporate from '../assets/corporate.png';
import hotel from '../assets/hotel.png';
import industry from '../assets/industry.png';
import security from '../assets/security.png';

const coreProducts = [
  {
    id: 'c1',
    name: 'Premium Cotton Fabric',
    badge: 'Best Seller',
    badgeColor: '#16a34a',
    description: 'Our flagship cotton fabric is renowned for its breathability, durability, and supreme comfort. Sourced from the finest long-staple cotton farms and processed in our state-of-the-art facility, it is the ideal choice for everyday apparel, luxury shirting, and versatile textile applications across all markets.',
    features: ['100% Pure Long-Staple Cotton', 'High Thread Count (200–600)', 'Pre-shrunk & Colorfast', 'Ultra-soft & Skin-friendly', 'Easy to wash & iron', 'Available in 50+ colors'],
    image: cotton,
  },
  {
    id: 'c2',
    name: 'Designer Fancy Fabric',
    badge: 'Premium',
    badgeColor: '#b45309',
    description: 'Crafted for high-end fashion and couture design, our fancy fabric collection features intricate jacquard weaves, lustrous textures, and contemporary patterns that make any garment stand out. Beloved by fashion designers for its rich drape and vibrant color retention.',
    features: ['Intricate Jacquard Weaves', 'Metallic & Zari Thread Accents', 'Drape-friendly Texture', 'Wrinkle Resistant', 'Colorfast & Fade-resistant', 'Ideal for ethnic & western wear'],
    image: fancy,
  },
  {
    id: 'c3',
    name: 'TR (Tetron Rayon) Fabric',
    badge: 'Versatile',
    badgeColor: '#4f46e5',
    description: 'A masterful blend of Polyester (Tetron) and Viscose (Rayon). This fabric offers the perfect balance of resilience, shape retention, and a smooth, elegant drape. Widely used in the suiting industry for its cost-effectiveness and premium look-and-feel.',
    features: ['Excellent Shape & Crease Retention', 'Pill-Resistant Surface', 'Smooth, Wool-like Feel', 'Highly Durable for Suiting', 'Budget-friendly luxury', 'Ideal for trousers & blazers'],
    image: tr,
  }
];

const uniformProducts = [
  {
    id: 'u1',
    name: 'School Uniform Fabrics',
    badge: 'Institutional',
    description: 'Durable, comfortable, and easy-to-maintain fabrics designed specifically for school uniforms. Built to withstand the rigors of daily student life while remaining comfortable through every activity. Our school fabrics feature anti-pilling surfaces and are available in all standard school colors.',
    features: ['Heavy-duty Stain Resistance', 'Breathable & Skin-Friendly', 'Anti-Pilling Guarantee', 'Extreme Tear Resistance', 'Machine Washable', 'Bulk supply for institutions'],
    image: school,
    usedBy: 'Used by 200+ schools across Rajasthan',
  },
  {
    id: 'u2',
    name: 'Hospital & Medical Scrubs',
    badge: 'Healthcare',
    description: 'Hygienic, fluid-resistant, and highly comfortable fabrics for healthcare professionals. Engineered to meet stringent medical hygiene standards. Our medical scrubs fabric withstands high-temperature sterilization while maintaining its color and shape after hundreds of washes.',
    features: ['Antimicrobial Finish', 'Fluid & Bloodstain Repellent', 'Lightweight & 4-Way Stretchable', 'High-Temperature Wash Safe', 'Odor Neutralizing', 'Compliant with medical standards'],
    image: hospital,
    usedBy: 'Trusted by 50+ hospitals & clinics',
  },
  {
    id: 'u3',
    name: 'Corporate Wear & Suiting',
    badge: 'Corporate',
    description: 'Sharp, elegant, and professional. Our corporate suiting fabrics offer a premium look with wrinkle-resistant properties, ensuring an immaculate, boardroom-ready appearance from morning to evening. Perfect for blazers, trousers, shirts, and complete office suiting.',
    features: ['Advanced Wrinkle Resistance', 'Premium Matte/Shine Finish', 'All-Weather Comfort', 'Excellent Shape Retention', 'Non-iron variants available', 'Custom corporate colors'],
    image: corporate,
    usedBy: 'Preferred by leading corporates & banks',
  },
  {
    id: 'u4',
    name: 'Hotel & Hospitality Uniforms',
    badge: 'Hospitality',
    description: 'From pristine front-desk blazers and elegant reception wear to durable chef coats and waitstaff aprons, our hospitality fabrics blend luxury aesthetics with extreme functional durability. Maintain a 5-star appearance while surviving the most demanding restaurant and hotel environments.',
    features: ['Advanced Odor Resistance', 'Easy-Iron / Non-Iron Finish', 'Spill & Grease Repellent', 'Elegant Professional Drape', 'Color-coded by department', 'Restaurant & kitchen safe'],
    image: hotel,
    usedBy: 'Supplied to 5-star hotels & restaurant chains',
  },
  {
    id: 'u5',
    name: 'Industrial & Safety Workwear',
    badge: 'Industrial',
    description: 'Heavy-duty fabrics engineered for the toughest work environments. Offering maximum protection, extreme durability, and high-visibility options for factory workers, construction teams, and industrial professionals. Available with optional flame-retardant and chemical-resistant finishes.',
    features: ['Optional Flame Retardant (FR)', 'High Visibility Orange & Yellow', 'Superior Tear & Abrasion Strength', 'Acid & Chemical Splash Resistance', 'Reinforced stress-point weave', 'Meets safety standards'],
    image: industry,
    usedBy: 'Used in factories, mines & construction sites',
  },
  {
    id: 'u6',
    name: 'Security & Police Uniforms',
    badge: 'Tactical',
    description: 'Tactical, crisp, and authoritative. Our security and police uniform fabrics are designed to project a professional image while providing the durability and comfort needed for long active shifts and outdoor patrols. The special weave retains a sharp, pressed look throughout the day.',
    features: ['Advanced Fade Resistance', 'Reinforced Heavy-duty Weave', 'Moisture Wicking Technology', 'Crisp Professional Hold All Day', 'Abrasion resistant at contact points', 'Approved for security forces'],
    image: security,
    usedBy: 'Supplied to private security agencies & forces',
  }
];

const ProductCard = ({ product, index }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7 }}
      className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-0 rounded-2xl overflow-hidden mb-10`}
      style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#0d1117' }}
    >
      {/* Image */}
      <div className="w-full lg:w-[45%] relative overflow-hidden" style={{ minHeight: '380px' }}>
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0" style={{
          background: index % 2 !== 0
            ? 'linear-gradient(to right, transparent 30%, rgba(13,17,23,0.6) 100%)'
            : 'linear-gradient(to left, transparent 30%, rgba(13,17,23,0.6) 100%)'
        }} />
        {/* Badge */}
        <div className="absolute top-5 left-5">
          <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: product.badgeColor || '#2563eb' }}>
            {product.badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="w-full lg:w-[55%] p-8 md:p-10 flex flex-col justify-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
          {product.name}
        </h2>
        <p className="text-gray-400 leading-relaxed mb-6" style={{ fontSize: '15px' }}>
          {product.description}
        </p>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {product.features.map((feat, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <CheckCircle2 size={16} className="text-blue-500 flex-shrink-0" />
              <span className="text-gray-300 text-sm">{feat}</span>
            </div>
          ))}
        </div>

        {/* Used by tag */}
        {product.usedBy && (
          <div className="mb-6 flex items-center gap-2 text-xs text-gray-500">
            <HeartHandshake size={14} className="text-blue-400" />
            <span>{product.usedBy}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          <button 
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
            style={{ background: '#2563eb', boxShadow: '0 0 20px rgba(37,99,235,0.3)' }}>
            <Package size={16} /> Request a Sample
          </button>
          <button 
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:bg-white/10 text-gray-300"
            style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)' }}>
            <Truck size={16} /> Bulk Order <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const SectionHeader = ({ eyebrow, title, subtitle }) => (
  <motion.div
    className="mb-14"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    <p className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-3">{eyebrow}</p>
    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
      {title}
    </h2>
    {subtitle && <p className="text-gray-400 text-lg max-w-2xl">{subtitle}</p>}
    <div className="h-1 w-16 rounded-full mt-6" style={{ background: 'linear-gradient(to right, #2563eb, #7c3aed)' }} />
  </motion.div>
);

const Products = () => {
  return (
    <div className="pt-24 min-h-screen" style={{ background: '#030712', fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        {/* Page Title */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-3">Our Catalog</p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
            Products & <span className="text-gradient">Solutions</span>
          </h1>
          <p className="text-gray-400 text-xl">
            Explore our complete range of premium base fabrics and specialized uniform solutions for every industry.
          </p>
        </motion.div>

        {/* Core Fabrics */}
        <SectionHeader
          eyebrow="Core Fabrics"
          title="The Building Blocks of Premium Apparel"
          subtitle="Three signature fabric ranges that define our legacy of quality and craftsmanship."
        />
        {coreProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}

        {/* Divider */}
        <div className="my-20" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} />

        {/* Uniform Fabrics */}
        <SectionHeader
          eyebrow="Specialized Uniform Fabrics"
          title="Purpose-Built for Every Sector"
          subtitle="Industry-specific uniform fabrics engineered for performance, durability, and professional appearance."
        />
        {uniformProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}

      </div>
    </div>
  );
};

export default Products;
