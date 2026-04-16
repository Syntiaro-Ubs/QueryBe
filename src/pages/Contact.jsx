import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Seo from '../components/Seo';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data) => {
    console.log('Form data:', data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact QueryBe for support, partnerships, or questions about our source code marketplace. We're here to help developers worldwide."
        path="/contact"
        keywords="contact, support, help, QueryBe support, developer contact"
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
              Support Center
            </span>
            <h1 className="text-3xl md:text-5xl tracking-tighter text-white mb-6 leading-none">
              Get in <span className="text-brand-yellow italic font-light">Touch</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg font-light text-gray-400 leading-relaxed">
              Have questions about our marketplace or need enterprise support? We're here to help.
            </p>
          </motion.div>
        </div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-10 md:p-16 rounded-[48px] border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow/5 blur-[80px] rounded-full -z-10" />
            
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-brand-yellow/10 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(255,215,0,0.2)]">
                    <CheckCircle2 size={40} className="text-brand-yellow" />
                  </div>
                  <h2 className="text-2xl text-white mb-4 tracking-tighter">Message Sent!</h2>
                  <p className="text-gray-400 font-light">We'll get back to you as soon as possible.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-mono font-medium text-brand-yellow/70 uppercase tracking-[0.2em] ml-1">Full Name</label>
                      <input 
                        {...register('fullName')}
                        type="text" 
                        className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white placeholder:text-gray-600 ${errors.fullName ? 'ring-2 ring-red-500/50 border-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                        placeholder="John Doe" 
                      />
                      {errors.fullName && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.fullName.message}</p>}
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-mono font-medium text-brand-yellow/70 uppercase tracking-[0.2em] ml-1">Email Address</label>
                      <input 
                        {...register('email')}
                        type="email" 
                        className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white placeholder:text-gray-600 ${errors.email ? 'ring-2 ring-red-500/50 border-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                        placeholder="john@example.com" 
                      />
                      {errors.email && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.email.message}</p>}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-mono font-medium text-brand-yellow/70 uppercase tracking-[0.2em] ml-1">Subject</label>
                    <input 
                      {...register('subject')}
                      type="text" 
                      className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white placeholder:text-gray-600 ${errors.subject ? 'ring-2 ring-red-500/50 border-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                      placeholder="How can we help?" 
                    />
                    {errors.subject && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.subject.message}</p>}
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-mono font-medium text-brand-yellow/70 uppercase tracking-[0.2em] ml-1">Message</label>
                    <textarea 
                      {...register('message')}
                      rows={5} 
                      className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all resize-none text-white placeholder:text-gray-600 ${errors.message ? 'ring-2 ring-red-500/50 border-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                      placeholder="Tell us more about your inquiry..."
                    ></textarea>
                    {errors.message && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {errors.message.message}</p>}
                  </div>
                  <div className="flex justify-center">
                    <button 
                      disabled={isSubmitting}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-brand-black border-t-transparent rounded-full animate-spin" />
                      ) : 'Send Message'}
                    </button>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  </>
  );
}
