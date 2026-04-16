import { motion } from 'motion/react';
import { Database, Cloud, Code, Cpu, Globe, Lock } from 'lucide-react';
import Seo from '../components/Seo';

const servicesIllustration = new URL('../assets/services-illustration.svg', import.meta.url).href;

import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Database size={20} strokeWidth={1.5} />,
    title: "Code Auditing",
    description: "Our experts review every submission for security vulnerabilities and performance bottlenecks.",
    color: "bg-white/5 text-brand-yellow"
  },
  {
    icon: <Cloud size={20} strokeWidth={1.5} />,
    title: "Deployment Support",
    description: "Get assistance with setting up and deploying your purchased scripts on your own infrastructure.",
    color: "bg-white/5 text-brand-yellow"
  },
  {
    icon: <Code size={20} strokeWidth={1.5} />,
    title: "Custom Modifications",
    description: "Need a specific feature? Our developers can help customize any source code to fit your needs.",
    color: "bg-white/5 text-brand-yellow"
  },
  {
    icon: <Cpu size={20} strokeWidth={1.5} />,
    title: "License Management",
    description: "Automated license key generation and management for developers selling their software.",
    color: "bg-white/5 text-brand-yellow"
  },
  {
    icon: <Globe size={20} strokeWidth={1.5} />,
    title: "Marketplace Analytics",
    description: "Detailed insights for sellers to track their sales, views, and customer demographics.",
    color: "bg-white/5 text-brand-yellow"
  },
  {
    icon: <Lock size={20} strokeWidth={1.5} />,
    title: "Secure Transactions",
    description: "Escrow-based payment system ensuring both buyer and seller are protected in every deal.",
    color: "bg-white/5 text-brand-yellow"
  }
];

export default function Services() {
  return (
    <>
      <Seo
        title="Marketplace Services"
        description="Explore QueryBe marketplace services including code auditing, deployment support, custom modifications, analytics, and secure software transactions."
        path="/services"
        keywords="code auditing, deployment support, custom software modifications, marketplace analytics, secure transactions"
      />
      <div className="pt-24 pb-20 grid-bg min-h-screen">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass text-brand-yellow text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-8">
              Our Ecosystem
            </span>
            <h1 className="text-3xl md:text-5xl tracking-tighter text-white mb-6 leading-none">
              Marketplace <span className="text-brand-yellow italic font-light">Services</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg font-light text-gray-400 leading-relaxed">
              We provide the infrastructure and support needed to make buying and selling code safe, simple, and efficient.
            </p>
          </motion.div>
        </div>

        {/* Services Illustration */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 -mt-6 md:-mt-8"
        >
          <div className="glass rounded-[40px] border border-white/10 p-4 md:p-6 max-w-5xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-40 bg-brand-yellow/10 blur-[90px] rounded-full -z-10" />
            <div className="overflow-hidden rounded-[28px] border border-white/10">
              <img 
                src={servicesIllustration} 
                alt="QueryBe Services" 
                className="block w-full object-contain object-top -mb-28 md:-mb-48"
              />
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group flex flex-col items-start p-8 glass rounded-3xl transition-all duration-500 border border-white/5 hover:border-white/10"
            >
              <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center mb-8 transition-colors text-brand-yellow">
                {service.icon}
              </div>
              <h3 className="text-2xl font-display text-white mb-4 tracking-tight">{service.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed text-base">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-28 glass rounded-[40px] p-12 md:p-24 text-center border border-white/10 relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-yellow/10 blur-[100px] rounded-full -z-10" />
          
          <h2 className="text-4xl md:text-6xl text-white mb-10 tracking-tighter leading-none">Have code to sell?</h2>
          <p className="text-gray-400 font-light text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Join our community of developers and start earning from your high-quality source code today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/sell" className="btn-primary w-auto self-center sm:self-auto">
              Become a Seller
            </Link>
            <Link to="/contact" className="btn-secondary w-auto self-center sm:self-auto">
              Contact Sales
            </Link>
          </div>
        </motion.div>
        </section>
      </div>
    </>
  );
}
