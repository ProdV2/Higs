"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import productsData from "@/data/products.json";
import { Product } from "@/types/product";

const products = productsData as Product[];

export default function ShopPage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        title="Shop"
        subtitle="Three distinct experiences. One refined ritual."
        compact
      />

      {/* Products Grid */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="subhead mb-4">Our Collection</p>
            <p className="text-muted max-w-2xl">
              Each Higs product is crafted from premium hemp flower, designed for
              slow, even burn, and packaged with care. Choose the experience that
              fits your ritual.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.slug} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-paper py-16 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
              What makes Higs different?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div>
                <h3 className="font-display text-xl font-semibold mb-2">
                  Premium Hemp
                </h3>
                <p className="text-muted text-sm">
                  Carefully selected hemp flower for consistent quality and burn.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold mb-2">
                  Matte Finish
                </h3>
                <p className="text-muted text-sm">
                  Understated design with matte texture paper for a refined feel.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold mb-2">
                  Even Burn
                </h3>
                <p className="text-muted text-sm">
                  Expert rolling ensures a slow, consistent experience every time.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
