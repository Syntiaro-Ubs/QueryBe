import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingCart, Star, ExternalLink } from 'lucide-react';
import { useSearchParams, Link } from 'react-router-dom';
import Seo from '../components/Seo';

const categories = [
  "All",
  "E-commerce",
  "SaaS Boilerplates",
  "Mobile Apps",
  "AI & ML Scripts",
  "Dashboards",
  "Web Scrapers",
  "Blockchain",
  "CMS Themes",
  "Web Apps",
  "Scripts"
];

const listings = [
  {
    id: 1,
    title: "Modern E-commerce Starter",
    category: "E-commerce",
    price: "$49",
    rating: 4.8,
    reviews: 124,
    image: new URL('../assets/ecommerce-code.svg', import.meta.url).href,
    tags: ["React", "Next.js", "Stripe"]
  },
  {
    id: 2,
    title: "SaaS Dashboard Template",
    category: "Dashboards",
    price: "$79",
    rating: 4.9,
    reviews: 86,
    image: new URL('../assets/dashboard-code.svg', import.meta.url).href,
    tags: ["Tailwind", "TypeScript", "Recharts"]
  },
  {
    id: 3,
    title: "AI Image Generator Script",
    category: "AI & ML Scripts",
    price: "$129",
    rating: 4.7,
    reviews: 54,
    image: new URL('../assets/ai-code.svg', import.meta.url).href,
    tags: ["Python", "OpenAI", "FastAPI"]
  },
  {
    id: 4,
    title: "Crypto Wallet Mobile App",
    category: "Mobile Apps",
    price: "$199",
    rating: 4.6,
    reviews: 31,
    image: new URL('../assets/crypto-code.svg', import.meta.url).href,
    tags: ["React Native", "Web3", "Firebase"]
  },
  {
    id: 5,
    title: "Real Estate Listing Portal",
    category: "Web Apps",
    price: "$89",
    rating: 4.8,
    reviews: 42,
    image: new URL('../assets/dashboard-code.svg', import.meta.url).href,
    tags: ["Vue", "Node.js", "PostgreSQL"]
  },
  {
    id: 6,
    title: "Social Media Automation Bot",
    category: "Scripts",
    price: "$39",
    rating: 4.5,
    reviews: 67,
    image: new URL('../assets/ai-code.svg', import.meta.url).href,
    tags: ["Node.js", "Puppeteer", "Redis"]
  },
  {
    id: 7,
    title: "Python Web Scraper Pro",
    category: "Web Scrapers",
    price: "$29",
    rating: 4.9,
    reviews: 43,
    image: new URL('../assets/ecommerce-code.svg', import.meta.url).href,
    tags: ["Python", "BeautifulSoup", "Selenium"]
  },
  {
    id: 8,
    title: "NFT Marketplace Boilerplate",
    category: "Blockchain",
    price: "$149",
    rating: 4.7,
    reviews: 28,
    image: new URL('../assets/crypto-code.svg', import.meta.url).href,
    tags: ["Solidity", "Hardhat", "Ethers.js"]
  },
  {
    id: 9,
    title: "Minimalist Blog CMS Theme",
    category: "CMS Themes",
    price: "$35",
    rating: 4.8,
    reviews: 158,
    image: "https://picsum.photos/seed/blog-code/600/400",
    tags: ["WordPress", "PHP", "Tailwind"]
  },
  {
    id: 10,
    title: "Multi-tenant SaaS Starter",
    category: "SaaS Boilerplates",
    price: "$199",
    rating: 5.0,
    reviews: 12,
    image: "https://picsum.photos/seed/saas-starter/600/400",
    tags: ["Next.js", "Prisma", "Auth.js"]
  }
];

export default function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  
  const selectedCategory = searchParams.get('category') || 'All';

  const filteredListings = useMemo(() => {
    return listings.filter(item => {
      const matchesCategory = selectedCategory === 'All' || 
        item.category.toLowerCase().replace(/\s+/g, '') === selectedCategory.toLowerCase().replace(/\s+/g, '') ||
        item.category === selectedCategory;
      
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCategoryChange = (cat) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat.toLowerCase().replace(/\s+/g, ''));
    }
    setSearchParams(searchParams);
  };

  return (
    <>
      <Seo
        title="Marketplace"
        description="Browse and buy high-quality source code, scripts, templates, and applications. E-commerce, SaaS, AI, dashboards, and more from verified developers."
        path="/marketplace"
        keywords="buy source code, marketplace, scripts, templates, e-commerce code, SaaS boilerplates, AI scripts, developer tools"
      />
    <div className="pt-24 pb-24 grid-bg min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl font-display text-white mb-6 tracking-tighter leading-none">
              Browse <span className="text-brand-yellow italic font-light">Marketplace</span>
            </h1>
            <p className="text-gray-400 font-light text-lg">Discover production-ready source code, verified by experts.</p>
          </div>
          
          <div className="relative w-full md:w-[400px]">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-yellow/50" size={18} />
            <input 
              type="text" 
              placeholder="Search by title, tag, or tech..." 
              className="w-full pl-12 pr-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 focus:ring-brand-yellow/30 transition-all text-white placeholder:text-gray-600"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-16">
          {categories.map((cat) => {
            const isActive = selectedCategory.toLowerCase().replace(/\s+/g, '') === cat.toLowerCase().replace(/\s+/g, '') || (selectedCategory === 'All' && cat === 'All');
            return (
              <button 
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-1.5 rounded-full border text-[11px] font-mono uppercase tracking-widest transition-all ${
                  isActive 
                    ? 'bg-brand-yellow text-brand-black border-brand-yellow shadow-[0_0_20px_rgba(255,215,0,0.2)]' 
                    : 'glass text-gray-400 border-white/5 hover:border-brand-yellow/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredListings.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -10 }}
                className="glass rounded-2xl overflow-hidden shadow-2xl group border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 grayscale-[0.2] group-hover:scale-110 group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 right-6 glass px-3 py-1.5 rounded-md text-xs font-mono font-bold text-brand-yellow shadow-xl">
                    {item.price}
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-mono font-medium uppercase tracking-[0.3em] text-brand-yellow/60">{item.category}</span>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-500">
                      <Star size={12} className="text-brand-yellow fill-brand-yellow" />
                      <span className="text-white">{item.rating}</span>
                      <span className="opacity-50">({item.reviews})</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-display font-light text-white mb-6 tracking-tight transition-colors leading-tight group-hover:text-brand-yellow">{item.title}</h3>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-mono px-2.5 py-1 bg-white/5 text-gray-400 rounded-md border border-white/5 uppercase tracking-wider">{tag}</span>
                    ))}
                  </div>

                  <div className="flex justify-center gap-3">
                    <Link 
                      to={`/checkout?id=${item.id}`}
                      className="btn-primary min-w-[120px]"
                    >
                      <ShoppingCart size={14} strokeWidth={2.5} /> Buy Now
                    </Link>
                    <button className="w-8 h-8 glass rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-all">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredListings.length === 0 && (
          <div className="text-center py-32 glass rounded-3xl border-dashed border-2 border-white/10">
            <p className="text-gray-500 font-light text-lg mb-6">No items found matching your criteria.</p>
            <button 
              onClick={() => {
                setSearchQuery("");
                setSearchParams({});
              }}
              className="text-[10px] font-mono uppercase tracking-[0.2em] text-white border-b border-white/20 pb-2 hover:text-brand-yellow hover:border-brand-yellow transition-all"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>
    </div>
  </>
  );
}
