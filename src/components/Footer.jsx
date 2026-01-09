export default function Footer() {
  return (
    <footer className="bg-sky-700 text-white">
      <div className="px-8 py-10 max-w-7xl mx-auto text-center">

        <h3 className="text-2xl font-semibold tracking-wide">
          Manahsattva
        </h3>

        <p className="mt-3 text-sm text-sky-100 max-w-xl mx-auto">
          A Mental and Emotional Health Care Centre dedicated to creating safe,
          compassionate, and empowering spaces for wellbeing.
        </p>

        <p className="mt-6 text-sm text-sky-200">
          © {new Date().getFullYear()} Manahsattva. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}
