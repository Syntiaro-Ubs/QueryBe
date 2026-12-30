import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import Navbar from './components/Navbar';
import Logo from './components/Logo';
import BackgroundEffects from './components/BackgroundEffects';
import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const DigitalMarketing = lazy(() => import('./pages/DigitalMarketing'));
const GovTenders = lazy(() => import('./pages/GovTenders'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const Marketplace = lazy(() => import('./pages/Marketplace'));
const Sell = lazy(() => import('./pages/Sell'));
const Contact = lazy(() => import('./pages/Contact'));
const Checkout = lazy(() => import('./pages/Checkout'));
const SellerGuide = lazy(() => import('./pages/SellerGuide'));

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen selection:bg-brand-neon selection:text-brand-black relative">
          <BackgroundEffects />
          <div className="relative z-10">
            <Navbar />
            <main>
              <Suspense
                fallback={
                  <div className="min-h-[50vh] flex items-center justify-center px-4">
                    <div className="text-[10px] font-mono uppercase tracking-[0.35em] text-brand-neon/80">
                      Loading...
                    </div>
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/marketplace" element={<Marketplace />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/digital-marketing" element={<DigitalMarketing />} />
                  <Route path="/gov-tenders" element={<GovTenders />} />
                  <Route path="/sell" element={<Sell />} />
                  <Route path="/seller-guide" element={<SellerGuide />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/terms" element={<Terms />} />
                </Routes>
              </Suspense>
            </main>

            <footer className="bg-brand-black border-t border-white/5 py-6 relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-neon/20 to-transparent" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)_minmax(0,0.7fr)_minmax(0,0.8fr)] gap-6 mb-6">
                  <div>
                    <Logo />
                    <p className="text-gray-400 text-xs font-light mt-3 max-w-xs leading-relaxed">
                      The curated marketplace for high-quality source code. Built by developers, for developers.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-brand-neon mb-3">Platform</h4>
                    <ul className="space-y-1.5">
                      <li><Link to="/marketplace" className="text-gray-400 text-[11px] hover:text-white transition-colors">Marketplace</Link></li>
                      <li><Link to="/services" className="text-gray-400 text-[11px] hover:text-white transition-colors">Services</Link></li>
                      <li><Link to="/digital-marketing" className="text-gray-400 text-[11px] hover:text-white transition-colors">Digital Marketing</Link></li>
                      <li><Link to="/gov-tenders" className="text-gray-400 text-[11px] hover:text-white transition-colors">Gov Tenders</Link></li>
                      <li><Link to="/contact" className="text-gray-400 text-[11px] hover:text-white transition-colors">Contact</Link></li>
                      <li><Link to="/sell" className="text-gray-400 text-[11px] hover:text-white transition-colors">Start Selling</Link></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-brand-neon mb-3">Legal</h4>
                    <ul className="space-y-1.5">
                      <li><Link to="/privacy" className="text-gray-400 text-[11px] hover:text-white transition-colors">Privacy</Link></li>
                      <li><Link to="/terms" className="text-gray-400 text-[11px] hover:text-white transition-colors">Terms</Link></li>
                      <li><a href="#" className="text-gray-400 text-[11px] hover:text-white transition-colors">GitHub</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-brand-neon mb-3">Contact</h4>
                    <div className="space-y-3">
                      <a
                        href="mailto:info@querybe.com"
                        className="inline-flex items-center gap-2 text-gray-400 text-[11px] hover:text-white transition-colors"
                      >
                        <Mail size={14} />
                        <span>info@querybe.com</span>
                      </a>
                      <div className="flex items-center gap-3 pt-1">
                        <a
                          href="https://www.instagram.com/query_be?igsh=bTB5MHhmZ3B4aGxu"
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Instagram"
                          className="w-8 h-8 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-brand-neon/40 transition-colors flex items-center justify-center"
                        >
                          <Instagram size={14} />
                        </a>
                        <a
                          href="https://www.linkedin.com/company/querybe/"
                          target="_blank"
                          rel="noreferrer"
                          aria-label="LinkedIn"
                          className="w-8 h-8 rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-brand-neon/40 transition-colors flex items-center justify-center"
                        >
                          <Linkedin size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="text-[9px] font-mono text-white uppercase tracking-widest">
                    Copyright 2026 QueryBe Inc.
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] font-mono text-white uppercase tracking-[0.2em]">Operational</span>
                  </div>
                  <span className="text-[9px] font-mono text-white uppercase tracking-[0.4em]">Built for developers</span>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </Router>
    </HelmetProvider>
  );
}
