import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, DollarSign, Users, CheckCircle, Link as LinkIcon, Send, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Seo from '../components/Seo';

const sellHeroIllustration = new URL('../assets/seller-hero-illustration.svg', import.meta.url).href;

const projectSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  category: z.string().min(1, 'Please select a category'),
  link: z.string().url('Please enter a valid URL'),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: 'Price must be a positive number',
  }),
  tags: z.string().min(3, 'Please add at least one tag'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
});

export default function Sell() {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      category: 'E-commerce'
    }
  });

  const onSubmit = async (data) => {
    console.log('Project data:', data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setSubmitted(true);
    reset();
    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
    }, 4000);
  };

  return (
    <>
      <Seo
        title="Sell Your Code"
        description="Sell your source code, scripts, and applications on QueryBe. Reach developers worldwide and monetize your programming expertise."
        path="/sell"
        keywords="sell source code, marketplace seller, monetize code, developer marketplace, sell scripts, sell templates"
      />
    <div className="pt-24 pb-20 grid-bg min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full glass text-brand-yellow text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-8">
              Seller Program
            </span>
            <h1 className="text-3xl md:text-5xl tracking-tighter text-white mb-6 leading-none">
              Turn your code <br />
              <span className="text-brand-yellow italic font-light">into revenue.</span>
            </h1>
            <p className="text-lg font-light text-gray-400 mb-8 leading-relaxed">
              Join thousands of developers who earn passive income by selling their high-quality source code, scripts, and applications on QueryBe.
            </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <button 
                  onClick={() => setShowForm(true)}
                  className="btn-primary w-auto self-center sm:self-auto"
                >
                  Submit a Project
                </button>
                <Link to="/seller-guide" className="btn-secondary w-auto self-center sm:self-auto">
                  Seller Guide
                </Link>
              </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 bg-brand-yellow/10 blur-[100px] rounded-full -z-10" />
            <div className="glass rounded-[40px] p-4 md:p-6 border border-white/10 relative z-10">
              <img 
                src={sellHeroIllustration} 
                alt="Seller program illustration" 
                className="rounded-[28px] w-full border border-white/10 bg-[#111] min-h-[420px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="mb-40 glass rounded-[40px] p-8 md:p-20 shadow-2xl border border-white/10 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-yellow to-transparent opacity-50" />
              
              <div className="max-w-3xl mx-auto">
                {submitted ? (
                  <div className="text-center py-20">
                    <div className="w-24 h-24 bg-brand-yellow/10 rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_40px_rgba(255,215,0,0.2)]">
                      <CheckCircle size={48} className="text-brand-yellow" />
                    </div>
                    <h2 className="text-3xl text-white mb-6 tracking-tighter">Project Submitted!</h2>
                    <p className="text-gray-400 font-light text-lg">Our team will review your project and link within 24-48 hours.</p>
                  </div>
                ) : (
                  <>
                    <div className="text-center mb-16">
                      <h2 className="text-3xl text-white mb-6 tracking-tighter">Submit Your Project</h2>
                      <p className="text-gray-400 font-light text-lg">Fill in the details below to list your project on the marketplace.</p>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
                      <div className="grid md:grid-cols-2 gap-10">
                        <div className="space-y-3">
                          <label className="text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-brand-yellow/70 ml-1">Project Title</label>
                          <input 
                            {...register('title')}
                            type="text" 
                            placeholder="e.g. Modern E-commerce Starter"
                            className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white placeholder:text-gray-600 ${errors.title ? 'ring-2 ring-red-500/50 border-red-500/50' : 'focus:ring-brand-yellow/30'}`}
                          />
                          {errors.title && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.title.message}</p>}
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-brand-yellow/70 ml-1">Category</label>
                          <select 
                            {...register('category')}
                            className="w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 focus:ring-brand-yellow/30 transition-all appearance-none text-white"
                          >
                            <option className="bg-brand-black">E-commerce</option>
                            <option className="bg-brand-black">SaaS Boilerplate</option>
                            <option className="bg-brand-black">Mobile App</option>
                            <option className="bg-brand-black">AI & ML Script</option>
                            <option className="bg-brand-black">Web Scraper</option>
                          </select>
                          {errors.category && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.category.message}</p>}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-brand-yellow/70 ml-1">Project Link (GitHub, Demo, or Drive)</label>
                        <div className="relative">
                          <LinkIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-yellow/50" size={18} />
                          <input 
                            {...register('link')}
                            type="url" 
                            placeholder="https://github.com/your-username/project"
                            className={`w-full pl-14 pr-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white placeholder:text-gray-600 ${errors.link ? 'ring-2 ring-red-500/50 border-red-500/50' : 'focus:ring-brand-yellow/30'}`}
                          />
                        </div>
                        {errors.link && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.link.message}</p>}
                      </div>

                      <div className="grid md:grid-cols-2 gap-10">
                        <div className="space-y-3">
                          <label className="text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-brand-yellow/70 ml-1">Price (USD)</label>
                          <div className="relative">
                            <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-yellow/50" size={18} />
                            <input 
                              {...register('price')}
                              type="number" 
                              placeholder="49"
                              className={`w-full pl-14 pr-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white placeholder:text-gray-600 ${errors.price ? 'ring-2 ring-red-500/50 border-red-500/50' : 'focus:ring-brand-yellow/30'}`}
                            />
                          </div>
                          {errors.price && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.price.message}</p>}
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-brand-yellow/70 ml-1">Tags (comma separated)</label>
                          <input 
                            {...register('tags')}
                            type="text" 
                            placeholder="React, Next.js, Stripe"
                            className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white placeholder:text-gray-600 ${errors.tags ? 'ring-2 ring-red-500/50 border-red-500/50' : 'focus:ring-brand-yellow/30'}`}
                          />
                          {errors.tags && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.tags.message}</p>}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] font-mono font-medium uppercase tracking-[0.2em] text-brand-yellow/70 ml-1">Description</label>
                        <textarea 
                          {...register('description')}
                          rows={4}
                          placeholder="Describe what your project does and what's included..."
                          className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all resize-none text-white placeholder:text-gray-600 ${errors.description ? 'ring-2 ring-red-500/50 border-red-500/50' : 'focus:ring-brand-yellow/30'}`}
                        ></textarea>
                        {errors.description && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.description.message}</p>}
                      </div>

                      <div className="flex justify-center items-center gap-4 pt-6 flex-wrap">
                        <button 
                          type="button"
                          onClick={() => setShowForm(false)}
                          className="w-auto px-3 py-1.5 rounded-xl text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-colors"
                        >
                          Cancel
                        </button>
                        <button 
                          disabled={isSubmitting}
                          type="submit"
                          className="btn-primary w-auto px-3 sm:px-4 disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <div className="w-4 h-4 border-2 border-brand-black border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <>Submit Project <Send size={16} strokeWidth={2.5} /></>
                          )}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-3 gap-12">
          <BenefitCard 
            icon={<Upload size={28} strokeWidth={1.5} />}
            title="Easy Upload"
            description="Our streamlined submission process makes it easy to list your products and documentation."
          />
          <BenefitCard 
            icon={<DollarSign size={28} strokeWidth={1.5} />}
            title="High Commissions"
            description="Keep up to 85% of every sale. We believe developers should be rewarded for their hard work."
          />
          <BenefitCard 
            icon={<Users size={28} strokeWidth={1.5} />}
            title="Global Audience"
            description="Reach millions of potential buyers from startups to enterprise companies worldwide."
          />
        </div>

        <div className="mt-20 glass rounded-[40px] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-yellow/5 blur-[100px] rounded-full -z-10 translate-x-1/2 -translate-y-1/2" />
          
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl text-white mb-12 tracking-tighter leading-none">Why sell on QueryBe?</h2>
            <div className="space-y-6 text-left max-w-2xl mx-auto">
              <CheckItem text="Automated license key generation and management." />
              <CheckItem text="Secure escrow-based payment system." />
              <CheckItem text="Detailed sales analytics and customer insights." />
              <CheckItem text="Dedicated support for you and your customers." />
              <CheckItem text="Marketing exposure to our growing community." />
            </div>
          </div>
        </div>
      </section>
    </div>
  </>
  );
}

function BenefitCard({ icon, title, description }) {
  return (
    <div className="p-10 glass rounded-[32px] border border-white/5 transition-all duration-500 group">
      <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center mb-8 text-brand-yellow transition-colors">
        {icon}
      </div>
      <h3 className="text-2xl font-display text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-gray-400 font-light leading-relaxed text-base">{description}</p>
    </div>
  );
}

function CheckItem({ text }) {
  return (
    <div className="flex items-center gap-6 group">
      <div className="w-10 h-10 glass rounded-full flex items-center justify-center shrink-0 transition-colors">
        <CheckCircle size={20} className="text-brand-yellow" strokeWidth={2} />
      </div>
      <span className="text-gray-300 font-light text-lg">{text}</span>
    </div>
  );
}
