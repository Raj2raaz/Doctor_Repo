import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="relative mt-20 px-8 py-28 overflow-hidden bg-gradient-to-br from-sky-50 via-white to-sky-100">
      
      {/* Background Decoration */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-300/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* TEXT CONTENT */}
        <div>
          <Reveal>
            <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-sky-700 leading-tight">
              A Safe Space for <br />
              Mental & Emotional <br className="hidden sm:block" />
              Wellbeing
            </h1>
          </Reveal>

          <Reveal>
            <p className="mt-8 text-lg text-gray-600 leading-relaxed max-w-xl">
              Manahsattva is a Mental and Emotional Health Care Centre committed to
              nurturing wellbeing through empathy, expertise, and evidence-based
              psychological care.
            </p>
          </Reveal>

          

          <div className="mt-10 flex flex-wrap gap-5">
            <button className="px-8 py-3 bg-sky-600 text-white rounded-xl shadow-md hover:bg-sky-700 hover:scale-[1.02] transition">
              Begin a Consultation
            </button>

            <button className="px-8 py-3 bg-white text-sky-700 rounded-xl shadow hover:bg-sky-50 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* VISUAL PANEL */}
        <div className="hidden lg:flex justify-center">
          <div className="w-[380px] h-[420px] bg-white rounded-3xl shadow-xl flex items-center justify-center text-gray-400 text-sm">
            {/* Image / Illustration later */}
            Calm Therapy Visual
          </div>
        </div>

      </div>
    </section>
  );
}
