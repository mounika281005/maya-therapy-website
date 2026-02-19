import Image from "next/image";

export default function SupportSection() {
  return (
    <section className="bg-white py-28">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">

        {/* Left Image */}
        <div className="relative h-[650px] rounded-3xl overflow-hidden shadow-lg">
          <Image
            src="/support.jpg"
            alt="Therapy support in Santa Monica"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-5xl font-medium text-[#1F3A37] leading-tight">
            You don’t have to keep pushing through it alone.
          </h2>

          <p className="mt-8 text-lg text-[#6B6B6B] leading-relaxed">
            Many of the adults I work with in Santa Monica and across
            California are high-functioning on the outside, yet quietly
            struggling internally. You might recognize yourself in some
            of the following:
          </p>

          <ul className="mt-8 space-y-4 text-[#6B6B6B] text-lg">
            <li>• Constant overthinking or racing thoughts</li>
            <li>• Tension in your body or difficulty sleeping</li>
            <li>• Panic episodes or persistent anxiety</li>
            <li>• Lingering impact of childhood or relational trauma</li>
            <li>• Professional burnout or emotional exhaustion</li>
          </ul>

          <p className="mt-10 text-lg text-[#6B6B6B] leading-relaxed">
            Therapy can become a space to slow down, reconnect with yourself,
            and build more sustainable ways of living and working.
          </p>

          <div className="mt-10">
            <button className="px-8 py-3 border border-[#1F3A37] text-[#1F3A37] hover:bg-[#1F3A37] hover:text-white transition duration-300">
              WORK WITH ME →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
