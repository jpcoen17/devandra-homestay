"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-warm-600 uppercase tracking-widest mb-3">
            FAQ
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-charcoal-900"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Pertanyaan yang Sering Ditanyakan
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {siteConfig.faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-cream-200 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left bg-cream-50 hover:bg-cream-100 transition-colors"
                aria-expanded={open === index}
              >
                <span className="font-semibold text-charcoal-800 text-sm md:text-base">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 shrink-0 text-warm-500 transition-transform duration-200",
                    open === index && "rotate-180"
                  )}
                />
              </button>
              {open === index && (
                <div className="px-6 py-4 bg-white border-t border-cream-100">
                  <p className="text-sm text-charcoal-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
