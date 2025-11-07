"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Newsletter signup logic would go here
    // For now, just simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    alert(`Thank you for subscribing with: ${email}`);
    setEmail("");
    setIsSubmitting(false);
  };

  const footerLinks = {
    Shop: [
      { href: "/shop/classic", label: "Higs Classic" },
      { href: "/shop/infused", label: "Higs Infused" },
      { href: "/shop/nic-plus", label: "Higs NIC+" },
    ],
    Company: [
      { href: "/about", label: "About" },
      { href: "/journal", label: "Journal" },
      { href: "/stockists", label: "Stockists" },
      { href: "/wholesale", label: "Wholesale" },
    ],
    Support: [
      { href: "/faq", label: "FAQ" },
      { href: "/legal", label: "Legal" },
      { href: "mailto:hello@higs.co", label: "Contact" },
    ],
  };

  return (
    <footer className="bg-ink text-paper">
      <div className="container mx-auto px-6 py-16">
        {/* Newsletter Section */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
            Breathe different. Join Higs.
          </h2>
          <p className="text-paper/70 mb-6">
            Get updates on new products, journal entries, and exclusive offers.
          </p>

          <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-lg bg-paper/10 border border-paper/20 text-paper placeholder:text-paper/50 focus:outline-none focus:border-paper/40 transition-colors"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn bg-paper text-ink hover:bg-paper/90 disabled:opacity-50"
            >
              {isSubmitting ? "..." : "Subscribe"}
            </button>
          </form>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-display text-3xl font-semibold block mb-4">
              Higs
            </Link>
            <p className="text-paper/70 text-sm">
              The ritual, redefined. Premium hemp pre-rolls for modern calm.
            </p>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="subhead text-paper/70 mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-paper/70 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-paper/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-paper/70">
            <p>&copy; {new Date().getFullYear()} Higs. All rights reserved.</p>

            <div className="flex flex-col md:flex-row items-center gap-4 text-xs">
              <p className="notice border-l-paper/30 text-paper/60 text-center md:text-left">
                Hemp-derived. THC-free.
              </p>
              <p className="warning-notice border-l-nicPlus text-paper/60 text-center md:text-left">
                ⚠️ Some products contain nicotine. 21+ only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
