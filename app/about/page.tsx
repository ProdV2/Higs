"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        title="The ritual, redefined."
        subtitle="Premium hemp pre-rolls designed for modern calm."
        compact
      />

      {/* Story Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg max-w-none"
          >
            <h2 className="font-display text-4xl font-semibold mb-8">
              Our Story
            </h2>

            <p className="text-muted leading-relaxed mb-6">
              Higs began with a simple observation: the ritual of smoking had
              become cluttered with unnecessary complexity. We saw an opportunity
              to refine the experience—stripping away the excess and focusing on
              what truly matters: quality, consistency, and calm.
            </p>

            <p className="text-muted leading-relaxed mb-6">
              Every Higs pre-roll is crafted from premium hemp flower, carefully
              selected and expertly rolled for an even burn. We believe in
              understated design, matte finishes, and the quiet confidence of a
              product that speaks for itself.
            </p>

            <p className="text-muted leading-relaxed">
              This is hemp, redefined. This is the ritual, elevated. This is Higs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 bg-paper">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-semibold mb-4">
              What We Believe
            </h2>
            <p className="text-muted text-lg">
              Our values guide everything we create.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-ink/5 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">✦</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">
                Quality First
              </h3>
              <p className="text-muted">
                Premium hemp flower, carefully selected for consistency and
                experience. No compromises.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-ink/5 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">◆</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">
                Refined Design
              </h3>
              <p className="text-muted">
                Matte textures, understated branding, and modern minimalism in
                every detail.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-ink/5 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">●</span>
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3">
                Mindful Living
              </h3>
              <p className="text-muted">
                Supporting a lifestyle of calm, presence, and intentional moments
                throughout the day.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-display text-4xl font-semibold mb-6">
              Our Commitment
            </h2>

            <p className="text-muted text-lg leading-relaxed mb-8">
              Every Higs product is hemp-derived and compliant with U.S. Farm Bill
              regulations. We're committed to transparency, quality, and creating
              products that enhance your daily ritual—without the complexity.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <div className="px-6 py-3 bg-paper rounded-lg">
                <p className="text-sm text-muted">Hemp-Derived</p>
              </div>
              <div className="px-6 py-3 bg-paper rounded-lg">
                <p className="text-sm text-muted">THC-Free</p>
              </div>
              <div className="px-6 py-3 bg-paper rounded-lg">
                <p className="text-sm text-muted">Farm Bill Compliant</p>
              </div>
              <div className="px-6 py-3 bg-paper rounded-lg">
                <p className="text-sm text-muted">Premium Quality</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
