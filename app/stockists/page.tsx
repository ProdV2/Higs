"use client";

import { motion } from "framer-motion";
import Hero from "@/components/Hero";

// Mock stockist data - in production, this would come from a database or CMS
const stockists = [
  {
    name: "Modern Apothecary",
    city: "New York",
    state: "NY",
    address: "123 Greene St",
    zip: "10012",
  },
  {
    name: "Ritual Goods",
    city: "Los Angeles",
    state: "CA",
    address: "456 Melrose Ave",
    zip: "90038",
  },
  {
    name: "The Minimalist",
    city: "San Francisco",
    state: "CA",
    address: "789 Valencia St",
    zip: "94110",
  },
  {
    name: "Calm Collective",
    city: "Austin",
    state: "TX",
    address: "321 South Congress",
    zip: "78704",
  },
  {
    name: "Essentials",
    city: "Portland",
    state: "OR",
    address: "654 NW 23rd Ave",
    zip: "97210",
  },
  {
    name: "Quiet Space",
    city: "Chicago",
    state: "IL",
    address: "987 N Milwaukee Ave",
    zip: "60642",
  },
];

export default function StockistsPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        title="Stockists"
        subtitle="Find Higs near you."
        compact
      />

      {/* Intro Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-muted text-lg leading-relaxed mb-8">
              Higs is available at select retailers across the United States.
              Visit one of our carefully chosen stockists to experience our
              products in person.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stockists Grid */}
      <section className="py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <p className="subhead mb-4">Our Retail Partners</p>
            <p className="text-muted">
              Currently available at {stockists.length} locations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stockists.map((stockist, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="card p-6"
              >
                <h3 className="font-display text-xl font-semibold mb-3">
                  {stockist.name}
                </h3>
                <div className="text-muted text-sm space-y-1">
                  <p>{stockist.address}</p>
                  <p>
                    {stockist.city}, {stockist.state} {stockist.zip}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-paper">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">
              Interested in carrying Higs?
            </h2>
            <p className="text-muted text-lg mb-8">
              We're always looking to partner with retailers who share our values
              of quality, design, and mindful living.
            </p>
            <a href="/wholesale" className="btn btn-primary">
              Explore Wholesale
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
