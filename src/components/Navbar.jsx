import { Link, NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { EllipsisVertical, X } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClasses = ({ isActive }) => 
    `text-sm font-normal transition-all relative py-1 group ${
      isActive ? 'text-white' : 'text-gray-400 hover:text-white'
    }`;

  const hoverIndicator = (
    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-neon scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Logo />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <NavLink to="/" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  Home
                  <div className={`absolute -bottom-1 left-0 w-full h-0.5 bg-brand-neon origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </>
              )}
            </NavLink>
            <NavLink to="/marketplace" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  Marketplace
                  <div className={`absolute -bottom-1 left-0 w-full h-0.5 bg-brand-neon origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </>
              )}
            </NavLink>
            <NavLink to="/services" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  Services
                  <div className={`absolute -bottom-1 left-0 w-full h-0.5 bg-brand-neon origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </>
              )}
            </NavLink>
            <NavLink to="/digital-marketing" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  Digital Marketing
                  <div className={`absolute -bottom-1 left-0 w-full h-0.5 bg-brand-neon origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </>
              )}
            </NavLink>
            <NavLink to="/gov-tenders" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  Gov Tenders
                  <div className={`absolute -bottom-1 left-0 w-full h-0.5 bg-brand-neon origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </>
              )}
            </NavLink>
            <NavLink to="/contact" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  Contact
                  <div className={`absolute -bottom-1 left-0 w-full h-0.5 bg-brand-neon origin-left transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                </>
              )}
            </NavLink>
            <NavLink to="/sell" className={({ isActive }) => 
              `btn-primary px-3.5 py-2 text-[9px] tracking-[0.18em] sm:px-5 sm:py-3 sm:text-xs ${isActive ? 'ring-2 ring-white ring-offset-2 ring-offset-brand-black' : ''}`
            }>
              Start Selling
            </NavLink>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-400 hover:text-white transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <EllipsisVertical size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass border-t border-white/10 px-6 py-8 flex flex-col gap-6"
        >
          <Link to="/" onClick={() => setIsOpen(false)} className="text-[1.35rem] leading-none font-display font-medium text-white hover:text-brand-neon transition-colors">Home</Link>
          <Link to="/marketplace" onClick={() => setIsOpen(false)} className="text-[1.35rem] leading-none font-display font-medium text-white hover:text-brand-neon transition-colors">Marketplace</Link>
          <Link to="/services" onClick={() => setIsOpen(false)} className="text-[1.35rem] leading-none font-display font-medium text-white hover:text-brand-neon transition-colors">Services</Link>
          <Link to="/digital-marketing" onClick={() => setIsOpen(false)} className="text-[1.35rem] leading-none font-display font-medium text-white hover:text-brand-neon transition-colors">Digital Marketing</Link>
          <Link to="/gov-tenders" onClick={() => setIsOpen(false)} className="text-[1.35rem] leading-none font-display font-medium text-white hover:text-brand-neon transition-colors">Gov Tenders</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-[1.35rem] leading-none font-display font-medium text-white hover:text-brand-neon transition-colors">Contact</Link>
          <Link 
            to="/sell" 
            onClick={() => setIsOpen(false)} 
            className="inline-flex w-fit self-start items-center justify-center rounded-xl bg-brand-neon px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-black shadow-[0_16px_32px_-18px_rgba(210,255,77,0.35)] transition-all hover:bg-white"
          >
            Start Selling
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
