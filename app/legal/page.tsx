"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import Notice from "@/components/Notice";

export default function LegalPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        title="Legal"
        subtitle="Terms, disclaimers, and regulatory information."
        compact
      />

      {/* Legal Content */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
          >
            {/* Hemp Products Disclaimer */}
            <div>
              <h2 className="font-display text-3xl font-semibold mb-6">
                Hemp Products (Classic & Infused)
              </h2>

              <div className="space-y-4">
                <Notice type="default">
                  <strong>Hemp-derived.</strong> All Higs Classic and Higs Infused
                  products are derived from hemp and contain less than 0.3% THC,
                  making them compliant with the 2018 U.S. Farm Bill.
                </Notice>

                <p className="text-muted leading-relaxed">
                  These statements have not been evaluated by the Food and Drug
                  Administration. Higs products are not intended to diagnose,
                  treat, cure, or prevent any disease or medical condition.
                </p>

                <p className="text-muted leading-relaxed">
                  While hemp-derived products are federally legal under the 2018
                  Farm Bill, some states have additional restrictions. It is the
                  customer's responsibility to ensure compliance with local laws.
                </p>

                <p className="text-muted leading-relaxed">
                  Higs products may cause drowsiness or impairment. Do not drive or
                  operate heavy machinery after use. Keep out of reach of children
                  and pets.
                </p>
              </div>
            </div>

            {/* NIC+ Disclaimer */}
            <div>
              <h2 className="font-display text-3xl font-semibold mb-6">
                Higs NIC+ (Nicotine Products)
              </h2>

              <div className="space-y-4">
                <Notice type="warning">
                  <strong>⚠️ WARNING:</strong> This product contains nicotine.
                  Nicotine is an addictive chemical.
                </Notice>

                <p className="text-muted leading-relaxed">
                  <strong>Age Restriction:</strong> Higs NIC+ is intended for
                  adults 21 years of age or older. By purchasing this product, you
                  certify that you are of legal age to purchase tobacco products in
                  your jurisdiction.
                </p>

                <p className="text-muted leading-relaxed">
                  <strong>Health Warning:</strong> Nicotine is highly addictive and
                  may cause serious health effects, including increased heart rate,
                  blood pressure, and risk of heart attack. If you are pregnant,
                  nursing, have a heart condition, or are sensitive to nicotine,
                  consult a physician before use.
                </p>

                <p className="text-muted leading-relaxed">
                  <strong>Not a Smoking Cessation Product:</strong> Higs NIC+ is
                  not intended as a smoking cessation device and has not been
                  evaluated by the FDA for that purpose.
                </p>
              </div>
            </div>

            {/* General Terms */}
            <div>
              <h2 className="font-display text-3xl font-semibold mb-6">
                General Terms
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">
                    Product Information
                  </h3>
                  <p className="text-muted leading-relaxed">
                    While we strive to ensure accuracy, product packaging and
                    materials may contain additional or different information than
                    what is displayed on our website. We recommend reading all
                    product labels and warnings before use.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">
                    Returns & Refunds
                  </h3>
                  <p className="text-muted leading-relaxed">
                    Due to the nature of our products, we cannot accept returns
                    once a package has been opened. If you receive a damaged or
                    defective product, please contact us within 7 days of receipt
                    for a replacement.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">
                    Shipping Restrictions
                  </h3>
                  <p className="text-muted leading-relaxed">
                    We ship to all 50 U.S. states where our products are legal.
                    Some states may have additional restrictions on hemp or
                    nicotine products. It is the customer's responsibility to verify
                    legality in their jurisdiction.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold mb-3">
                    Limitation of Liability
                  </h3>
                  <p className="text-muted leading-relaxed">
                    Higs and its affiliates shall not be liable for any direct,
                    indirect, incidental, special, or consequential damages arising
                    from the use of our products. Use of Higs products constitutes
                    acceptance of these terms.
                  </p>
                </div>
              </div>
            </div>

            {/* Privacy & Data */}
            <div>
              <h2 className="font-display text-3xl font-semibold mb-6">
                Privacy & Data
              </h2>

              <div className="space-y-4">
                <p className="text-muted leading-relaxed">
                  We collect minimal personal information necessary to process
                  orders and provide customer support. We do not sell or share your
                  data with third parties for marketing purposes.
                </p>

                <p className="text-muted leading-relaxed">
                  By subscribing to our newsletter, you consent to receive
                  marketing emails. You may unsubscribe at any time.
                </p>

                <p className="text-muted leading-relaxed">
                  For questions regarding our privacy practices, please contact{" "}
                  <a
                    href="mailto:hello@higs.co"
                    className="underline hover:text-ink"
                  >
                    hello@higs.co
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="pt-8 border-t border-ink/10">
              <p className="text-muted text-sm">
                <strong>Last Updated:</strong> November 7, 2025
              </p>
              <p className="text-muted text-sm mt-4">
                For legal inquiries or questions, please contact{" "}
                <a
                  href="mailto:legal@higs.co"
                  className="underline hover:text-ink"
                >
                  legal@higs.co
                </a>
                .
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
