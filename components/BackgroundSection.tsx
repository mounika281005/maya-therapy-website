"use client";

import { useState } from "react";

export default function BackgroundSection() {
  const sections = [
    {
      title: "Education",
      content:
        "Dr. Maya Reynolds holds advanced degrees in clinical psychology and has received specialized training in trauma-informed care and anxiety treatment.",
    },
    {
      title: "Licensure",
      content:
        "Fully licensed to practice psychotherapy and committed to ongoing professional development and ethical standards.",
    },
    {
      title: "Certifications",
      content:
        "Extensive continuing education in cognitive-behavioral therapy, trauma-focused interventions, and relationship-focused approaches.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#F5F4F1] py-36">
      <div className="max-w-4xl mx-auto px-8">

        {/* Header */}
        <div className="text-center">
          <span className="uppercase tracking-widest text-sm text-[#C48A6A]">
            Credentials
          </span>

          <h2 className="mt-4 text-5xl font-medium text-[#1F3A37]">
            Professional Background
          </h2>
        </div>

        {/* Accordion */}
        <div className="mt-20 space-y-10">
          {sections.map((section, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-sm">

              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center p-8 text-left"
              >
                <h3 className="text-2xl font-semibold text-[#1F3A37]">
                  {section.title}
                </h3>

                <span
                  className={`text-3xl transition duration-300 ${
                    openIndex === index
                      ? "text-[#C48A6A] rotate-45"
                      : "text-[#6B6B6B]"
                  }`}
                >
                  +
                </span>
              </button>

              {openIndex === index && (
                <div className="px-8 pb-8">
                  <p className="text-lg text-[#6B6B6B] leading-relaxed">
                    {section.content}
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
