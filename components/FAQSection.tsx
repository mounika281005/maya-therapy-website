"use client";

import { useState } from "react";

export default function FAQSection() {
  const faqs = [
    {
      question: "Do you offer in-person or virtual therapy sessions?",
      answer:
        "I offer in-person therapy from my Santa Monica office located at 123th Street 45 W, Santa Monica, CA 90401, as well as secure telehealth sessions for clients located anywhere in California.",
    },
    {
      question: "What therapy approaches do you use?",
      answer:
        "My work integrates cognitive-behavioral therapy (CBT), EMDR, mindfulness-based practices, and body-oriented techniques. Sessions are structured enough to feel supportive while still allowing space for reflection and depth.",
    },
    {
      question: "What types of concerns do you specialize in?",
      answer:
        "I frequently work with adults experiencing anxiety, panic, trauma, burnout, perfectionism, and the lasting impact of earlier life experiences that continue to affect relationships, confidence, or sense of safety.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-10">
      <div className="max-w-4xl mx-auto px-8">

        {/* Section Header */}
        <div className="text-center">
          <span className="uppercase tracking-widest text-sm text-[#C48A6A]">
            FAQs
          </span>

          <h2 className="mt-4 text-5xl font-medium text-[#1F3A37]">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="mt-20 space-y-10">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-[#EAEAEA] pb-8">

              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center text-left"
              >
                <h3 className="text-2xl font-semibold text-[#1F3A37]">
                  {faq.question}
                </h3>

                <span
                  className={`text-3xl transition-all duration-300 ${
                    openIndex === index
                      ? "text-[#C48A6A] rotate-45"
                      : "text-[#6B6B6B]"
                  }`}
                >
                  +
                </span>
              </button>

              {openIndex === index && (
                <p className="mt-6 text-lg text-[#6B6B6B] leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
