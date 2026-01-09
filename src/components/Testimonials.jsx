import { Quote } from "lucide-react";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section className="px-8 py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-sky-700">
            Voices of Trust & Growth
          </h2>
          <p className="mt-5 text-lg text-gray-600 leading-relaxed">
            Reflections shared by individuals and organizations who have
            experienced care, understanding, and emotional support at
            Manahsattva.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Testimonial 1 */}
          <Reveal>
            <div className="relative bg-white rounded-3xl p-10 shadow-sm hover:shadow-lg transition">
              <Quote className="absolute -top-5 -left-5 w-10 h-10 text-sky-200" />

              <p className="text-gray-700 text-lg leading-relaxed">
                “Manahsattva gave me a space where I felt safe to express myself
                without judgment. The sessions helped me gain clarity and rebuild
                emotional balance during a difficult phase of my life.”
              </p>

              <div className="mt-8">
                <p className="font-semibold text-sky-600">
                  Individual Client
                </p>
                <p className="text-sm text-gray-500">
                  Personal Counselling
                </p>
              </div>
            </div>
          </Reveal>

          {/* Testimonial 2 */}
          <Reveal>
            <div className="relative bg-white rounded-3xl p-10 shadow-sm hover:shadow-lg transition">
              <Quote className="absolute -top-5 -left-5 w-10 h-10 text-sky-200" />

              <p className="text-gray-700 text-lg leading-relaxed">
                “The wellness programs introduced a culture of emotional openness
                within our organization. Employees felt supported, heard, and more
                connected, creating a healthier and more productive environment.”
              </p>

              <div className="mt-8">
                <p className="font-semibold text-sky-600">
                  Corporate Wellness Participant
                </p>
                <p className="text-sm text-gray-500">
                  Workplace Mental Health Program
                </p>
              </div>
            </div>
          </Reveal>
          
        </div>

      </div>
    </section>
  );
}
