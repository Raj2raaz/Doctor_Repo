export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-10 py-7 flex items-center justify-between">

        {/* Brand */}
        <h1 className="text-3xl font-semibold text-sky-700 tracking-wide">
          Manahsattva
        </h1>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-12 text-gray-600 text-lg font-medium">
          <li className="hover:text-sky-700 transition cursor-pointer">
            Home
          </li>
          <li className="hover:text-sky-700 transition cursor-pointer">
            About
          </li>
          <li className="hover:text-sky-700 transition cursor-pointer">
            Services
          </li>
          <li className="hover:text-sky-700 transition cursor-pointer">
            Contact
          </li>

          {/* Soft CTA */}
          <li className="ml-8">
            <a
              href="#reach-out"
              className="text-sky-700 font-semibold hover:underline underline-offset-4"
            >
              Reach Out
            </a>
          </li>
        </ul>

        {/* Mobile Action */}
        <a
          href="#reach-out"
          className="md:hidden text-sky-700 font-semibold text-xl"
        >
          Reach Out
        </a>

      </div>
    </nav>
  );
}
