import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, BarChart3, Plus, Minus, HelpCircle, Users, Download, Code2, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Seo from '../components/Seo';

const servicesIllustration = new URL('../assets/services-illustration.svg', import.meta.url).href;


export default function Home() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <Seo
        title="Premium Source Code Marketplace for Developers"
        description="Buy and sell high-quality source code, scripts, templates, and applications. Curated marketplace for developers with verified, production-ready code."
        path="/"
        keywords="source code marketplace, buy code, sell code, developer tools, scripts, templates, applications, programming"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'QueryBe',
          description: 'Premium source code marketplace for developers',
          url: 'https://querybe.com',
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://querybe.com/marketplace?search={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
        }}
      />
    <div className="relative grid-bg min-h-screen">
      {/* Hero Section */}
      <section className="relative mt-4 overflow-hidden pt-28 pb-36 min-h-[78vh] flex items-center">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/30 to-brand-black z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black/75 via-brand-black/20 to-brand-black/75 z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.08),transparent_55%)] z-10" />
        </div>

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 text-center relative z-20">
          {/* Decorative elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-yellow/5 blur-[120px] rounded-full -z-10" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass text-brand-yellow text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-6 shadow-[0_0_20px_rgba(255,215,0,0.1)]">
              Premium Source Code Marketplace
            </span>
            <h1 className="text-3xl md:text-5xl tracking-tighter text-white mb-6 leading-[0.95] font-light">
              Build faster with <br />
              <span className="text-brand-yellow italic font-light">verified source code.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg font-light text-gray-400 mb-8 leading-relaxed">
              The curated marketplace to buy and sell high-quality scripts, templates, and full applications. Production-ready code at your fingertips.
            </p>
            <div className="max-w-4xl mx-auto mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] sm:text-xs font-mono uppercase tracking-[0.24em] text-white/65">
              <span>Verified listings</span>
              <span>Instant access</span>
              <span>Commercial-ready builds</span>
              <span>Built for founders, agencies, and developers</span>
            </div>
            <p className="max-w-2xl mx-auto mb-8 text-sm sm:text-base font-light text-white/75 leading-relaxed">
              Discover launch-ready products, save weeks of development time, and turn proven code into faster business momentum.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/marketplace" className="btn-primary group w-auto self-center px-2.5 py-1 text-[8px] tracking-[0.14em] sm:self-auto sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]">
                Browse Marketplace <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/sell" className="btn-secondary w-auto self-center px-2.5 py-1 text-[8px] tracking-[0.14em] sm:self-auto sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]">
                Sell Your Code
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 border-y border-white/5 bg-white/[0.01] overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[10px] uppercase tracking-[0.4em] text-white mb-12 font-mono">Trusted by developers at</p>
          
          <div className="relative">
            {/* Gradient masks for smooth fade */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-brand-black to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-brand-black to-transparent z-10" />
            
            <div className="flex overflow-hidden group">
              <div className="flex animate-marquee whitespace-nowrap gap-24 md:gap-32 items-center py-4">
                {['Stripe', 'Vercel', 'GitHub', 'Linear', 'Framer', 'Supabase', 'PlanetScale', 'Resend'].map((brand) => (
                  <span key={brand} className="text-2xl font-display font-bold tracking-tighter text-white transition-colors cursor-default">
                    {brand}
                  </span>
                ))}
              </div>
              {/* Duplicate for seamless loop */}
              <div className="flex animate-marquee whitespace-nowrap gap-24 md:gap-32 items-center py-4" aria-hidden="true">
                {['Stripe', 'Vercel', 'GitHub', 'Linear', 'Framer', 'Supabase', 'PlanetScale', 'Resend'].map((brand) => (
                  <span key={brand + '-clone'} className="text-2xl font-display font-bold tracking-tighter text-white transition-colors cursor-default">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-display text-white mb-6 tracking-tight leading-none">Featured Listings</h2>
              <p className="text-gray-400 font-light text-lg">Hand-picked source code from our top sellers. Production-ready and verified.</p>
            </div>
            <Link to="/marketplace" className="text-[10px] font-mono uppercase tracking-[0.2em] text-white border-b border-white/20 pb-2 hover:text-brand-yellow hover:border-brand-yellow transition-all">
              View All Assets
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <FeaturedCard 
              id={1}
              image={new URL('../assets/ecommerce-code.svg', import.meta.url).href}
              title="Modern iOS UI Kit"
              price="$59"
              category="Mobile Apps"
            />
            <FeaturedCard 
              id={2}
              image={new URL('../assets/dashboard-code.svg', import.meta.url).href}
              title="Admin Analytics Pro"
              price="$89"
              category="Dashboards"
            />
            <FeaturedCard 
              id={3}
              image={new URL('../assets/ai-code.svg', import.meta.url).href}
              title="Scalable Auth Service"
              price="$45"
              category="Web Apps"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-white/5 bg-brand-yellow/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <StatItem icon={<Users size={20} />} value="12k+" label="Active Developers" />
            <StatItem icon={<Download size={20} />} value="45k+" label="Total Downloads" />
            <StatItem icon={<Code2 size={20} />} value="2.5k+" label="Verified Assets" />
            <StatItem icon={<Zap size={20} />} value="99.9%" label="Uptime Guarantee" />
          </div>
        </div>
      </section>

      {/* Developer Community Section */}
      <section className="py-16 bg-white/[0.01] border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-yellow/5 blur-[120px] rounded-full -z-10 translate-x-1/2 -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl mb-10 tracking-tighter leading-[0.9] text-white">
                Built by developers, <br />
                <span className="text-brand-yellow italic font-light">for developers.</span>
              </h2>
              <p className="text-gray-400 font-light text-xl mb-12 leading-relaxed">
                QueryBe isn't just a marketplace. It's a community of creators sharing their best work to help others build faster and better software.
              </p>
              <div className="flex items-center gap-8 p-6 glass rounded-2xl inline-flex">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user-${i}/100/100`} 
                      className="w-12 h-12 rounded-full border-4 border-brand-black object-cover" 
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-lg font-display font-medium text-white">10k+ Developers</p>
                  <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Global Community</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-brand-yellow/10 blur-[80px] rounded-full -z-10" />
              <img 
                src={servicesIllustration} 
                alt="Developer Community" 
                className="rounded-3xl grayscale opacity-60 border border-white/10 shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-18">
            <h2 className="text-3xl md:text-4xl font-display text-white mb-6 tracking-tight">How QueryBe Works</h2>
            <p className="text-gray-400 font-light text-lg max-w-2xl mx-auto">A seamless, professional process for both developers and business owners.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-12">
            <StepCard number="01" title="Browse" description="Explore our curated collection of high-quality source code." />
            <StepCard number="02" title="Review" description="Check documentation, live demos, and user reviews." />
            <StepCard number="03" title="Purchase" description="Secure checkout with instant access to the source code." />
            <StepCard number="04" title="Deploy" description="Follow our guides to deploy your new software in minutes." />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-white mb-6 tracking-tight">Community Voice</h2>
            <p className="text-gray-400 font-light text-lg">Join thousands of satisfied buyers and sellers worldwide.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <TestimonialCard 
              quote="QueryBe saved me weeks of development time. The code quality is exceptional and the documentation is crystal clear."
              author="Alex Rivera"
              role="Founder at TechFlow"
            />
            <TestimonialCard 
              quote="Selling my scripts on QueryBe has been a game-changer for my passive income. The platform is incredibly easy to use."
              author="Sarah Chen"
              role="Full Stack Developer"
            />
            <TestimonialCard 
              quote="The verification process gives me peace of mind. I know I'm getting production-ready code every single time."
              author="Marcus Thorne"
              role="CTO at LaunchPad"
            />
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-3xl md:text-4xl font-display text-white mb-6 tracking-tight">Popular Categories</h2>
              <p className="text-gray-400 font-light text-lg">Find the perfect foundation for your next project across various domains.</p>
            </div>
            <Link to="/marketplace" className="text-[10px] font-mono uppercase tracking-[0.2em] text-white border-b border-white/20 pb-2 hover:text-brand-yellow hover:border-brand-yellow transition-all">
              All Categories
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Link to="/marketplace?category=ecommerce"><CategoryCard title="E-commerce" count="124" /></Link>
            <Link to="/marketplace?category=saas"><CategoryCard title="SaaS Boilerplates" count="86" /></Link>
            <Link to="/marketplace?category=mobile"><CategoryCard title="Mobile Apps" count="215" /></Link>
            <Link to="/marketplace?category=ai"><CategoryCard title="AI & ML Scripts" count="54" /></Link>
            <Link to="/marketplace?category=dashboards"><CategoryCard title="Dashboards" count="92" /></Link>
            <Link to="/marketplace?category=scrapers"><CategoryCard title="Web Scrapers" count="43" /></Link>
            <Link to="/marketplace?category=blockchain"><CategoryCard title="Blockchain" count="31" /></Link>
            <Link to="/marketplace?category=cms"><CategoryCard title="CMS Themes" count="158" /></Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display text-white mb-6 tracking-tight">Frequently Asked Questions</h2>
            <p className="text-gray-400 font-light text-lg">Everything you need to know about the QueryBe marketplace.</p>
          </div>
          <div className="space-y-4">
            <FaqItem 
              index={0}
              isOpen={openFaq === 0}
              toggle={() => setOpenFaq(openFaq === 0 ? null : 0)}
              question="How do I receive my purchased source code?"
              answer="Immediately after a successful payment, you will receive an email with a secure download link. You can also access all your purchases from your account dashboard at any time."
            />
            <FaqItem 
              index={1}
              isOpen={openFaq === 1}
              toggle={() => setOpenFaq(openFaq === 1 ? null : 1)}
              question="What kind of support is included with my purchase?"
              answer="Each asset comes with standard documentation. Many sellers also provide direct support via email or Discord. Check the specific listing details for the support level offered by the seller."
            />
            <FaqItem 
              index={2}
              isOpen={openFaq === 2}
              toggle={() => setOpenFaq(openFaq === 2 ? null : 2)}
              question="Can I use the code for multiple projects?"
              answer="This depends on the license type you purchase. We offer Single-Use, Multi-Use, and Extended licenses. Please review our Licensing Agreement for full details on usage rights."
            />
            <FaqItem 
              index={3}
              isOpen={openFaq === 3}
              toggle={() => setOpenFaq(openFaq === 3 ? null : 3)}
              question="How does QueryBe verify the quality of the code?"
              answer="Our technical team manually reviews every submission. We check for code structure, security vulnerabilities, documentation completeness, and ensure the code performs as described in the listing."
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 border-t border-white/5 bg-brand-yellow/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-20">
            <FeatureCard 
              icon={<Zap size={24} strokeWidth={1.5} className="text-brand-yellow" />}
              title="Instant Delivery"
              description="Get immediate access to your purchased source code and documentation right after checkout."
            />
            <FeatureCard 
              icon={<Shield size={24} strokeWidth={1.5} className="text-brand-yellow" />}
              title="Verified Quality"
              description="Every script is manually reviewed by our team to ensure it meets our strict coding standards."
            />
            <FeatureCard 
              icon={<BarChart3 size={24} strokeWidth={1.5} className="text-brand-yellow" />}
              title="Fair Licensing"
              description="Clear, simple licensing terms that protect both buyers and sellers in every transaction."
            />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-yellow/5 -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-yellow/10 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-display text-white mb-8 tracking-tighter leading-none">
            Ready to build your <br />
            <span className="text-brand-yellow italic font-light">next big thing?</span>
          </h2>
          <p className="text-gray-400 text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Join the elite community of developers building the future of software. Start browsing or list your own assets today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/marketplace" className="btn-primary w-auto self-center px-2.5 py-1 text-[8px] tracking-[0.14em] sm:self-auto sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]">
              Explore Marketplace
            </Link>
            <Link to="/sell" className="btn-secondary w-auto self-center px-2.5 py-1 text-[8px] tracking-[0.14em] sm:self-auto sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]">
              Become a Seller
            </Link>
          </div>
        </div>
      </section>
    </div>
  </>
  );
}

function StatItem({ icon, value, label }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="text-brand-yellow/40 mb-4">
        {icon}
      </div>
      <div className="text-3xl md:text-4xl font-display font-light text-white mb-2 tracking-tight">{value}</div>
      <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{label}</div>
    </div>
  );
}

function FaqItem({ index, isOpen, toggle, question, answer }) {
  return (
    <div className="glass rounded-2xl overflow-hidden transition-all duration-300 border border-white/5 hover:border-white/10">
      <button 
        onClick={toggle}
        className="w-full p-6 text-left flex items-center justify-between gap-4 group"
      >
        <span className="text-lg font-display font-light text-white transition-colors">{question}</span>
        <div className={`w-8 h-8 rounded-full glass flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          {isOpen ? <Minus size={16} className="text-brand-yellow" /> : <Plus size={16} className="text-white/40" />}
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-6 text-gray-400 font-light leading-relaxed border-t border-white/5 pt-4">
          {answer}
        </div>
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="flex flex-col items-start group">
      <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center mb-8 transition-colors">
        {icon}
      </div>
      <h3 className="text-2xl font-display text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-gray-400 font-light leading-relaxed text-base">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }) {
  return (
    <div className="flex flex-col gap-6 group">
      <span className="text-6xl font-display font-bold text-white/5 transition-colors duration-500">{number}</span>
      <h3 className="text-2xl font-display text-white tracking-tight">{title}</h3>
      <p className="text-base font-light text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}

function CategoryCard({ title, count }) {
  return (
    <div className="glass p-8 rounded-2xl flex flex-col gap-4 cursor-pointer hover:border-white/20 transition-all">
      <h3 className="text-lg font-display font-light text-white">{title}</h3>
      <span className="text-[10px] font-mono text-brand-yellow uppercase tracking-[0.2em]">{count} items</span>
    </div>
  );
}

function FeaturedCard({ id, image, title, price, category }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass rounded-2xl overflow-hidden shadow-2xl group cursor-pointer border border-white/5 hover:border-white/10 transition-all flex flex-col"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 grayscale-[0.2] group-hover:scale-110 group-hover:grayscale-0" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 right-6 glass px-3 py-1.5 rounded-md text-xs font-mono font-bold text-brand-yellow shadow-xl">
          {price}
        </div>
      </div>
      <div className="p-8 flex-1 flex flex-col">
        <span className="text-[10px] font-mono font-medium uppercase tracking-[0.3em] text-brand-yellow/60 mb-3 block">{category}</span>
        <h3 className="text-2xl font-display font-light text-white tracking-tight leading-tight group-hover:text-brand-yellow transition-colors mb-6">{title}</h3>
        
        <div className="mt-auto flex justify-center">
          <Link 
            to={`/checkout?id=${id}`}
            className="btn-primary min-w-[104px] sm:min-w-[120px] px-2.5 py-1 text-[8px] tracking-[0.14em] sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em]"
          >
            <ShoppingCart size={14} /> Buy Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

function TestimonialCard({ quote, author, role }) {
  return (
    <div className="p-10 glass rounded-3xl flex flex-col gap-8 transition-all duration-500">
      <p className="text-gray-300 font-light italic text-lg leading-relaxed">"{quote}"</p>
      <div className="flex items-center gap-5">
        <div className="w-12 h-12 glass rounded-full overflow-hidden border border-white/20">
          <img src={`https://picsum.photos/seed/${author}/100/100`} alt={author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div>
          <h4 className="text-base font-display font-light text-white">{author}</h4>
          <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">{role}</p>
        </div>
      </div>
    </div>
  );
}
