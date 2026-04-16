import React from 'react';
import { motion } from 'motion/react';
import {
  BookOpen, 
  CheckCircle2, 
  DollarSign, 
  Shield, 
  Zap, 
  Users, 
  ArrowRight,
  Code2,
  FileText,
  Lock
} from 'lucide-react';
import Seo from '../components/Seo';

const sellerGuideIllustration = new URL('../assets/seller-guide-illustration.svg', import.meta.url).href;

import { Link } from 'react-router-dom';

export default function SellerGuide() {
  return (
    <>
      <Seo
        title="Seller Guide"
        description="Learn how to list, price, license, and sell your source code on QueryBe with our seller guide for developers and marketplace creators."
        path="/seller-guide"
        keywords="seller guide, sell source code, software licensing, marketplace pricing, developer earnings"
      />
      <div className="pt-24 pb-20 grid-bg min-h-screen">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass text-brand-yellow text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-8">
              Documentation
            </span>
            <h1 className="text-3xl md:text-5xl tracking-tighter text-white mb-6 leading-none">
              Seller <span className="text-brand-yellow italic font-light">Guide</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg font-light text-gray-400 leading-relaxed">
              Everything you need to know about listing, selling, and earning on the QueryBe marketplace.
            </p>
          </motion.div>
        </div>

        {/* Seller Guide Illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <img 
            src={sellerGuideIllustration} 
            alt="Seller Guide" 
            className="w-full max-w-6xl mx-auto rounded-3xl border border-white/10 shadow-2xl"
          />
        </motion.div>

        <div className="space-y-20">
          {/* Section 1: Quality Standards */}
          <GuideSection 
            number="01"
            title="Quality Standards"
            description="We maintain a high bar for all source code listed on our platform to ensure customer satisfaction and repeat business."
            icon={<Code2 className="text-brand-yellow" size={32} />}
          >
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <RequirementCard 
                title="Clean Code"
                description="Code must be well-structured, commented, and follow industry best practices for the respective language/framework."
              />
              <RequirementCard 
                title="Security First"
                description="No hardcoded API keys, credentials, or known vulnerabilities. All inputs must be sanitized."
              />
              <RequirementCard 
                title="Documentation"
                description="Include a comprehensive README.md with installation steps, configuration guides, and usage examples."
              />
              <RequirementCard 
                title="Originality"
                description="You must own the full rights to the code. Plagiarism or unauthorized reselling is strictly prohibited."
              />
            </div>
          </GuideSection>

          {/* Section 2: Pricing & Commissions */}
          <GuideSection 
            number="02"
            title="Pricing & Commissions"
            description="Our transparent fee structure is designed to reward developers for their hard work."
            icon={<DollarSign className="text-brand-yellow" size={32} />}
          >
            <div className="mt-12 glass rounded-3xl p-8 md:p-12 border border-white/10">
              <div className="grid md:grid-cols-3 gap-12 text-center">
                <div>
                  <h4 className="text-4xl font-display font-medium text-white mb-2">85%</h4>
                  <p className="text-[10px] font-mono text-brand-yellow uppercase tracking-widest">Seller Share</p>
                  <p className="text-xs text-gray-500 mt-4">You keep the vast majority of every sale made on the platform.</p>
                </div>
                <div>
                  <h4 className="text-4xl font-display font-medium text-white mb-2">15%</h4>
                  <p className="text-[10px] font-mono text-brand-yellow uppercase tracking-widest">Platform Fee</p>
                  <p className="text-xs text-gray-500 mt-4">Covers hosting, payment processing, and marketing for your assets.</p>
                </div>
                <div>
                  <h4 className="text-4xl font-display font-medium text-white mb-2">Net-30</h4>
                  <p className="text-[10px] font-mono text-brand-yellow uppercase tracking-widest">Payout Cycle</p>
                  <p className="text-xs text-gray-500 mt-4">Earnings are processed and sent to your account every 30 days.</p>
                </div>
              </div>
            </div>
          </GuideSection>

          {/* Section 3: Submission Process */}
          <GuideSection 
            number="03"
            title="Submission Process"
            description="Follow these steps to get your project live on the QueryBe marketplace."
            icon={<Zap className="text-brand-yellow" size={32} />}
          >
            <div className="mt-12 space-y-6">
              <StepItem 
                step="1"
                title="Prepare your package"
                description="Zip your source code, ensuring node_modules or other dependencies are excluded. Include a high-quality thumbnail (1200x800)."
              />
              <StepItem 
                step="2"
                title="Submit for Review"
                description="Fill out the submission form with accurate details, pricing, and tags. Provide a demo link if available."
              />
              <StepItem 
                step="3"
                title="Technical Audit"
                description="Our team will review your code within 24-48 hours. We may request minor changes before approval."
              />
              <StepItem 
                step="4"
                title="Go Live"
                description="Once approved, your project will be featured in the marketplace and available for purchase globally."
              />
            </div>
          </GuideSection>

          {/* Section 4: Licensing */}
          <GuideSection 
            number="04"
            title="Licensing Models"
            description="We offer three standard licensing types to protect your intellectual property."
            icon={<Shield className="text-brand-yellow" size={32} />}
          >
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <LicenseCard 
                type="Single-Use"
                description="Allowed for one personal or commercial project. No redistribution."
              />
              <LicenseCard 
                type="Multi-Use"
                description="Allowed for up to 5 projects. Ideal for small agencies."
              />
              <LicenseCard 
                type="Extended"
                description="Unlimited projects and right to modify. Highest price point."
              />
            </div>
          </GuideSection>
        </div>

        {/* Final CTA */}
        <div className="mt-24 text-center">
          <div className="glass p-12 md:p-20 rounded-[48px] border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/10 blur-[80px] rounded-full -z-10" />
            <h2 className="text-3xl md:text-4xl font-display text-white mb-8 tracking-tighter">Ready to start earning?</h2>
            <p className="text-gray-400 text-lg font-light mb-12 max-w-2xl mx-auto">
              Join our community of elite developers and turn your side projects into a sustainable revenue stream.
            </p>
            <div className="flex justify-center">
              <Link to="/sell" className="btn-primary px-4 py-2 text-[10px] tracking-[0.16em] sm:px-6 sm:py-3 sm:text-xs">
                Start Selling Today
              </Link>
            </div>
          </div>
        </div>
        </section>
      </div>
    </>
  );
}

function GuideSection({ number, title, description, icon, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative"
    >
      <div className="flex flex-col md:flex-row gap-12 items-start">
        <div className="shrink-0">
          <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center mb-6 border border-white/10">
            {icon}
          </div>
          <span className="text-6xl font-display font-bold text-white/5">{number}</span>
        </div>
        <div className="flex-1">
          <h2 className="text-2xl md:text-3xl font-display text-white mb-4 tracking-tight">{title}</h2>
          <p className="text-gray-400 font-light text-lg leading-relaxed max-w-3xl">{description}</p>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function RequirementCard({ title, description }) {
  return (
    <div className="p-8 glass rounded-2xl border border-white/5 hover:border-brand-yellow/20 transition-all group">
      <CheckCircle2 className="text-brand-yellow/40 mb-4 group-hover:text-brand-yellow transition-colors" size={20} />
      <h4 className="text-white font-display font-light mb-2">{title}</h4>
      <p className="text-sm text-gray-500 font-light leading-relaxed">{description}</p>
    </div>
  );
}

function StepItem({ step, title, description }) {
  return (
    <div className="flex gap-6 items-start group">
      <div className="w-10 h-10 glass rounded-full flex items-center justify-center shrink-0 border border-white/10 text-brand-yellow font-mono text-sm group-hover:bg-brand-yellow group-hover:text-brand-black transition-all">
        {step}
      </div>
      <div>
        <h4 className="text-white font-display font-light mb-1">{title}</h4>
        <p className="text-sm text-gray-500 font-light leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function LicenseCard({ type, description }) {
  return (
    <div className="p-8 glass rounded-2xl border border-white/5 text-center">
      <h4 className="text-brand-yellow font-mono text-[10px] uppercase tracking-widest mb-4">{type}</h4>
      <p className="text-sm text-white font-light leading-relaxed">{description}</p>
    </div>
  );
}
