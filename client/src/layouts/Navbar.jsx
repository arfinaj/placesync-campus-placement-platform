import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BriefcaseBusiness, ArrowRight, Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Features", path: "/features" },
    { name: "Companies", path: "/companies" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-10">

        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 sm:gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-md shadow-blue-200 sm:h-10 sm:w-10">
            <BriefcaseBusiness size={19} />
          </div>

          <h1 className="text-xl font-extrabold tracking-tight text-slate-800 sm:text-2xl">
            Place
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </h1>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-semibold text-slate-500 md:flex lg:gap-10">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`transition hover:text-blue-600 ${
                location.pathname === item.path
                  ? "font-bold text-blue-600"
                  : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/register"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Create an account
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            to="/login"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            Login
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            to="/login"
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700"
          >
            Login
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  location.pathname === item.path
                    ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <Link
            to="/register"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-100"
          >
            Create an account
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;