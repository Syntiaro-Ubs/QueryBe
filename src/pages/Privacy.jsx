import { motion } from 'motion/react';
import Seo from '../components/Seo';

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Read the QueryBe privacy policy to understand how we collect, use, protect, and manage your data across our source code marketplace."
        path="/privacy"
        keywords="privacy policy, QueryBe privacy, data protection, marketplace privacy"
      />
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl tracking-tighter text-white mb-8">Privacy Policy</h1>
          <div className="prose prose-invert font-light text-gray-400 space-y-6">
            <p>Last updated: April 8, 2026</p>
            <section>
              <h2 className="text-xl text-white mt-8 mb-4 tracking-tight">1. Information We Collect</h2>
              <p>We collect information you provide directly to us when you create an account, make a purchase, or communicate with us. This may include your name, email address, and payment information.</p>
            </section>
            <section>
              <h2 className="text-xl text-white mt-8 mb-4 tracking-tight">2. How We Use Your Information</h2>
              <p>We use the information we collect to provide, maintain, and improve our services, to process transactions, and to communicate with you about your account and our marketplace.</p>
            </section>
            <section>
              <h2 className="text-xl text-white mt-8 mb-4 tracking-tight">3. Data Security</h2>
              <p>We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.</p>
            </section>
            <section>
              <h2 className="text-xl text-white mt-8 mb-4 tracking-tight">4. Sharing of Information</h2>
              <p>We do not share your personal information with third parties except as described in this policy or with your consent.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </>
  );
}
