
import { Link } from "react-router-dom";
import { Briefcase, ArrowRight, BriefcaseBusiness } from "lucide-react";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/85 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md shadow-blue-200">
            <BriefcaseBusiness size={21} />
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

          <Link to="/features" className="transition hover:text-blue-600">
            Features
          </Link>

          <Link to="/companies" className="transition hover:text-blue-600">
            Companies
          </Link>

          <Link to="/about" className="transition hover:text-blue-600">
            About
          </Link>
        </div>

        {/* Login Button */}
        
<div className="flex flex-wrap items-center gap-3">
  <Link
    to="/register"
    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
  >
    Create an account
    <ArrowRight
      size={17}
      className="transition-transform group-hover:translate-x-1"
    />
  </Link>

  <Link
    to="/login"
    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
  >
    Login
  </Link>
</div>


      </div>
    </nav>
  );
}

export default Navbar;
