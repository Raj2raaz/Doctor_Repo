import { Heart, Users, Shield } from "lucide-react";

const values = [
  {
    title: "Compassion & Empathy",
    desc: "We offer safe, non-judgmental spaces where individuals feel truly heard and supported.",
    icon: Heart,
  },
  {
    title: "Inclusive & Human-Centered",
    desc: "Our work spans individuals, organizations, and institutions across all age groups and backgrounds.",
    icon: Users,
  },
  {
    title: "Ethical & Confidential Care",
    desc: "Professional ethics and confidentiality guide every aspect of our mental health support.",
    icon: Shield,
  },
];

export default function About() {
  return (
    <section id="about" className="px-8 py-32 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">

        {/* TITLE */}
        <h2 className="text-4xl md:text-5xl font-bold text-sky-700">
          About Manahsattva
        </h2>

        {/* INTRO */}
        <p className="mt-8 text-lg md:text-xl text-gray-600 leading-relaxed">
          Manahsattva is a Mental and Emotional Health Care Centre founded with a
          clear vision — to create compassionate, empowering spaces for human
          wellbeing.
        </p>

        {/* VALUES */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-14">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-sky-600" />
                </div>

                <h4 className="mt-6 text-xl font-semibold text-gray-800">
                  {item.title}
                </h4>

                <p className="mt-4 text-gray-600 leading-relaxed max-w-xs">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
