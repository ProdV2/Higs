"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { notFound } from "next/navigation";
import Link from "next/link";
import AccentBar from "@/components/AccentBar";
import Notice from "@/components/Notice";
import AgeGate from "@/components/AgeGate";
import productsData from "@/data/products.json";
import { CONFIG } from "@/lib/config";
import { Product } from "@/types/product";

const products = productsData as Product[];

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const foundProduct = products.find((p) => p.slug === params.slug);
    if (foundProduct) {
      setProduct(foundProduct as Product);
    }
  }, [params.slug]);

  if (!product) {
    return notFound();
  }

  const shouldShowAgeGate = product.nicotine && CONFIG.nicPlusAgeGate;

  return (
    <>
      {/* Age Gate for NIC+ products */}
      {shouldShowAgeGate && <AgeGate />}

      {/* Product Hero */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-br from-bg to-paper">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square bg-paper rounded-2xl shadow-elev2 p-12 flex items-center justify-center">
                {/* Placeholder for product image */}
                <div
                  className="w-64 h-80 rounded-lg shadow-elev2"
                  style={{
                    backgroundColor: product.color,
                    opacity: 0.3,
                  }}
                />
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <AccentBar color={product.accentColor || product.color} className="mb-6" />

              <p className="subhead mb-3">{product.tagline}</p>

              <h1 className="font-display text-5xl md:text-6xl font-semibold mb-6">
                {product.name}
                {product.accentColor && (
                  <span className="ml-2" style={{ color: product.accentColor }}>
                    +
                  </span>
                )}
              </h1>

              <p className="text-lg text-muted mb-8 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-baseline gap-4 mb-8">
                <span className="font-display text-5xl font-semibold">
                  ${product.price}
                </span>
                <span className="text-muted">
                  {product.packCount} pre-rolls per pack
                </span>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="subhead mb-4">Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-muted mt-1">•</span>
                      <span className="text-muted">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <button className="btn btn-primary w-full md:w-auto mb-6">
                Add to Cart — ${product.price}
              </button>

              {/* Disclaimer */}
              <Notice type={product.nicotine ? "warning" : "default"}>
                {product.disclaimer}
              </Notice>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-24 px-6 bg-paper">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8 text-center">
              The Higs Difference
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  Premium Materials
                </h3>
                <p className="text-muted leading-relaxed">
                  Every Higs pre-roll is crafted with premium hemp flower,
                  carefully selected for quality, consistency, and experience.
                </p>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  Expert Rolling
                </h3>
                <p className="text-muted leading-relaxed">
                  Our precise rolling technique ensures an even burn from start to
                  finish, delivering a consistent ritual every time.
                </p>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  Refined Design
                </h3>
                <p className="text-muted leading-relaxed">
                  Matte finish packaging and understated branding reflect our
                  commitment to modern minimalism and quiet sophistication.
                </p>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  Quality Assured
                </h3>
                <p className="text-muted leading-relaxed">
                  All Higs products are hemp-derived and compliant with U.S. Farm
                  Bill regulations, ensuring peace of mind with every purchase.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              Explore the Collection
            </h2>
            <p className="text-muted">
              Discover other Higs experiences
            </p>
          </motion.div>

          <div className="flex justify-center gap-6">
            {products
              .filter((p) => p.slug !== product.slug)
              .slice(0, 2)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.slug}
                  href={`/shop/${relatedProduct.slug}`}
                  className="group"
                >
                  <div className="card p-6 max-w-xs">
                    <AccentBar
                      color={relatedProduct.accentColor || relatedProduct.color}
                      className="mb-4"
                    />
                    <h3 className="font-display text-xl font-semibold mb-2">
                      {relatedProduct.name}
                    </h3>
                    <p className="text-muted text-sm mb-4">
                      {relatedProduct.tagline}
                    </p>
                    <span className="text-sm font-medium group-hover:text-muted transition-colors">
                      View Details →
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
