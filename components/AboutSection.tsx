import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">

        {/* Left Content */}
        <div>
          <h2 className="text-5xl font-medium text-[#1F3A37] leading-tight">
            Therapy for Adults Who Feel Overwhelmed, Stuck, or Constantly On Edge
          </h2>

          <p className="mt-8 text-lg text-[#6B6B6B] leading-relaxed max-w-xl">
            I work with adults in Santa Monica and throughout California who
            appear functional on the outside, but internally feel exhausted,
            tense, or trapped in overthinking. Many of my clients are
            high-achieving and thoughtful individuals navigating anxiety,
            panic, trauma, or professional burnout.
          </p>

          <p className="mt-6 text-lg text-[#6B6B6B] leading-relaxed max-w-xl">
            Together, we explore both the emotional and physiological sides of
            your experience—helping you feel more regulated, grounded, and
            steady in daily life, not just during sessions.
          </p>

          <div className="mt-10">
            <button className="px-10 py-4 border border-[#1F3A37] text-[#1F3A37] text-sm tracking-wide hover:bg-[#1F3A37] hover:text-white transition duration-300">
              LEARN MORE →
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative h-[650px] overflow-hidden rounded-3xl shadow-lg">
          <Image
            src="/about.jpg"
            alt="Therapy session in Santa Monica"
            fill
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}
