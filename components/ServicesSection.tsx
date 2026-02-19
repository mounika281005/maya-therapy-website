import Image from "next/image";

export default function ServicesSection() {
  return (
    <section className="py-28 bg-[#F5F4F1]">
      <div className="max-w-7xl mx-auto px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-5xl font-medium text-[#1F3A37]">
            Areas of Focus
          </h2>

          <p className="mt-6 text-lg text-[#6B6B6B] leading-relaxed">
            Specialized therapy for adults experiencing anxiety, trauma, and burnout in Santa Monica and across California.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-24 grid md:grid-cols-3 gap-14">

          {/* Card 1 */}
          <div className="group relative rounded-3xl p-14 bg-white shadow-md hover:shadow-2xl transition duration-500 hover:-translate-y-3">

            <h3 className="text-2xl font-semibold text-[#1F3A37] text-center">
              Anxiety & Panic
            </h3>

            <p className="mt-10 text-[#6B6B6B] leading-relaxed text-center">
              Support for persistent worry, racing thoughts, body tension,
              difficulty sleeping, and the constant sense of bracing for
              something to go wrong.
            </p>

            <div className="mt-25 flex justify-center">
              <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-lg group-hover:scale-105 transition duration-500">
                <Image
                  src="/service1.jpg"
                  alt="Anxiety therapy in Santa Monica"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

          </div>

          {/* Card 2 */}
          <div className="group relative rounded-3xl p-14 bg-white shadow-md hover:shadow-2xl transition duration-500 hover:-translate-y-3">

            <h3 className="text-2xl font-semibold text-[#1F3A37] text-center">
              Trauma & EMDR Therapy
            </h3>

            <p className="mt-6 text-[#6B6B6B] leading-relaxed text-center">
              Carefully paced trauma work for both single-incident trauma and
              long-standing relational or childhood patterns, integrating EMDR
              and stabilization techniques.
            </p>

            <div className="mt-14 flex justify-center">
              <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-lg group-hover:scale-105 transition duration-500">
                <Image
                  src="/service2.jpg"
                  alt="EMDR therapy in California"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

          </div>

          {/* Card 3 */}
          <div className="group relative rounded-3xl p-14 bg-white shadow-md hover:shadow-2xl transition duration-500 hover:-translate-y-3">

            <h3 className="text-2xl font-semibold text-[#1F3A37] text-center">
              Burnout & Perfectionism
            </h3>

            <p className="mt-6 text-[#6B6B6B] leading-relaxed text-center">
              Therapy for entrepreneurs, creatives, and professionals
              experiencing high internal pressure, emotional exhaustion,
              and disconnection from themselves.
            </p>

            <div className="mt-14 flex justify-center">
              <div className="relative w-64 h-64 rounded-full overflow-hidden shadow-lg group-hover:scale-105 transition duration-500">
                <Image
                  src="/service3.jpg"
                  alt="Burnout therapy for professionals"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
