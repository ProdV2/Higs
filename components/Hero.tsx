"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
  compact?: boolean;
}

export default function Hero({
  title,
  subtitle,
  ctaText = "Shop Higs",
  ctaLink = "/shop",
  backgroundImage,
  compact = false,
}: HeroProps) {
  return (
    <section
      className={`relative ${
        compact ? "h-[50vh] min-h-[400px]" : "h-screen min-h-[600px]"
      } flex items-center justify-center overflow-hidden`}
      style={{
        backgroundImage: backgroundImage
          ? `url(${backgroundImage})`
          : "linear-gradient(135deg, var(--bg) 0%, var(--paper) 100%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for better text readability */}
      {backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40" />
      )}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`font-display font-semibold tracking-tight mb-6 ${
            compact ? "text-5xl md:text-6xl" : "text-6xl md:text-8xl"
          } ${backgroundImage ? "text-white" : "text-ink"}`}
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`text-lg md:text-xl mb-8 ${
            backgroundImage ? "text-white/90" : "text-muted"
          } max-w-2xl mx-auto`}
        >
          {subtitle}
        </motion.p>

        {ctaText && ctaLink && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link
              href={ctaLink}
              className={`btn ${
                backgroundImage ? "btn-primary" : "btn-secondary"
              } inline-block`}
            >
              {ctaText}
            </Link>
          </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      {!compact && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={`w-6 h-10 border-2 ${
              backgroundImage ? "border-white/50" : "border-ink/30"
            } rounded-full flex items-start justify-center p-2`}
          >
            <div
              className={`w-1 h-3 ${
                backgroundImage ? "bg-white/50" : "bg-ink/30"
              } rounded-full`}
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
