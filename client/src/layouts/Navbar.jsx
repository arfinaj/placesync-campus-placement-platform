
import { Link } from "react-router-dom";
import { Briefcase, ArrowRight } from "lucide-react";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/85 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md shadow-blue-200">
            <Briefcase size={21} />
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">
            Place
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </h1>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-10 text-sm font-semibold text-slate-500 md:flex">
          <Link to="/" className="transition hover:text-blue-600">
            Home
          </Link>

          <Link to="/#features" className="transition hover:text-blue-600">
            Features
          </Link>

          <Link to="/#companies" className="transition hover:text-blue-600">
            Companies
          </Link>

          <Link to="/#about" className="transition hover:text-blue-600">
            About
          </Link>
        </div>

        {/* Login Button */}
        <Link
          to="/login"
          className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white shadow-md shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          Login
          <ArrowRight
            size={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
