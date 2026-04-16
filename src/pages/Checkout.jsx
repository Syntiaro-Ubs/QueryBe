import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Seo from '../components/Seo';
import { 
  ShieldCheck, 
  CreditCard, 
  Lock, 
  ArrowLeft, 
  CheckCircle2, 
  Download,
  Mail,
  Zap,
  Smartphone,
  QrCode,
  AlertCircle
} from 'lucide-react';

// Validation Schemas
const billingSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  company: z.string().optional(),
});

const cardSchema = z.object({
  cardNumber: z.string().regex(/^\d{4} \d{4} \d{4} \d{4}$/, 'Invalid card number (XXXX XXXX XXXX XXXX)'),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Invalid expiry date (MM/YY)'),
  cvc: z.string().regex(/^\d{3}$/, 'Invalid CVC (3 digits)'),
});

const upiSchema = z.object({
  upiId: z.string().regex(/^[\w.-]+@[\w.-]+$/, 'Invalid UPI ID (e.g. user@upi)'),
});

// Mock data matching Marketplace listings
const listings = [
  { id: 1, title: "Modern E-commerce Starter", price: "$49", image: new URL('../assets/ecommerce-code.svg', import.meta.url).href },
  { id: 2, title: "SaaS Dashboard Template", price: "$79", image: new URL('../assets/dashboard-code.svg', import.meta.url).href },
  { id: 3, title: "AI Image Generator Script", price: "$129", image: new URL('../assets/ai-code.svg', import.meta.url).href },
  { id: 4, title: "Crypto Wallet Mobile App", price: "$199", image: new URL('../assets/crypto-code.svg', import.meta.url).href },
  { id: 5, title: "Real Estate Listing Portal", price: "$89", image: new URL('../assets/dashboard-code.svg', import.meta.url).href },
  { id: 6, title: "Social Media Automation Bot", price: "$39", image: new URL('../assets/ai-code.svg', import.meta.url).href },
  { id: 7, title: "Python Web Scraper Pro", price: "$29", image: new URL('../assets/ecommerce-code.svg', import.meta.url).href },
  { id: 8, title: "NFT Marketplace Boilerplate", price: "$149", image: new URL('../assets/crypto-code.svg', import.meta.url).href },
];

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const productId = searchParams.get('id');
  
  const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Success
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const product = listings.find(l => l.id === Number(productId)) || listings[0];

  // Form Hooks
  const billingForm = useForm({
    resolver: zodResolver(billingSchema),
  });

  const cardForm = useForm({
    resolver: zodResolver(cardSchema),
  });

  const upiForm = useForm({
    resolver: zodResolver(upiSchema),
  });

  const onBillingSubmit = (data) => {
    console.log('Billing data:', data);
    setStep(2);
  };

  const onPaymentSubmit = async (data) => {
    console.log('Payment data:', data);
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setStep(3);
  };

  return (
    <>
      <Seo
        title="Checkout"
        description="Complete your QueryBe purchase securely with encrypted checkout for verified source code and digital products."
        path="/checkout"
        robots="noindex, nofollow"
      />
      <div className="pt-24 pb-20 grid-bg min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors mb-12 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Marketplace
        </button>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column: Checkout Steps */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass rounded-[32px] p-8 md:p-12 border border-white/10"
                >
                  <h2 className="text-2xl font-display text-white mb-8 tracking-tighter">Billing Details</h2>
                  <form onSubmit={billingForm.handleSubmit(onBillingSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                        <input 
                          {...billingForm.register('fullName')}
                          type="text" 
                          className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white ${billingForm.formState.errors.fullName ? 'ring-2 ring-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                          placeholder="John Doe" 
                        />
                        {billingForm.formState.errors.fullName && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {billingForm.formState.errors.fullName.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
                        <input 
                          {...billingForm.register('email')}
                          type="email" 
                          className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white ${billingForm.formState.errors.email ? 'ring-2 ring-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                          placeholder="john@example.com" 
                        />
                        {billingForm.formState.errors.email && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {billingForm.formState.errors.email.message}</p>}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 ml-1">Company (Optional)</label>
                      <input 
                        {...billingForm.register('company')}
                        type="text" 
                        className="w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 focus:ring-brand-yellow/30 text-white" 
                        placeholder="QueryBe Inc." 
                      />
                    </div>
                    <div className="flex justify-center">
                      <button 
                        type="submit"
                        className="btn-primary mt-8"
                      >
                        Continue to Payment
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass rounded-[32px] p-8 md:p-12 border border-white/10"
                >
                  <h2 className="text-2xl font-display text-white mb-8 tracking-tighter">Payment Method</h2>
                  
                  {/* Method Selector */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <button 
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === 'card' ? 'border-brand-yellow bg-brand-yellow/5' : 'border-white/5 bg-white/5 hover:border-white/20'}`}
                    >
                      <CreditCard className={paymentMethod === 'card' ? 'text-brand-yellow' : 'text-gray-500'} />
                      <span className={`text-[10px] font-mono uppercase tracking-widest ${paymentMethod === 'card' ? 'text-white' : 'text-gray-500'}`}>Card</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${paymentMethod === 'upi' ? 'border-brand-yellow bg-brand-yellow/5' : 'border-white/5 bg-white/5 hover:border-white/20'}`}
                    >
                      <Smartphone className={paymentMethod === 'upi' ? 'text-brand-yellow' : 'text-gray-500'} />
                      <span className={`text-[10px] font-mono uppercase tracking-widest ${paymentMethod === 'upi' ? 'text-white' : 'text-gray-500'}`}>UPI</span>
                    </button>
                  </div>

                  <form 
                    onSubmit={paymentMethod === 'card' ? cardForm.handleSubmit(onPaymentSubmit) : upiForm.handleSubmit(onPaymentSubmit)} 
                    className="space-y-6"
                  >
                    {paymentMethod === 'card' ? (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 ml-1">Card Number</label>
                          <div className="relative">
                            <input 
                              {...cardForm.register('cardNumber')}
                              type="text" 
                              className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white ${cardForm.formState.errors.cardNumber ? 'ring-2 ring-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                              placeholder="1234 5678 1234 5678" 
                            />
                            <Lock className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                          </div>
                          {cardForm.formState.errors.cardNumber && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {cardForm.formState.errors.cardNumber.message}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 ml-1">Expiry Date</label>
                            <input 
                              {...cardForm.register('expiryDate')}
                              type="text" 
                              className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white ${cardForm.formState.errors.expiryDate ? 'ring-2 ring-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                              placeholder="MM / YY" 
                            />
                            {cardForm.formState.errors.expiryDate && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {cardForm.formState.errors.expiryDate.message}</p>}
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 ml-1">CVC</label>
                            <input 
                              {...cardForm.register('cvc')}
                              type="text" 
                              className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white ${cardForm.formState.errors.cvc ? 'ring-2 ring-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                              placeholder="***" 
                            />
                            {cardForm.formState.errors.cvc && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {cardForm.formState.errors.cvc.message}</p>}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 ml-1">Enter UPI ID</label>
                          <div className="relative">
                            <input 
                              {...upiForm.register('upiId')}
                              type="text" 
                              className={`w-full px-6 py-4 glass rounded-xl text-sm font-light focus:outline-none focus:ring-2 transition-all text-white ${upiForm.formState.errors.upiId ? 'ring-2 ring-red-500/50' : 'focus:ring-brand-yellow/30'}`} 
                              placeholder="username@upi" 
                            />
                            <Smartphone className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                          </div>
                          {upiForm.formState.errors.upiId && <p className="text-[10px] text-red-400 font-mono mt-1 ml-1 flex items-center gap-1"><AlertCircle size={10} /> {upiForm.formState.errors.upiId.message}</p>}
                        </div>
                        <div className="flex items-center gap-4 p-4 glass rounded-2xl border border-white/5">
                          <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center shrink-0">
                            <QrCode className="text-brand-black" size={40} />
                          </div>
                          <div>
                            <p className="text-white text-xs font-medium">Scan QR Code</p>
                            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Pay using any UPI app</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex justify-center">
                      <button 
                        type="submit"
                        disabled={isProcessing}
                        className="btn-primary mt-8 disabled:opacity-50"
                      >
                        {isProcessing ? (
                          <div className="w-5 h-5 border-2 border-brand-black border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <>Complete Purchase <Zap size={16} strokeWidth={2.5} /></>
                        )}
                      </button>
                    </div>
                    <p className="text-center text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      Your payment is encrypted and secure.
                    </p>
                  </form>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass rounded-[32px] p-8 md:p-16 border border-white/10 text-center"
                >
                  <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_40px_rgba(34,197,94,0.2)]">
                    <CheckCircle2 size={48} className="text-green-500" />
                  </div>
                  <h2 className="text-3xl font-display text-white mb-6 tracking-tighter">Purchase Successful!</h2>
                  <p className="text-gray-400 font-light text-lg mb-12 max-w-md mx-auto leading-relaxed">
                    Thank you for your purchase. A confirmation email with the download link has been sent to your inbox.
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-6 max-w-lg mx-auto">
                    <button className="btn-primary">
                      <Download size={16} /> Download Files
                    </button>
                    <Link to="/marketplace" className="btn-secondary">
                      Back to Market
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass rounded-[32px] p-8 border border-white/10 sticky top-24">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-brand-yellow mb-8">Order Summary</h3>
              
              <div className="flex gap-4 mb-8">
                <div className="w-20 h-20 rounded-xl overflow-hidden glass shrink-0">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="text-white font-display font-light leading-tight mb-2">{product.title}</h4>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Standard License</p>
                </div>
              </div>

              <div className="space-y-4 border-t border-white/5 pt-6 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-light">Subtotal</span>
                  <span className="text-white font-mono">{product.price}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400 font-light">Platform Fee</span>
                  <span className="text-white font-mono">$0.00</span>
                </div>
                <div className="flex justify-between text-lg pt-4 border-t border-white/5">
                  <span className="text-white font-display">Total</span>
                  <span className="text-brand-yellow font-mono font-bold">{product.price}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-brand-yellow" />
                  Secure Checkout
                </div>
                <div className="flex items-center gap-3 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                  <Mail size={14} className="text-brand-yellow" />
                  Instant Email Delivery
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
