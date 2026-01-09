import { HeartHandshake, Building2, GraduationCap, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";

const services = [
  {
    title: "Personal Counselling",
    desc: "Confidential emotional support focused on self-growth, resilience, and personal wellbeing.",
    icon: HeartHandshake,
  },
  {
    title: "Corporate Counselling & Wellness",
    desc: "Wellness programs designed to foster emotionally healthy, balanced, and productive workplaces.",
    icon: Building2,
  },
  {
    title: "Instructor-Led Training & Workshops",
    desc: "Customized workshops and training sessions tailored to organizational and individual needs.",
    icon: GraduationCap,
  },
  {
    title: "Developmental & Preventive Interventions",
    desc: "Early and preventive mental health support for individuals across all age groups.",
    icon: ShieldCheck,
  },
];

export default function Services() {
  return (
    <section id="services" className="px-8 py-24 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* LEFT CONTENT */}
        <div className="lg:sticky lg:top-32">
          <h2 className="text-4xl font-bold text-sky-700 leading-tight">
            How We Support <br /> Mental Wellbeing
          </h2>

          <p className="mt-6 text-gray-600 text-lg leading-relaxed max-w-md">
            At Manahsattva, our services are designed to support individuals and
            organizations through compassionate, evidence-based psychological
            care.
          </p>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed max-w-md">
            Each offering is built with empathy, confidentiality, and long-term
            wellbeing in mind.
          </p>
        </div>

        {/* RIGHT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal>
                <div
                  key={index}
                  className="group p-8 bg-gray-50 rounded-2xl shadow-sm hover:shadow-lg transition duration-300"
                  >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-sky-100">
                      <Icon className="w-6 h-6 text-sky-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-gray-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
