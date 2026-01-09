import { MessageCircle, Mail, Phone } from "lucide-react";

export default function Consultation() {
  return (
    <section className="px-8 py-28 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">

        {/* HEADLINE */}
        <h2 className="text-4xl font-bold text-sky-700">
          A Gentle First Step
        </h2>

        {/* SINGLE SUPPORTING LINE */}
        <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl mx-auto">
          If you’re seeking support or clarity, we offer a safe and confidential
          space to connect — at your pace.
        </p>

        {/* PRIMARY ACTION */}
        <div className="mt-12">
          <button className="px-10 py-4 bg-green-500 text-white rounded-xl shadow-md hover:bg-green-600 hover:scale-[1.02] transition flex items-center gap-3 mx-auto">
            <MessageCircle className="w-5 h-5" />
            Start on WhatsApp
          </button>
        </div>

        {/* SECONDARY OPTIONS */}
        <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-sky-600" />
            Email Us
          </div>

          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-sky-600" />
            Request a Call
          </div>
        </div>

        {/* REASSURANCE */}
        <p className="mt-10 text-sm text-gray-500 max-w-md mx-auto">
          All conversations are handled with care, respect, and confidentiality.
        </p>

      </div>
    </section>
  );
}
