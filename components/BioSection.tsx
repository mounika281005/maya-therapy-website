import Image from "next/image";

export default function BioSection() {
  return (
    <section className="bg-[#F5F4F1] py-28">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-24 items-center">

        {/* Left Content */}
        <div>
          <span className="uppercase tracking-widest text-sm text-[#C48A6A]">
            About Dr. Maya Reynolds, PsyD
          </span>

          <h2 className="mt-4 text-5xl font-medium text-[#1F3A37] leading-tight">
            A Warm, Collaborative Approach Rooted in Evidence-Based Care
          </h2>

          <p className="mt-8 text-lg text-[#6B6B6B] leading-relaxed">
            Dr. Maya Reynolds is a Licensed Clinical Psychologist based in
            Santa Monica, California, specializing in anxiety, trauma, panic,
            and burnout among high-achieving adults.
          </p>

          <p className="mt-6 text-lg text-[#6B6B6B] leading-relaxed">
            She integrates cognitive-behavioral therapy (CBT), EMDR,
            mindfulness-based practices, and body-oriented techniques to
            support both emotional insight and nervous system regulation.
          </p>

          <p className="mt-6 text-lg text-[#6B6B6B] leading-relaxed">
            Her work emphasizes safety, stabilization, and meaningful
            long-term growth—helping clients build resilience and develop
            a stronger relationship with themselves over time.
          </p>

          <div className="mt-10">
            <button className="px-10 py-4 bg-[#1F3A37] text-white text-sm tracking-wide hover:opacity-90 transition duration-300">
              READ FULL BIO →
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="relative h-[700px] rounded-3xl overflow-hidden shadow-xl">
            <Image
              src="/maya.jpg"
              alt="Dr. Maya Reynolds, PsyD - Santa Monica Psychologist"
              fill
              className="object-cover"
            />
          </div>

          {/* Accent Block */}
          <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#C48A6A]/10 rounded-2xl -z-10"></div>
        </div>

      </div>
    </section>
  );
}
