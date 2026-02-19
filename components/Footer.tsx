export default function Footer() {
  return (
    <footer className="bg-[#F5F4F1] border-t border-[#EAEAEA] py-16">
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Column 1 */}
          <div>
            <h3 className="text-xl font-semibold text-[#1F3A37]">
              Dr. Maya Reynolds, PsyD
            </h3>

            <p className="mt-4 text-[#6B6B6B] leading-relaxed">
              Licensed Clinical Psychologist offering anxiety, trauma,
              panic, and burnout therapy for adults in Santa Monica
              and throughout California.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="text-lg font-semibold text-[#1F3A37]">
              Office Location
            </h4>

            <p className="mt-4 text-[#6B6B6B] leading-relaxed">
              123th Street 45 W <br />
              Santa Monica, CA 90401
            </p>

            <p className="mt-4 text-[#6B6B6B]">
              In-person & Telehealth Available
            </p>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-lg font-semibold text-[#1F3A37]">
              Services
            </h4>

            <ul className="mt-4 space-y-2 text-[#6B6B6B]">
              <li>Anxiety & Panic Therapy</li>
              <li>Trauma & EMDR Therapy</li>
              <li>Burnout & Perfectionism Support</li>
            </ul>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-16 text-center text-sm text-[#6B6B6B]">
          © {new Date().getFullYear()} Dr. Maya Reynolds, PsyD. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
