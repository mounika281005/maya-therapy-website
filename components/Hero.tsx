import Image from "next/image";

export default function Hero() {
  return (
    <section className="py-20 bg-[#F5F4F1]">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">

        {/* Left Image */}
        <div className="relative h-[720px] overflow-hidden rounded-t-[400px]">
          <Image
            src="/hero.jpg"
            alt="Therapy office in Santa Monica"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Right Content */}
        <div>
          <h1 className="text-6xl lg:text-[72px] font-medium leading-[1.1] text-[#1F3A37]">
            Anxiety & Trauma Therapy in Santa Monica, CA
          </h1>

          <p className="mt-8 text-lg text-[#6B6B6B] leading-relaxed max-w-xl">
            Compassionate, evidence-based therapy for high-achieving adults
            struggling with anxiety, panic, burnout, and the lingering effects
            of past experiences.
          </p>

          <div className="mt-10">
            <button className="px-10 py-4 bg-[#1F3A37] text-white text-sm tracking-wide hover:opacity-90 transition duration-300">
              SCHEDULE A CONSULTATION →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
