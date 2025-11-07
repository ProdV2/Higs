"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/Hero";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQItem[] = [
  {
    category: "Product",
    question: "What is Higs?",
    answer:
      "Higs is a premium hemp pre-roll brand focused on quality, design, and modern minimalism. We offer three product lines: Classic, Infused, and NIC+, each crafted from premium hemp flower for a consistent, refined experience.",
  },
  {
    category: "Product",
    question: "What's the difference between Classic, Infused, and NIC+?",
    answer:
      "Classic is our original hemp pre-roll with a slow, even burn. Infused features botanical terpene infusions for enhanced aromatics. NIC+ is a hemp-based pre-roll with nicotine infusion for those seeking a familiar ritual. All contain 16 pre-rolls per pack.",
  },
  {
    category: "Product",
    question: "Do Higs products contain THC?",
    answer:
      "No. All Higs hemp products (Classic and Infused) are THC-free and compliant with U.S. Farm Bill regulations. They contain less than 0.3% THC, making them legal at the federal level.",
  },
  {
    category: "Product",
    question: "Does Higs NIC+ contain nicotine?",
    answer:
      "Yes. Higs NIC+ contains nicotine. Nicotine is an addictive chemical. This product is for adults 21+ only and is intended for those transitioning from traditional products or seeking an alternative ritual.",
  },
  {
    category: "Shipping",
    question: "Where do you ship?",
    answer:
      "We currently ship to all 50 U.S. states. Shipping times vary by location, but most orders arrive within 3-5 business days. Free shipping on orders over $50.",
  },
  {
    category: "Shipping",
    question: "How is my order packaged?",
    answer:
      "All orders are shipped in discreet, minimal packaging with no external branding. Inside, your Higs products arrive in their signature matte packaging.",
  },
  {
    category: "Usage",
    question: "How many pre-rolls are in each pack?",
    answer:
      "Every Higs pack contains 16 premium hemp pre-rolls. NIC+ packs feature two rows of eight sticks for easy access and organization.",
  },
  {
    category: "Usage",
    question: "How should I store my Higs?",
    answer:
      "Store in a cool, dry place away from direct sunlight. The matte packaging is designed to protect the pre-rolls, but for extended freshness, consider an airtight container.",
  },
  {
    category: "Legal",
    question: "Are Higs products legal?",
    answer:
      "Yes. All Higs hemp products comply with the 2018 U.S. Farm Bill and contain less than 0.3% THC. However, some states have additional restrictions. Please check your local laws. Higs NIC+ is subject to tobacco regulations and is restricted to adults 21+.",
  },
  {
    category: "Legal",
    question: "Do I need to be 21+ to purchase?",
    answer:
      "You must be 18+ to purchase Higs Classic and Infused (hemp products). You must be 21+ to purchase Higs NIC+ (contains nicotine).",
  },
  {
    category: "Returns",
    question: "What is your return policy?",
    answer:
      "Due to the nature of our products, we cannot accept returns once a package has been opened. If you receive a damaged or defective product, please contact us within 7 days for a replacement.",
  },
  {
    category: "Returns",
    question: "How do I contact customer support?",
    answer:
      "Email us at hello@higs.co. Our team responds within 24-48 hours during business days.",
  },
];

const categories = Array.from(new Set(faqs.map((faq) => faq.category)));

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFAQs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <Hero
        title="FAQ"
        subtitle="Questions? We've got answers."
        compact
      />

      {/* FAQ Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap gap-3 justify-center mb-12"
          >
            <button
              onClick={() => setActiveCategory("All")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeCategory === "All"
                  ? "bg-ink text-paper"
                  : "bg-paper text-ink hover:bg-paper/80"
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "bg-ink text-paper"
                    : "bg-paper text-ink hover:bg-paper/80"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="card overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-bg/20 transition-colors"
                >
                  <span className="font-display text-lg font-semibold pr-4">
                    {faq.question}
                  </span>
                  <span
                    className={`text-2xl transition-transform duration-300 ${
                      openIndex === index ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-muted leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-6 bg-paper">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl font-semibold mb-4">
              Still have questions?
            </h2>
            <p className="text-muted mb-6">
              Our team is here to help. Reach out and we'll respond within 24-48
              hours.
            </p>
            <a
              href="mailto:hello@higs.co"
              className="btn btn-primary inline-block"
            >
              Contact Support
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
