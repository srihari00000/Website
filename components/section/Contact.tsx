"use client";

import { motion } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Contact() {
  return (
    <section id="contact" className="py-section-padding bg-surface-container-lowest border-t border-outline-variant scroll-mt-24">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={childVariants}>
            <h2 className="font-display-lg text-display-lg-mobile md:text-headline-lg text-secondary mb-6">
              Let&apos;s create the unforgettable.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-md">
              Reach out to our specialists to begin engineering your next
              event&apos;s sonic and visual landscape.
            </p>
              <div className="space-y-6">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-secondary/20 flex items-center justify-center transition-[background-color,border-color] duration-200 ease-out group-hover:bg-secondary/10 group-hover:border-secondary/40">
                  <svg
                    className="w-5 h-5 text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-label-caps text-label-xs text-on-surface-variant uppercase">
                    Consultation Line
                  </p>
                  <p className="font-body-md text-body-md text-on-surface transition-colors duration-200 ease-out group-hover:text-secondary">
                    +91 98765 43210
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-secondary/20 flex items-center justify-center transition-[background-color,border-color] duration-200 ease-out group-hover:bg-secondary/10 group-hover:border-secondary/40">
                  <svg
                    className="w-5 h-5 text-secondary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-label-caps text-label-xs text-on-surface-variant uppercase">
                    Inquiry Email
                  </p>
                  <p className="font-body-md text-body-md text-on-surface transition-colors duration-200 ease-out group-hover:text-secondary">
                    hello@vscreation.com
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={childVariants}>
            <div className="glass-card p-6 sm:p-10 rounded-2xl relative overflow-hidden">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps text-on-surface-variant">
                      NAME
                    </label>
                    <input
                      className="w-full bg-surface-container border-b border-outline-variant focus:border-secondary focus:ring-0 transition-colors py-3 px-0"
                      placeholder="Your Name"
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-caps text-label-caps text-on-surface-variant">
                      EMAIL
                    </label>
                    <input
                      className="w-full bg-surface-container border-b border-outline-variant focus:border-secondary focus:ring-0 transition-colors py-3 px-0"
                      placeholder="email@address.com"
                      type="email"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-label-caps text-label-caps text-on-surface-variant">
                    EVENT TYPE
                  </label>
                  <select className="w-full bg-surface-container border-b border-outline-variant focus:border-secondary focus:ring-0 transition-colors py-3 px-0">
                    <option>Wedding & Reception</option>
                    <option>Corporate Gala</option>
                    <option>Private Birthday</option>
                    <option>Concert/Club</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="font-label-caps text-label-caps text-on-surface-variant">
                    MESSAGE
                  </label>
                  <textarea
                    className="w-full bg-surface-container border-b border-outline-variant focus:border-secondary focus:ring-0 transition-colors py-3 px-0 resize-none"
                    placeholder="Tell us about your vision..."
                    rows={4}
                  />
                </div>
                <button
                  type="button"
                  className="w-full bg-secondary text-on-secondary py-5 rounded-lg font-label-caps text-label-caps transition-[transform,box-shadow] duration-200 ease-out hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,183,124,0.3)] active:scale-[0.97]"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
