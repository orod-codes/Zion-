import React, { useRef } from 'react';
import { useNavigate } from 'react-router';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import PageMeta from '../../components/common/PageMeta';

// Animated Background Component
const AnimatedBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Gradient Orbs */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-400/30 to-green-600/30 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-teal-400/30 to-emerald-600/30 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.6, 0.3, 0.6],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-green-400/20 to-teal-600/20 rounded-full blur-2xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
      />

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-emerald-400/40 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
    </div>
  );
};

// AI Assistant Graphic Component
const AIAssistantGraphic: React.FC = () => {
  return (
    <motion.div
      className="relative w-80 h-80 mx-auto"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      {/* Main AI Head */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full shadow-2xl"
        animate={{
          boxShadow: [
            "0 0 20px rgba(34, 197, 94, 0.3)",
            "0 0 40px rgba(34, 197, 94, 0.6)",
            "0 0 20px rgba(34, 197, 94, 0.3)"
          ]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* AI Eyes */}
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex space-x-8">
          <motion.div
            className="w-6 h-6 bg-white rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
          />
          <motion.div
            className="w-6 h-6 bg-white rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
          />
        </div>

        {/* AI Mouth */}
        <motion.div
          className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 w-16 h-2 bg-white rounded-full"
          animate={{ scaleX: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Glowing Ring */}
        <motion.div
          className="absolute inset-0 border-4 border-emerald-400/50 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        className="absolute -top-4 -right-4 w-8 h-8 bg-emerald-400 rounded-full"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 180, 360]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-4 -left-4 w-6 h-6 bg-teal-400 rounded-full"
        animate={{
          y: [0, 10, 0],
          rotate: [360, 180, 0]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </motion.div>
  );
};

// Hero Section Component
const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -50]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900">
      <AnimatedBackground />
      
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{ y }}
      >
        {/* AI Introduction Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
          >
            <motion.span
              className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Zion AI
            </motion.span>
          </motion.h1>
          
          <motion.h2
            className="text-2xl md:text-4xl lg:text-5xl font-semibold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Powered Call Center
          </motion.h2>
          
          <motion.p
            className="text-xl md:text-2xl text-green-100 mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Welcome to the future of government services. Experience intelligent, 
            AI-driven assistance that transforms how citizens interact with public services.
          </motion.p>
        </motion.div>

        {/* AI Assistant Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mb-12"
        >
          <AIAssistantGraphic />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <motion.button
            onClick={() => navigate('/signup')}
            className="group relative px-10 py-5 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Explore Services</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-green-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            />
          </motion.button>
          
          <motion.button
            onClick={() => navigate('/signin')}
            className="group px-10 py-5 border-2 border-emerald-400 text-emerald-400 font-semibold text-lg rounded-2xl hover:bg-emerald-400 hover:text-gray-900 transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          {[
            { number: '99.9%', label: 'Uptime' },
            { number: '24/7', label: 'AI Support' },
            { number: '50+', label: 'Services' },
            { number: '1M+', label: 'Users' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2">{stat.number}</div>
              <div className="text-sm md:text-base text-green-200">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-emerald-400 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-emerald-400 rounded-full mt-2"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

// Service Card Component
const ServiceCard: React.FC<{
  icon: string;
  title: string;
  description: string;
  index: number;
  onNavigate?: () => void;
}> = ({ icon, title, description, index, onNavigate }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="group relative p-8 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 hover:border-emerald-400/50 transition-all duration-500 cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -10 }}
      onClick={onNavigate}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-green-600/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <motion.div
          className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300"
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          {icon}
        </motion.div>
        <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
        <p className="text-green-100 leading-relaxed">{description}</p>
      </div>

      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100"
        style={{
          background: "linear-gradient(45deg, rgba(34, 197, 94, 0.1), rgba(16, 185, 129, 0.1))",
          filter: "blur(20px)"
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

// Services Section
const ServicesSection: React.FC = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: '🌾',
      title: 'Farming Management System',
      description: 'Comprehensive agricultural management with AI-powered insights, crop monitoring, and yield optimization.',
      onNavigate: () => navigate('/signin')
    },
    {
      icon: '🏛️',
      title: 'Municipality Services',
      description: 'Streamlined municipal services including permits, licenses, and citizen support with AI assistance.',
      onNavigate: () => navigate('/signin')
    },
    {
      icon: '👥',
      title: 'Civil Service',
      description: 'Efficient civil service management with automated workflows and intelligent case handling.',
      onNavigate: () => navigate('/signin')
    },
    {
      icon: '🏥',
      title: 'Healthcare',
      description: 'AI-powered healthcare services including appointment scheduling, health records, and telemedicine.',
      onNavigate: () => navigate('/signin')
    },
    {
      icon: '🎓',
      title: 'Education',
      description: 'Educational services management with student records, enrollment, and academic support systems.',
      onNavigate: () => navigate('/signin')
    },
    {
      icon: '🏦',
      title: 'Finance & Banking',
      description: 'Financial services integration with secure transactions, loan processing, and economic support.',
      onNavigate: () => navigate('/signin')
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-gray-900 to-green-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Government <span className="text-emerald-400">Services</span>
          </h2>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Experience the future of public service delivery with AI-powered solutions 
            that make government services more accessible, efficient, and citizen-friendly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              index={index}
              onNavigate={service.onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// How It Works Section
const HowItWorksSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: '01',
      title: 'AI Analysis',
      description: 'Our AI analyzes your request and determines the best service pathway.',
      icon: '🧠'
    },
    {
      number: '02',
      title: 'Smart Routing',
      description: 'Intelligent routing connects you with the right department and specialist.',
      icon: '🔄'
    },
    {
      number: '03',
      title: 'Automated Processing',
      description: 'AI handles routine tasks while ensuring accuracy and compliance.',
      icon: '⚡'
    },
    {
      number: '04',
      title: 'Real-time Updates',
      description: 'Get instant updates on your request status and next steps.',
      icon: '📱'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-emerald-900 via-green-900 to-teal-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-emerald-600/20 to-green-600/20" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-400/30 to-green-600/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-teal-400/30 to-green-600/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            How It <span className="text-emerald-400">Works</span>
          </h2>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Our AI-powered workflow ensures seamless, efficient, and intelligent 
            processing of your government service requests.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <motion.div
                  className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-emerald-400 to-transparent"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                />
              )}

              <motion.div
                className="relative p-8 bg-white/10 backdrop-blur-sm rounded-3xl border border-white/20 hover:border-emerald-400/50 transition-all duration-500"
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <motion.div
                  className="text-6xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {step.icon}
                </motion.div>
                
                <div className="text-4xl font-bold text-emerald-400 mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-green-100 leading-relaxed">{step.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Demo Access Section
const DemoAccessSection: React.FC = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const demoRoles = [
    { role: 'Admin', color: 'from-red-500 to-pink-600', icon: '👑' },
    { role: 'Supervisor', color: 'from-blue-500 to-cyan-600', icon: '👨‍💼' },
    { role: 'Investor', color: 'from-purple-500 to-indigo-600', icon: '💰' },
    { role: 'Buyer', color: 'from-orange-500 to-red-600', icon: '🛒' },
    { role: 'Farmer', color: 'from-green-500 to-emerald-600', icon: '🌾' },
    { role: 'Cooperative', color: 'from-teal-500 to-green-600', icon: '🤝' },
    { role: 'Government', color: 'from-gray-500 to-slate-600', icon: '🏛️' },
    { role: 'NGO', color: 'from-yellow-500 to-orange-600', icon: '🌍' }
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500/5 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Demo <span className="text-emerald-400">Access</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience Zion AI with role-specific demo accounts. 
            Explore the platform from different perspectives and see how AI transforms each workflow.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {demoRoles.map((demo, index) => (
            <motion.button
              key={index}
              className={`group relative p-6 bg-gradient-to-br ${demo.color} rounded-2xl shadow-2xl hover:shadow-lg transition-all duration-300 text-white font-semibold`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/signin')}
            >
              <motion.div
                className="text-4xl mb-3"
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {demo.icon}
              </motion.div>
              <div className="text-lg">{demo.role}</div>
              
              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(45deg, ${demo.color.split(' ')[1]}, ${demo.color.split(' ')[3]})`,
                  filter: "blur(20px)"
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <motion.div
              className="flex items-center mb-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                Zion AI
              </div>
            </motion.div>
            <p className="text-gray-400 mb-4 max-w-md">
              Transforming government services through artificial intelligence. 
              Making public services more accessible, efficient, and citizen-friendly.
            </p>
            <div className="flex space-x-4">
              {['🌐', '📧', '📱', '🐦'].map((icon, index) => (
                <motion.div
                  key={index}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-xl hover:bg-emerald-600 transition-colors duration-300 cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {icon}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Services', 'How It Works', 'Demo Access', 'Contact'].map((link, index) => (
                <motion.li
                  key={index}
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  {link}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {['Help Center', 'Documentation', 'API Reference', 'Status'].map((link, index) => (
                <motion.li
                  key={index}
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-300 cursor-pointer"
                  whileHover={{ x: 5 }}
                >
                  {link}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Zion AI-Powered Call Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main Landing Page Component
const LandingPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Zion AI-Powered Call Center | Future of Government Services"
        description="Experience the future of government services with Zion AI. Intelligent, efficient, and citizen-friendly AI-powered solutions for all public services."
      />
      
      <div className="min-h-screen bg-gray-900">
        <HeroSection />
        <ServicesSection />
        <HowItWorksSection />
        <DemoAccessSection />
        <Footer />
      </div>
    </>
  );
};

export default LandingPage;