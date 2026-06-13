import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight, Star, Shield, Zap, Globe } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Link, useNavigate } from 'react-router-dom';

import hero1 from '../assets/hero1.png';
import hero2 from '../assets/hero2.png';
import hero3 from '../assets/hero3.png';
import cotton from '../assets/cotton.png';
import fancy from '../assets/fancy.png';
import tr from '../assets/tr.png';
import school from '../assets/school.png';
import hospital from '../assets/hospital.png';
import corporate from '../assets/corporate.png';
import hotel from '../assets/hotel.png';
import industry from '../assets/industry.png';
import security from '../assets/security.png';

const slides = [
// ... (rest remains the same)
  {
    image: hero1,
    eyebrow: 'State-of-the-art manufacturing',
    title: 'Woven With',
    titleAccent: 'Precision & Purpose',
    subtitle: 'India\'s leading manufacturer of premium Cotton, Fancy, and TR fabrics. Trusted by 500+ businesses across every sector.',
  },
// ... (rest remains the same)
  {
    image: hero2,
    eyebrow: 'Luxury fabric collections',
    title: 'Fabrics That',
    titleAccent: 'Define Excellence',
    subtitle: 'From raw yarn to finished rolls, every thread carries our legacy of craftsmanship, innovation and uncompromising quality.',
  },
// ... (rest remains the same)
  {
    image: hero3,
    eyebrow: 'Complete uniform solutions',
    title: 'Outfitting',
    titleAccent: 'Every Industry',
    subtitle: 'Schools, hospitals, hotels, industries, security forces – we supply custom uniform fabrics tailored to every sector.',
  },
];

const stats = [
  { value: 500, suffix: '+', label: 'Happy Clients' },
  { value: 20, suffix: '+', label: 'Years Experience' },
  { value: 50, suffix: '+', label: 'Fabric Varieties' },
  { value: 6, suffix: '', label: 'Industry Sectors' },
];

const Counter = ({ to, suffix, label }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const startTime = performance.now();

          const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // easeOutExpo
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            
            setCount(Math.floor(easeProgress * to));

            if (progress < 1) {
              requestAnimationFrame(update);
            }
          };
          requestAnimationFrame(update);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => observer.disconnect();
  }, [to]);

  return (
    <div ref={nodeRef} className="text-center px-4">
      <p className="text-3xl md:text-5xl font-black text-white drop-shadow-lg mb-1">
        {count}<span className="text-blue-500">{suffix}</span>
      </p>
      <p className="text-gray-400 text-[10px] md:text-xs tracking-widest uppercase font-bold">{label}</p>
    </div>
  );
};

const coreProducts = [
  { name: 'Cotton Fabric', desc: 'Ultra-soft, breathable & pure', img: cotton },
  { name: 'Fancy Fabric', desc: 'Intricate weaves, rich colors', img: fancy },
  { name: 'TR Fabric', desc: 'Durable, smooth suiting blends', img: tr },
];

const industries = [
  { name: 'School Uniforms', img: school, tag: 'Durable & Comfortable' },
  { name: 'Hospital & Medical', img: hospital, tag: 'Hygienic & Safe' },
  { name: 'Corporate Wear', img: corporate, tag: 'Sharp & Professional' },
  { name: 'Hotel & Hospitality', img: hotel, tag: 'Elegant & Functional' },
  { name: 'Industrial & Safety', img: industry, tag: 'Tough & Protective' },
  { name: 'Security & Police', img: security, tag: 'Tactical & Crisp' },
];

const whyUs = [
  { icon: Star, title: 'Unmatched Quality', desc: 'Every bolt of fabric undergoes rigorous quality checks before leaving our facility.' },
  { icon: Globe, title: 'Pan-India Delivery', desc: 'We supply across India with reliable logistics and timely fulfillment for bulk orders.' },
  { icon: Zap, title: 'Fast Turnaround', desc: 'Streamlined production ensures your orders are delivered on time, every time.' },
  { icon: Shield, title: 'Bulk Order Ready', desc: 'Equipped to handle large volume orders for institutions, factories, and corporates.' },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen" style={{ background: '#030712', fontFamily: "'Inter', sans-serif" }}>

      {/* ── HERO SLIDER ──────────────────────────────────────────────── */}
      <section className="relative w-full h-[85vh] min-h-[600px] mt-0">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          effect="fade"
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          className="w-full h-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full">
                {/* Image with gradient overlay */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Multi-layer gradient for deep, rich look */}
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(to right, rgba(3,7,18,0.92) 0%, rgba(3,7,18,0.7) 50%, rgba(3,7,18,0.2) 100%)'
                }} />
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(to top, rgba(3,7,18,1) 0%, transparent 60%)'
                }} />

                {/* Content — left-aligned */}
                <div className="relative h-full flex items-center w-full">
                  <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 pb-10 pt-28 md:pt-16">
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -40 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      className="max-w-3xl text-left"
                    >
                      {/* Eyebrow label */}
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 md:mb-6"
                        style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)' }}>
                        <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                        <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">{slide.eyebrow}</span>
                      </div>

                      <h1 style={{ fontFamily: "'Playfair Display', serif" }}
                        className="text-4xl md:text-7xl font-bold text-white leading-tight mb-4 md:mb-5">
                        {slide.title}<br />
                        <span className="text-gradient">{slide.titleAccent}</span>
                      </h1>

                      <p className="text-gray-300 text-base md:text-xl leading-relaxed mb-8 max-w-xl">
                        {slide.subtitle}
                      </p>

                      <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                        <Link to="/products"
                          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                          style={{ background: '#2563eb', boxShadow: '0 0 30px rgba(37,99,235,0.4)' }}
                        >
                          View Products <ChevronRight size={18} />
                        </Link>
                        <Link to="/contact"
                          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:bg-white/10"
                          style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)' }}
                        >
                          Contact Us <ArrowRight size={18} />
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* ── STATS SECTION ─────────────────────────────────────────────── */}
      <section className="relative z-20 py-10 md:py-14" style={{ background: '#030712', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-white/10">
            {stats.map((stat, i) => (
              <Counter key={i} to={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CORE PRODUCTS ─────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: '#030712' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div className="mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-3">Our Core Fabrics</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-bold text-white max-w-lg">
              The Foundation of <span className="text-gradient">Every Great Garment</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreProducts.map((prod, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                onClick={() => navigate('/products')}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{ border: '1px solid rgba(255,255,255,0.07)', background: '#0d1117' }}
              >
                <div className="relative h-72 overflow-hidden">
                  <img src={prod.img} alt={prod.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 transition-all duration-500"
                    style={{ background: 'linear-gradient(to top, rgba(13,17,23,1) 0%, rgba(13,17,23,0.3) 60%, transparent 100%)' }} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{prod.name}</h3>
                  <p className="text-gray-500 text-sm">{prod.desc}</p>
                  <div className="mt-4 flex items-center gap-2 text-blue-400 text-sm font-semibold group-hover:gap-3 transition-all">
                    <span>Learn More</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/products" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold text-blue-400 transition-all"
              style={{ border: '1px solid rgba(59,130,246,0.3)', background: 'rgba(59,130,246,0.05)' }}>
              View All Products <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ─────────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: '#060b14', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div className="mb-16 text-center max-w-2xl mx-auto" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-3">Uniform Solutions</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-bold text-white mb-5">
              Fabrics for <span className="text-gradient">Every Sector</span>
            </h2>
            <p className="text-gray-400 text-lg">We specialize in purpose-built uniform fabrics for schools, hospitals, corporates, hotels, industries, and security forces.</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate('/products')}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{ border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={ind.img} alt={ind.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(3,7,18,0.95) 0%, rgba(3,7,18,0.4) 50%, transparent 100%)' }} />

                  {/* Tag badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.4)', color: '#93c5fd' }}>
                        {ind.tag}
                    </span>
                  </div>
                </div>
                <div className="p-5" style={{ background: '#0d1117' }}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">{ind.name}</h3>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center group-hover:bg-blue-500/20 transition-all"
                      style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                      <ArrowRight size={16} className="text-gray-500 group-hover:text-blue-400 transition-colors" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ──────────────────────────────────────────────── */}
      <section className="py-28" style={{ background: '#030712', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-3">Why Choose Us</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-bold text-white mb-6">
                Quality That Speaks <span className="text-gradient">For Itself</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                With over 20 years of expertise in the textile industry, Shree Shanti Synthetics has become the go-to supplier for businesses that demand the very best.
              </p>
              <Link to="/about" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-sm transition-colors">
                Read Our Story <ArrowRight size={16} />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {whyUs.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl"
                  style={{ background: '#0d1117', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.25)' }}>
                    <item.icon size={20} className="text-blue-400" />
                  </div>
                  <h4 className="text-white font-bold mb-2">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ─────────────────────────────────────────────────── */}
      <section className="py-24" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)', borderTop: '1px solid rgba(37,99,235,0.2)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Place a <span className="text-gradient">Bulk Order?</span>
            </h2>
            <p className="text-gray-300 text-xl mb-10">
              Contact us today for competitive pricing, fabric samples, and expert consultation for your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-white transition-all"
                style={{ background: '#2563eb', boxShadow: '0 0 40px rgba(37,99,235,0.4)' }}>
                Contact Us Now <ChevronRight size={18} />
              </Link>
              <Link to="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-white transition-all"
                style={{ border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)' }}>
                Browse Products <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
