import {
  HeartHandshake,
  ShieldCheck,
  Users,
  Brain,
} from "lucide-react";

const reasons = [
  {
    title: "Compassion Before Everything",
    desc: "We begin with empathy, respect, and emotional safety, ensuring every individual feels heard and supported.",
    icon: HeartHandshake,
  },
  {
    title: "Ethical & Confidential Care",
    desc: "Professional ethics and confidentiality guide every interaction, without exception.",
    icon: ShieldCheck,
  },
  {
    title: "Inclusive & Human-Centered",
    desc: "Our work supports individuals, families, and organizations across diverse backgrounds and life stages.",
    icon: Users,
  },
  {
    title: "Evidence-Informed Practice",
    desc: "Our approach blends psychological research with human understanding and real-world sensitivity.",
    icon: Brain,
  },
];

export default function WhyChoose() {
  return (
    <section className="px-8 py-24 bg-white">
      <div className="max-w-5xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-sky-700">
          Why Manahsattva
        </h2>

        <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Meaningful mental health care is built on trust, empathy, and
          responsibility — not quick fixes or one-size-fits-all solutions.
        </p>

        {/* Principles */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 gap-14">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-6 text-left"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-sky-600" />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
