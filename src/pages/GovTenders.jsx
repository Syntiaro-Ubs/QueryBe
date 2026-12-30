import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import {
  ArrowRight,
  TrainFront,
  Radio,
  Landmark,
  FileCheck2,
  ShieldCheck,
  Code2,
  Wrench,
  ClipboardCheck,
  Cpu,
  CheckCircle2
} from 'lucide-react';

const tenderSectors = [
  {
    icon: <TrainFront size={20} strokeWidth={1.5} className="text-brand-neon" />,
    title: 'Indian Railways & Transit',
    description:
      'Technical solutions for railway and transit tenders including operations portals, asset monitoring, telemetry dashboards, ticketing workflows, and maintenance systems.'
  },
  {
    icon: <Radio size={20} strokeWidth={1.5} className="text-brand-neon" />,
    title: 'BSNL & Telecom PSUs',
    description:
      'Software and integration delivery for telecom tenders such as network monitoring tools, OSS/BSS workflows, subscriber portals, field-ops apps, and automated reporting.'
  },
  {
    icon: <Landmark size={20} strokeWidth={1.5} className="text-brand-neon" />,
    title: 'Government & PSU IT',
    description:
      'End-to-end technical execution for central, state, and GeM tenders covering citizen service portals, ERP modules, cloud deployments, and secure enterprise APIs.'
  }
];

const capabilities = [
  {
    icon: <FileCheck2 size={18} className="text-brand-neon" />,
    title: 'Technical Bid Documentation',
    description:
      'Structured RFP/RFQ compliance matrices, solution architecture diagrams, bill of materials, and milestone plans ready for technical evaluation.'
  },
  {
    icon: <Code2 size={18} className="text-brand-neon" />,
    title: 'Custom Engineering & Integration',
    description:
      'Production-grade web apps, APIs, dashboards, data pipelines, and legacy-system integrations built strictly to tender specifications.'
  },
  {
    icon: <Wrench size={18} className="text-brand-neon" />,
    title: 'Post-Award Support & AMC',
    description:
      'On-time handover, user training, security audits, SLA-backed maintenance, and annual maintenance contract (AMC) support.'
  }
];

const compliancePoints = [
  {
    icon: <ClipboardCheck size={18} />,
    title: 'RFP & Eligibility Alignment',
    description:
      'We break down scope of work, technical clauses, and acceptance criteria to ensure every deliverable matches tender requirements.'
  },
  {
    icon: <ShieldCheck size={18} />,
    title: 'Security & SLA Readiness',
    description:
      'Role-based access, audit logs, encrypted data handling, and uptime-focused architectures built for public sector scrutiny.'
  },
  {
    icon: <Cpu size={18} />,
    title: 'Scalable Technical Delivery',
    description:
      'Modern, maintainable stacks engineered for reliable rollout across departments, zones, and distributed field teams.'
  }
];

const processSteps = [
  {
    step: '01',
    title: 'Tender & RFP Analysis',
    description:
      'Review tender notices (GeM, CPPP, Railway, BSNL, and state portals) to map technical scope, timelines, and compliance terms.'
  },
  {
    step: '02',
    title: 'Technical Bid & Design',
    description:
      'Prepare detailed architecture proposals, compliance sheets, implementation roadmaps, and resource estimates.'
  },
  {
    step: '03',
    title: 'Build & QA Validation',
    description:
      'Develop, integrate, and test the software solution against defined acceptance criteria and security standards.'
  },
  {
    step: '04',
    title: 'Deployment & AMC',
    description:
      'Roll out in production with documentation, operator training, SLA monitoring, and ongoing technical support.'
  }
];

export default function GovTenders() {
  return (
    <>
      <Seo
        title="Technical Government Project Tenders"
        description="QueryBe executes technical government and PSU project tenders including Indian Railways, BSNL, GeM, and enterprise IT tenders — from technical bidding to delivery and AMC."
        path="/gov-tenders"
        keywords="government technical tenders, railway IT tender, BSNL tender, PSU software projects, GeM technical bid, government project development"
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
                Public Sector &amp; PSU
              </span>
              <h1 className="text-3xl md:text-5xl tracking-tighter text-white mb-6 leading-none">
                Technical Gov Project <span className="text-brand-neon italic font-light">Tenders</span>
              </h1>
              <p className="max-w-3xl mx-auto text-lg font-light text-gray-400 leading-relaxed mb-8">
                We take on technical government and PSU project tenders — including Indian Railways, BSNL, and public-sector IT contracts — handling everything from technical bid preparation to deployment and ongoing support.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/contact" className="btn-primary group w-auto self-center sm:self-auto">
                  Discuss a Tender
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/services" className="btn-secondary w-auto self-center sm:self-auto">
                  Explore Services
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {tenderSectors.map((sector, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                className="glass rounded-[30px] border border-white/10 p-7"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 mb-5">
                  {sector.icon}
                </div>
                <h3 className="text-2xl font-display text-white mb-3 tracking-tight">{sector.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed">{sector.description}</p>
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
                  Why QueryBe
                </span>
                <h2 className="text-2xl md:text-4xl text-white font-display tracking-tight leading-tight mb-6">
                  Built for tender compliance and reliable execution.
                </h2>
                <p className="text-gray-400 leading-relaxed text-base mb-8">
                  Government and PSU tenders demand precision, strict documentation, and dependable engineering. Our team partners with bidders, system integrators, and departments to deliver compliant technical solutions on schedule.
                </p>
                <div className="space-y-4">
                  {compliancePoints.map((item, index) => (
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
                {capabilities.map((item, index) => (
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
                Workflow
              </span>
              <h2 className="text-2xl md:text-4xl text-white tracking-tight leading-tight mb-4">
                From tender notice to production handover.
              </h2>
              <p className="max-w-2xl mx-auto text-gray-400 font-light leading-relaxed">
                A transparent, milestone-driven process tailored for technical government contracts.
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
                Partner with us
              </span>
              <h2 className="text-3xl md:text-4xl text-white mb-5 tracking-tight leading-tight">
                Have a Railway, BSNL, or government technical tender?
              </h2>
              <p className="text-gray-400 text-lg max-w-3xl leading-relaxed mb-8">
                Share the tender ID or scope of work with our team. We will evaluate technical feasibility, assist with bid documentation, and execute delivery end to end.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-primary group w-auto self-start sm:self-auto">
                  Submit Tender Inquiry
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <p className="text-gray-500 text-sm leading-relaxed self-center">
                  Available for direct execution, consortium bids, and technical subcontracting.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </>
  );
}
