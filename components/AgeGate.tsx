"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const AGE_GATE_KEY = "higs_age_verified";

export default function AgeGate() {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if user has already verified their age
    const isVerified = localStorage.getItem(AGE_GATE_KEY);
    if (!isVerified) {
      setIsVisible(true);
    }
  }, []);

  const handleYes = () => {
    localStorage.setItem(AGE_GATE_KEY, "true");
    setIsVisible(false);
  };

  const handleNo = () => {
    // Redirect to home page or show message
    router.push("/");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-bg/95 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
          >
            <div className="bg-paper rounded-2xl shadow-elev2 p-8 md:p-12 max-w-lg w-full text-center">
              {/* Warning Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-nicPlus/10 mb-6">
                <span className="text-3xl">⚠️</span>
              </div>

              {/* Content */}
              <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">
                Age Verification
              </h2>

              <p className="text-muted mb-8 leading-relaxed">
                This product contains nicotine.{" "}
                <strong>Nicotine is an addictive chemical.</strong>
                <br />
                <br />
                Are you 21 or older?
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleYes}
                  className="btn btn-primary flex-1 text-lg"
                >
                  Yes, I am 21+
                </button>
                <button
                  onClick={handleNo}
                  className="btn bg-muted/10 text-ink hover:bg-muted/20 flex-1 text-lg"
                >
                  No
                </button>
              </div>

              {/* Legal Notice */}
              <p className="text-xs text-muted mt-8">
                By clicking "Yes", you certify that you are of legal age to
                purchase tobacco products in your jurisdiction.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
