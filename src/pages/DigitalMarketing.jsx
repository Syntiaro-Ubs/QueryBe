import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import {
  ArrowRight,
  Megaphone,
  TrendingUp,
  ShieldCheck,
  Users,
  Clock4,
  Sparkles,
  BarChart3,
  Target,
  CheckCircle2,
  MousePointerClick,
  UserPlus
} from 'lucide-react';

const performanceAndLeads = [
  {
    icon: <MousePointerClick size={22} strokeWidth={1.5} className="text-brand-neon" />,
    badge: 'Performance Marketing',
    title: 'ROI-Driven Paid Campaigns',
    description:
      'Data-backed paid media across Google, Meta, LinkedIn, and developer ad networks focused on measurable conversions, lower acquisition cost, and stronger ROAS.',
    points: [
      'Search, display, and paid social campaign management',
      'Conversion tracking, attribution, and funnel analytics',
      'Retargeting sequences and continuous A/B creative testing'
    ]
  },
  {
    icon: <UserPlus size={22} strokeWidth={1.5} className="text-brand-neon" />,
    badge: 'Lead Generation',
    title: 'High-Intent Qualified Pipelines',
    description:
      'End-to-end B2B and B2C lead generation systems engineered to capture, qualify, and nurture real decision-makers ready to buy or book a call.',
    points: [
      'High-converting landing pages and lead capture forms',
      'CRM, email, and WhatsApp follow-up automation',
      'Audience segmentation and intent-based lead scoring'
    ]
  }
];

const marketingServices = [
  {
    icon: <Megaphone size={20} strokeWidth={1.5} className="text-brand-neon" />,
    title: 'Targeted Campaigns',
    description: 'Reach the right developer audience with listing promotions optimized for your niche and product category.'
  },
  {
    icon: <TrendingUp size={20} strokeWidth={1.5} className="text-brand-neon" />,
    title: 'Conversion Growth',
    description: 'Increase buyer engagement and checkout completions with tailored messaging, offers, and landing experiences.'
  },
  {
    icon: <ShieldCheck size={20} strokeWidth={1.5} className="text-brand-neon" />,
    title: 'Trust & Visibility',
    description: 'Amplify your credibility with verified listings, featured placement, and content that converts visitors into customers.'
  }
];

const benefits = [
  {
    icon: <Target size={18} className="text-brand-neon" />,
    title: 'Technical clarity',
    description: 'We frame your listing with features, performance benefits, and integration details that buyers actually care about.'
  },
  {
    icon: <Users size={18} className="text-brand-neon" />,
    title: 'Relevant distribution',
    description: 'Your campaigns reach developer audiences, newsletters, and partner spaces where code products are actively discovered.'
  },
  {
    icon: <BarChart3 size={18} className="text-brand-neon" />,
    title: 'Measured growth',
    description: 'We use live engagement and conversion signals to improve ROI instead of relying on generic reach.'
  }
];

const processSteps = [
  {
    step: '01',
    title: 'Audience + Asset Audit',
    description: 'We review your listing, product value, and target buyer profile to shape a focused growth plan.'
  },
  {
    step: '02',
    title: 'Campaign Activation',
    description: 'Your product is promoted through marketplace placements, email pushes, and community-facing distribution.'
  },
  {
    step: '03',
    title: 'Performance Tuning',
    description: 'We refine messaging, offers, and targeting based on conversion signals and buyer behavior.'
  },
  {
    step: '04',
    title: 'Long-Term Growth',
    description: 'Winning channels and narratives are repeated to build stronger seller visibility and repeat demand.'
  }
];

const executionPoints = [
  {
    icon: <Sparkles size={18} />,
    title: 'Developer-first copy',
    description: 'Position your product clearly with benefits, use cases, and technical details buyers trust.'
  },
  {
    icon: <Users size={18} />,
    title: 'Community amplification',
    description: 'Share your listings across targeted developer communities, newsletters, and partner channels.'
  },
  {
    icon: <Clock4 size={18} />,
    title: 'Rapid market feedback',
    description: 'Learn what converts fastest and iterate quickly with real buyer signals from the platform.'
  }
];

export default function DigitalMarketing() {
  return (
    <>
      <Seo
        title="Digital Marketing, Performance Marketing & Lead Generation"
        description="Grow your business and software sales with QueryBe digital marketing, performance marketing, and high-intent lead generation services."
        path="/digital-marketing"
        keywords="digital marketing, performance marketing, lead generation, B2B leads, paid ads, ROAS optimization, software product marketing"
      />
      <div className="pt-24 pb-20 grid-bg min-h-screen">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >                                                                                                                                                                                                                                                                                                                               
            <span className="inline-block px-4 py-1.5 rounded-full glass text-brand-neon text-[10px] font-mono font-medium uppercase tracking-[0.3em] mb-6">
              Growth Service
            </span>
            <h1 className="text-3xl md:text-5xl tracking-tighter text-white mb-6 leading-none">
              Digital Marketing for <span className="text-brand-neon italic font-light">Sellers</span>
            </h1>
            <p className="max-w-3xl mx-auto text-lg font-light text-gray-400 leading-relaxed mb-8">
              We run performance marketing campaigns and lead generation systems that drive qualified traffic, capture high-intent prospects, and turn ad spend into repeatable revenue.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="btn-primary group w-auto self-center sm:self-auto">
                Book a Strategy Call
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="btn-secondary w-auto self-center sm:self-auto">
                Explore Platform Services
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-14">
          {performanceAndLeads.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="glass rounded-[34px] border border-brand-neon/20 p-8 md:p-9 relative overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-44 h-44 bg-brand-neon/10 blur-[80px] rounded-full -z-10" />
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-brand-neon/10 border border-brand-neon/20">
                  {pillar.icon}
                </div>
                <span className="px-3.5 py-1 rounded-full bg-brand-neon/10 text-brand-neon text-[10px] font-mono uppercase tracking-[0.25em]">
                  {pillar.badge}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-display text-white mb-3 tracking-tight">
                {pillar.title}
              </h2>
              <p className="text-gray-400 font-light leading-relaxed mb-6">
                {pillar.description}
              </p>
              <ul className="space-y-3">
                {pillar.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-300 font-light">
                    <CheckCircle2 size={16} className="text-brand-neon shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {marketingServices.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="glass rounded-[30px] border border-white/10 p-7"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 mb-5">
                {item.icon}
              </div>
              <h3 className="text-2xl font-display text-white mb-3 tracking-tight">{item.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-[40px] border border-white/10 p-8 md:p-10 mb-14"
        >
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 items-start">
            <div>
              <span className="inline-block px-4 py-1 rounded-full bg-brand-neon/10 text-brand-neon text-[10px] font-mono uppercase tracking-[0.3em] mb-5">
                Why it works
              </span>
              <h2 className="text-2xl md:text-4xl text-white font-display tracking-tight leading-tight mb-6">
                Marketing designed for developer products.
              </h2>
              <p className="text-gray-400 leading-relaxed text-base mb-8">
                Most marketing fails because it does not speak the language of technical buyers. QueryBe helps you showcase the real value of your code with messaging, placement, and analytics tailored for the software economy.
              </p>
              <div className="space-y-4">
                {executionPoints.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="mt-1 text-brand-neon">{item.icon}</div>
                    <div>
                      <h3 className="text-white font-light">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5">
              {benefits.map((item, index) => (
                <div key={index} className="glass rounded-[26px] p-6 border border-white/10">
                  <div className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl text-white font-light mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <div className="mb-16">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-brand-neon/10 text-brand-neon text-[10px] font-mono uppercase tracking-[0.3em] mb-5">
              Process
            </span>
            <h2 className="text-2xl md:text-4xl text-white tracking-tight leading-tight mb-4">
              A simple path from listing to growth.
            </h2>
            <p className="max-w-2xl mx-auto text-gray-400 font-light leading-relaxed">
              The service is structured to keep the work clear, measurable, and easy to follow at every stage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className="glass rounded-[30px] p-7 border border-white/10 min-h-[220px]"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-brand-neon">Step</span>
                  <span className="text-4xl font-display text-white/10">{step.step}</span>
                </div>
                <h3 className="text-2xl text-white font-display mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-[40px] border border-white/10 p-10 md:p-12 relative overflow-hidden"
        >
          <div className="absolute inset-x-0 top-0 h-40 bg-brand-neon/10 blur-[100px] -z-10" />
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-neon/10 text-brand-neon text-[10px] font-mono uppercase tracking-[0.3em] mb-5">
              <CheckCircle2 size={12} />
              Ready to launch
            </span>
            <h2 className="text-3xl md:text-4xl text-white mb-5 tracking-tight leading-tight">
              Launch smarter campaigns with QueryBe.
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl leading-relaxed mb-8">
              Whether you are promoting a new template, framework, or app, our digital marketing service is designed to help developer products achieve measurable growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="btn-primary group w-auto self-start sm:self-auto">
                Book a Strategy Call
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <p className="text-gray-500 text-sm leading-relaxed self-center">
                Need help getting your listing market-ready? We will help turn your code into a stronger buyer offer.
              </p>
            </div>
          </div>
        </motion.div>
        </section>
      </div>
    </>
  );
}
