import { motion } from 'motion/react';
import Seo from '../components/Seo';

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms and Conditions"
        description="Read the QueryBe terms and conditions covering marketplace usage, seller responsibilities, licensing, and limitations of liability."
        path="/terms"
        keywords="terms and conditions, marketplace terms, software licensing terms, QueryBe terms"
      />
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl tracking-tighter text-white mb-8">Terms and Conditions</h1>
          <div className="prose prose-invert font-light text-gray-400 space-y-6">
            <p>Last updated: April 8, 2026</p>
            <section>
              <h2 className="text-xl text-white mt-8 mb-4 tracking-tight">1. Acceptance of Terms</h2>
              <p>By accessing or using the QueryBe marketplace, you agree to be bound by these Terms and Conditions and all applicable laws and regulations.</p>
            </section>
            <section>
              <h2 className="text-xl text-white mt-8 mb-4 tracking-tight">2. Marketplace Rules</h2>
              <p>Sellers are responsible for the quality and legality of the source code they list. Buyers are responsible for reviewing the code and understanding the license terms before purchase.</p>
            </section>
            <section>
              <h2 className="text-xl text-white mt-8 mb-4 tracking-tight">3. Intellectual Property</h2>
              <p>All source code listed on the marketplace remains the property of the seller until a license is purchased by a buyer. QueryBe does not claim ownership of any code listed by users.</p>
            </section>
            <section>
              <h2 className="text-xl text-white mt-8 mb-4 tracking-tight">4. Limitation of Liability</h2>
              <p>QueryBe is not liable for any damages arising from the use of source code purchased through the marketplace. All code is provided "as is" without warranty of any kind.</p>
            </section>
          </div>
        </motion.div>
      </div>
    </>
  );
}
