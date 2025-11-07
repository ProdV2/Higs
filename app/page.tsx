"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import productsData from "@/data/products.json";
import { Product } from "@/types/product";

const products = productsData as Product[];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        title="Higs"
        subtitle="Premium hemp pre-rolls for modern calm."
        ctaText="Shop Higs"
        ctaLink="/shop"
      />

      {/* Featured Products Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-semibold mb-4">
              Our Collection
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Three distinct experiences. One refined ritual.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.slug} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Product Feature Sections */}
      <section className="bg-paper py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {/* Classic */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div
                className="w-16 h-1 mx-auto mb-6"
                style={{ backgroundColor: products[0].color }}
              />
              <h3 className="font-display text-2xl font-semibold mb-3">
                Higs Classic
              </h3>
              <p className="text-muted">The original ritual.</p>
            </motion.div>

            {/* Infused */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div
                className="w-16 h-1 mx-auto mb-6"
                style={{ backgroundColor: products[1].color }}
              />
              <h3 className="font-display text-2xl font-semibold mb-3">
                Higs Infused
              </h3>
              <p className="text-muted">Subtle aromatics. Natural finish.</p>
            </motion.div>

            {/* NIC+ */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center"
            >
              <div
                className="w-16 h-1 mx-auto mb-6"
                style={{ backgroundColor: products[2].accentColor }}
              />
              <h3 className="font-display text-2xl font-semibold mb-3">
                Higs NIC<span style={{ color: products[2].accentColor }}>+</span>
              </h3>
              <p className="text-muted">The familiar ritual, refined.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Editorial Block */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-3xl md:text-5xl font-light leading-relaxed"
          >
            "Matte texture. Even burn. Quiet moments."
          </motion.blockquote>
        </div>
      </section>
    </>
  );
}
