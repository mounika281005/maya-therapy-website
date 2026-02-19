import Image from "next/image";

export default function OfficeSection() {
  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="uppercase tracking-widest text-sm text-[#C48A6A]">
            Our Office
          </span>

          <h2 className="mt-4 text-5xl font-medium text-[#1F3A37]">
            A Calm, Private Space in Santa Monica
          </h2>

          <p className="mt-6 text-lg text-[#6B6B6B] leading-relaxed">
            Dr. Reynolds offers in-person therapy from her Santa Monica office
            located at 123th Street 45 W, Santa Monica, CA 90401, as well as
            secure telehealth sessions for clients throughout California.
          </p>

          <p className="mt-6 text-lg text-[#6B6B6B] leading-relaxed">
            The office is a quiet, private space designed to feel calm and
            grounding, with natural light and a comfortable, uncluttered
            environment where clients can feel at ease.
          </p>
        </div>

        {/* Two Image Layout */}
        <div className="mt-20 grid md:grid-cols-2 gap-10">

          <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/office1.jpg"
              alt="Therapy office in Santa Monica with natural light"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="/office2.jpg"
              alt="Private counseling space in Santa Monica"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
