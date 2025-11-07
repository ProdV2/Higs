"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import Link from "next/link";

// Mock journal entries - in production, these would come from a CMS
const journalEntries = [
  {
    slug: "the-ritual-of-calm",
    title: "The Ritual of Calm",
    excerpt:
      "How small, intentional moments can transform your day. Exploring the art of mindful presence.",
    date: "2025-11-01",
    readTime: "3 min read",
    category: "Lifestyle",
  },
  {
    slug: "matte-matters",
    title: "Matte Matters",
    excerpt:
      "Why we chose matte finishes for every Higs product, and what it says about modern design.",
    date: "2025-10-28",
    readTime: "2 min read",
    category: "Design",
  },
  {
    slug: "hemp-redefined",
    title: "Hemp, Redefined",
    excerpt:
      "Understanding the difference between quality hemp flower and the mass-market alternative.",
    date: "2025-10-15",
    readTime: "4 min read",
    category: "Product",
  },
  {
    slug: "quiet-confidence",
    title: "Quiet Confidence",
    excerpt:
      "Embracing understated luxury in a world that demands attention. A philosophy on modern living.",
    date: "2025-10-08",
    readTime: "3 min read",
    category: "Philosophy",
  },
  {
    slug: "the-burn-test",
    title: "The Burn Test",
    excerpt:
      "What makes an even burn, and why it matters more than you think. Behind the scenes at Higs.",
    date: "2025-09-22",
    readTime: "2 min read",
    category: "Product",
  },
  {
    slug: "ritual-vs-routine",
    title: "Ritual vs. Routine",
    excerpt:
      "The subtle but significant difference between daily habits and intentional practices.",
    date: "2025-09-10",
    readTime: "3 min read",
    category: "Lifestyle",
  },
];

export default function JournalPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        title="Journal"
        subtitle="Stories, insights, and perspectives on modern calm."
        compact
      />

      {/* Journal Grid */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="subhead mb-4">Latest Entries</p>
            <p className="text-muted max-w-2xl">
              Thoughtful perspectives on design, ritual, and mindful living from
              the Higs team.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {journalEntries.map((entry, index) => (
              <motion.article
                key={entry.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/journal/${entry.slug}`} className="group block">
                  <div className="card h-full">
                    {/* Image Placeholder */}
                    <div className="aspect-video bg-gradient-to-br from-bg to-paper rounded-t-xl" />

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="subhead text-xs">{entry.category}</span>
                        <span className="text-muted text-xs">•</span>
                        <span className="text-muted text-xs">{entry.readTime}</span>
                      </div>

                      <h2 className="font-display text-2xl font-semibold mb-3 group-hover:text-muted transition-colors">
                        {entry.title}
                      </h2>

                      <p className="text-muted text-sm mb-4 line-clamp-3">
                        {entry.excerpt}
                      </p>

                      <time className="text-xs text-muted">
                        {new Date(entry.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-6 bg-paper">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl font-semibold mb-4">
              Stay Updated
            </h2>
            <p className="text-muted mb-6">
              Get new journal entries delivered to your inbox. No spam, just
              thoughtful content.
            </p>
            <Link href="/#newsletter" className="btn btn-primary">
              Subscribe to Journal
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
