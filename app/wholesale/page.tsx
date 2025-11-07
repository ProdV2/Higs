"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";

export default function WholesalePage() {
  const [formData, setFormData] = useState({
    name: "",
    storeName: "",
    location: "",
    volume: "",
    website: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission - in production, send to API/email service
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        storeName: "",
        location: "",
        volume: "",
        website: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <>
      {/* Hero */}
      <Hero
        title="Wholesale"
        subtitle="Partner with Higs to bring premium hemp pre-rolls to your customers."
        compact
      />

      {/* Info Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
              Why Partner with Higs?
            </h2>
            <p className="text-muted text-lg leading-relaxed max-w-2xl mx-auto">
              We work with select retailers who share our commitment to quality,
              design, and mindful living. Join a growing network of premium
              stockists.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card p-6 text-center"
            >
              <h3 className="font-display text-xl font-semibold mb-3">
                Premium Products
              </h3>
              <p className="text-muted text-sm">
                High-quality hemp pre-rolls with refined design and consistent
                performance.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card p-6 text-center"
            >
              <h3 className="font-display text-xl font-semibold mb-3">
                Competitive Margins
              </h3>
              <p className="text-muted text-sm">
                Attractive wholesale pricing with flexible volume tiers and
                support.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card p-6 text-center"
            >
              <h3 className="font-display text-xl font-semibold mb-3">
                Marketing Support
              </h3>
              <p className="text-muted text-sm">
                Access to brand assets, POS materials, and co-marketing
                opportunities.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-6 bg-paper">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl font-semibold mb-4 text-center">
              Get in Touch
            </h2>
            <p className="text-muted text-center mb-8">
              Fill out the form below and our team will reach out within 48 hours.
            </p>

            {isSubmitted ? (
              <div className="bg-nicPlus/10 border border-nicPlus/20 rounded-xl p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-nicPlus/20 mb-4">
                  <span className="text-3xl">✓</span>
                </div>
                <h3 className="font-display text-2xl font-semibold mb-2">
                  Thank You!
                </h3>
                <p className="text-muted">
                  We've received your inquiry and will reach out within 48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:border-ink/30 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="storeName"
                      className="block text-sm font-medium mb-2"
                    >
                      Store Name *
                    </label>
                    <input
                      type="text"
                      id="storeName"
                      name="storeName"
                      value={formData.storeName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:border-ink/30 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="location"
                      className="block text-sm font-medium mb-2"
                    >
                      Location *
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, State"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:border-ink/30 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="volume"
                      className="block text-sm font-medium mb-2"
                    >
                      Expected Volume *
                    </label>
                    <select
                      id="volume"
                      name="volume"
                      value={formData.volume}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:border-ink/30 transition-colors"
                    >
                      <option value="">Select volume</option>
                      <option value="1-10">1-10 units/month</option>
                      <option value="10-50">10-50 units/month</option>
                      <option value="50-100">50-100 units/month</option>
                      <option value="100+">100+ units/month</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="website"
                    className="block text-sm font-medium mb-2"
                  >
                    Website (optional)
                  </label>
                  <input
                    type="url"
                    id="website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    placeholder="https://yourstore.com"
                    className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:border-ink/30 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your store and why you'd like to carry Higs..."
                    className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:border-ink/30 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}
