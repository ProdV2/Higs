"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/shop/${product.slug}`}>
        <div className="card overflow-hidden">
          {/* Accent Bar */}
          <div
            className="accent-bar"
            style={{ backgroundColor: product.color }}
          />

          {/* Product Image */}
          <div className="relative aspect-square bg-gradient-to-br from-bg to-paper p-8">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Placeholder for product image */}
              <div
                className="w-48 h-64 rounded-lg shadow-elev2"
                style={{
                  backgroundColor: product.color,
                  opacity: 0.2,
                }}
              />
              {/* In production, replace with actual image */}
              {/* <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain"
              /> */}
            </div>
          </div>

          {/* Product Info */}
          <div className="p-6">
            <h3 className="font-display text-2xl font-semibold mb-2">
              {product.name}
              {product.accentColor && (
                <span
                  className="ml-2 font-bold"
                  style={{ color: product.accentColor }}
                >
                  +
                </span>
              )}
            </h3>

            <p className="subhead mb-3">{product.tagline}</p>

            <p className="text-muted text-sm mb-4 line-clamp-2">
              {product.description}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-2xl font-display font-semibold">
                ${product.price}
              </span>
              <span className="text-sm text-muted">
                {product.packCount} per pack
              </span>
            </div>

            {product.nicotine && (
              <div className="mt-4 text-xs text-muted flex items-center gap-1">
                <span className="text-nicPlus">⚠️</span>
                <span>21+ only</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
