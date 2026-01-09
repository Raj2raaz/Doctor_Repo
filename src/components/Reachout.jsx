import { MessageCircle, Mail } from "lucide-react";

export default function ReachOut() {
  return (
    <section id="reach-out" className="px-8 py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto text-center">

        {/* HEADLINE */}
        <h2 className="text-3xl md:text-4xl font-bold text-sky-700">
          Reach Out
        </h2>

        {/* REASSURANCE */}
        <p className="mt-5 text-lg text-gray-600 leading-relaxed">
          If you’re seeking support, clarity, or simply wish to explore your
          options, we’re here to listen — at your pace.
        </p>

        {/* PRIMARY ACTION */}
        <div className="mt-12">
          <a
            href="https://wa.me/918178778284"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-green-500 text-white rounded-xl shadow-md hover:bg-green-600 hover:scale-[1.02] transition"
          >
            <MessageCircle className="w-5 h-5" />
            Start a Conversation
          </a>
        </div>

        {/* SECONDARY CONTACT */}
        <div className="mt-10 space-y-2 text-gray-600">
          <p className="flex items-center justify-center gap-2">
            <Mail className="w-4 h-4 text-sky-600" />
            manahsattvaa@gmail.com
          </p>
          <p className="text-gray-500">
            XYZ Road, Patna, Bihar
          </p>
        </div>

        {/* CONFIDENTIALITY */}
        <p className="mt-10 text-sm text-gray-500 max-w-md mx-auto">
          All communication is handled with care, respect, and confidentiality.
        </p>

      </div>
    </section>
  );
}
