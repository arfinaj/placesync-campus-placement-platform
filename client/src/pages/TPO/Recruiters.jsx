
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Users,
  RefreshCw,
  Mail,
  LogOut,
  Menu,
  Search,
  Building2,
  CalendarDays,
  TrendingUp,
  LoaderCircle,
  AlertCircle,
  X,
} from "lucide-react";
import API_URL from "../../config/api";
function Recruiters() {
  const navigate = useNavigate();
  const location = useLocation();

  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  });

  const college = user.college || "Your College";

  const sidebarItems = [
    { name: "Dashboard", icon: "⌂", path: "/tpo/dashboard" },
    { name: "Recruiters", icon: "▤", path: "/tpo/recruiters" },
  ];

  const fetchRecruiters = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch(
       `${API_URL}/api/tpo/recruiters`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load recruiters");
      }

      setRecruiters(
        Array.isArray(data.recruiters) ? data.recruiters : []
      );
    } catch (err) {
      console.error("Recruiters fetch error:", err);
      setError(err.message || "Unable to load recruiters");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecruiters();
  }, []);

  const filteredRecruiters = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return recruiters.filter((recruiter) => {
      const companies = Array.isArray(recruiter.companies)
        ? recruiter.companies.join(" ")
        : recruiter.company || "";

      return (
        recruiter.name?.toLowerCase().includes(searchText) ||
        recruiter.email?.toLowerCase().includes(searchText) ||
        companies.toLowerCase().includes(searchText)
      );
    });
  }, [recruiters, search]);

  const totalCompanies = new Set(
    recruiters.flatMap((recruiter) =>
      Array.isArray(recruiter.companies)
        ? recruiter.companies
        : recruiter.company
          ? [recruiter.company]
          : []
    )
  ).size;

  const recruitersWithJobs = recruiters.filter(
    (recruiter) => Number(recruiter.jobsPosted || 0) > 0
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    setMobileMenu(false);
    navigate(path);
  };

  const getInitials = (name) => {
    if (!name) return "R";

    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-800">

      {/* Mobile backdrop */}
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[190px] flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-2.5 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 ease-in-out min-[380px]:w-[205px] sm:w-64 sm:px-5 sm:py-4 md:z-30 md:translate-x-0 md:shadow-[4px_0_25px_rgba(31,54,100,0.03)] ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="mb-5 flex shrink-0 items-center gap-2.5 px-1 py-1 sm:mb-8 sm:gap-3 sm:px-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-md shadow-blue-200 sm:h-10 sm:w-10">
            <BriefcaseBusiness size={18} className="text-white sm:hidden" />
            <BriefcaseBusiness size={22} className="hidden text-white sm:block" />
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Place
              <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
            <p className="hidden text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:block">
              Placement Platform
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="shrink-0">
          <p className="mb-2 px-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:mb-3 sm:px-3 sm:text-[10px]">
            WORKSPACE
          </p>

          <nav className="space-y-1">
            {sidebarItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`flex w-full items-center justify-start gap-3 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-all duration-200 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${
                    isActive
                      ? "border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-sm"
                      : "border-transparent text-slate-500 hover:bg-slate-50 hover:text-blue-700"
                  }`}
                >
                  <span className="w-5 shrink-0 text-center text-sm sm:text-lg">
                    {item.icon}
                  </span>

                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* TPO Portal - BELOW NAVIGATION */}
        <div className="mt-5 shrink-0 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-2.5 sm:mt-7 sm:rounded-2xl sm:p-4">
          <div className="mb-1.5 flex items-center gap-2 sm:mb-2">
            <Users
              size={14}
              className="shrink-0 text-blue-600 sm:h-[17px] sm:w-[17px]"
            />
            <span className="text-[10px] font-extrabold tracking-wider text-blue-700 sm:text-xs">
              TPO PORTAL
            </span>
          </div>

          <p className="text-xs font-bold text-slate-800 sm:text-sm">
            Placement Coordinator
          </p>

          <p className="mt-1 text-[9px] leading-4 text-slate-500 sm:text-xs sm:leading-5">
            Manage your institution's placement activities.
          </p>
        </div>

        {/* Bottom section */}
        <div className="mt-auto shrink-0 pt-2">
          <div className="mb-2 rounded-xl border border-slate-100 bg-slate-50 p-2.5 sm:mb-4 sm:rounded-2xl sm:p-4">
            <div className="mb-1.5 flex items-center gap-2 sm:mb-2">
              <Building2
                size={13}
                className="shrink-0 text-purple-600 sm:h-4 sm:w-4"
              />
              <span className="text-[9px] font-bold text-slate-500 sm:text-xs">
                YOUR INSTITUTION
              </span>
            </div>

            <p className="truncate text-[11px] font-bold text-slate-800 sm:text-sm">
              {college}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm"
          >
            <LogOut size={16} className="shrink-0 sm:h-[19px] sm:w-[19px]" />
            Sign out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen md:ml-64">

        {/* Mobile header */}
        <header className="sticky top-0 z-30 mb-0 flex h-[54px] items-center justify-between border-b border-slate-100 bg-white/95 px-4 backdrop-blur md:hidden">
          <p className="text-lg font-extrabold tracking-tight text-slate-900">
            Place
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </p>

          <button
            onClick={() => setMobileMenu((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100"
            aria-label="Toggle sidebar"
          >
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {/* Desktop topbar */}
        <header className="sticky top-0 z-20 hidden border-b border-slate-100 bg-white/85 px-6 py-4 backdrop-blur-xl sm:px-8 lg:px-10 md:block">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">
                Placement Management / Recruiters
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900">
                Recruiter Management
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={fetchRecruiters}
                disabled={loading}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-500 transition hover:bg-slate-50"
                title="Refresh recruiters"
              >
                <RefreshCw
                  size={17}
                  className={loading ? "animate-spin" : ""}
                />
              </button>

              <div className="flex items-center gap-3 border-l border-slate-100 pl-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-sm font-bold text-white shadow-md shadow-blue-100">
                  {getInitials(user.name)}
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {user.name || "Coordinator"}
                  </p>
                  <p className="text-xs text-slate-400">
                    Placement Coordinator
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1600px] px-4 py-5 sm:px-8 sm:py-8 lg:px-10">

          {/* Page heading */}
          <section className="relative mb-6 overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:mb-8 sm:rounded-[28px] sm:p-10">
            <div className="absolute -right-20 -top-28 h-64 w-64 rounded-full bg-purple-100/70 blur-3xl sm:h-80 sm:w-80" />
            <div className="absolute bottom-0 right-24 h-48 w-48 rounded-full bg-blue-100/60 blur-3xl sm:right-48 sm:h-64 sm:w-64" />

            <div className="relative z-10 max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-700 sm:mb-5 sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                RECRUITER DIRECTORY
              </div>

              <h1 className="text-2xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Your Recruiting{" "}
                <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                  Partners.
                </span>
              </h1>

              <p className="mt-3 max-w-2xl text-xs leading-6 text-slate-500 sm:mt-4 sm:text-base sm:leading-7">
                Monitor recruiting partners, explore participating companies
                and track job opportunities posted through your placement
                network.
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-600 sm:mt-6 sm:text-sm">
                <Building2 size={16} className="text-purple-500" />
                <span className="truncate">{college}</span>
              </div>
            </div>
          </section>

          {/* Error */}
          {error && (
            <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 sm:mb-8 sm:flex-row sm:items-center sm:p-5">
              <div>
                <p className="font-bold text-red-700">
                  Unable to load recruiters
                </p>
                <p className="mt-1 text-sm text-red-600">{error}</p>
              </div>

              <button
                onClick={fetchRecruiters}
                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Try again
              </button>
            </div>
          )}

          {/* Statistics */}
          <section className="mb-6 grid grid-cols-1 gap-3 sm:mb-8 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            {[
              {
                title: "Total Recruiters",
                value: loading ? "—" : recruiters.length,
                subtitle: "Recruiting partners",
                icon: Users,
                color: "blue",
              },
              {
                title: "Companies",
                value: loading ? "—" : totalCompanies,
                subtitle: "Companies represented",
                icon: Building2,
                color: "purple",
              },
              {
                title: "Recruiters with Jobs",
                value: loading ? "—" : recruitersWithJobs,
                subtitle: "Partners who posted jobs",
                icon: BriefcaseBusiness,
                color: "cyan",
              },
            ].map((card) => {
              const Icon = card.icon;

              const colors = {
                blue: "bg-blue-50 text-blue-600",
                purple: "bg-purple-50 text-purple-600",
                cyan: "bg-cyan-50 text-cyan-600",
              };

              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition duration-300 hover:shadow-lg hover:shadow-blue-100/40 sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 sm:text-sm">
                        {card.title}
                      </p>

                      <h3 className="mt-2 text-2xl font-extrabold text-slate-900 sm:mt-4 sm:text-3xl">
                        {card.value}
                      </h3>
                    </div>

                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl ${colors[card.color]}`}
                    >
                      <Icon size={20} />
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-400 sm:mt-5 sm:text-xs">
                    <TrendingUp size={13} className="text-emerald-500" />
                    {card.subtitle}
                  </div>
                </div>
              );
            })}
          </section>

          {/* Recruiter directory */}
          <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-4 sm:p-7 lg:flex-row lg:items-center">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                  All Recruiting Partners
                </h3>

                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  {loading
                    ? "Fetching recruiter information..."
                    : `${filteredRecruiters.length} recruiters found`}
                </p>
              </div>

              <div className="relative w-full lg:w-96">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email or company..."
                  className="w-full rounded-xl border border-slate-100 bg-slate-50 py-3 pl-10 pr-10 text-xs outline-none transition placeholder:text-slate-400 focus:border-blue-200 focus:ring-2 focus:ring-blue-100 sm:text-sm"
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <LoaderCircle
                  size={34}
                  className="animate-spin text-blue-500"
                />
                <p className="mt-4 text-sm font-medium text-slate-500">
                  Loading recruiting partners...
                </p>
              </div>
            ) : error ? (
              <div className="py-16 text-center">
                <AlertCircle
                  size={34}
                  className="mx-auto mb-4 text-red-400"
                />
                <p className="font-bold text-slate-700">
                  Could not retrieve recruiters
                </p>
                <button
                  onClick={fetchRecruiters}
                  className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white"
                >
                  Retry
                </button>
              </div>
            ) : filteredRecruiters.length === 0 ? (
              <div className="px-4 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                  <Users size={27} />
                </div>

                <p className="mt-5 font-bold text-slate-700">
                  {search ? "No matching recruiters" : "No recruiters found"}
                </p>

                <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                  {search
                    ? "Try searching with another name, email or company."
                    : "Recruiters will appear here once they post their first job."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left">
                  <thead>
                    <tr className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">
                      <th className="px-5 py-4 font-bold sm:px-7">Recruiter</th>
                      <th className="px-5 py-4 font-bold sm:px-7">Company</th>
                      <th className="px-5 py-4 font-bold sm:px-7">Email</th>
                      <th className="px-5 py-4 font-bold sm:px-7">Jobs Posted</th>
                      <th className="px-5 py-4 font-bold sm:px-7">Joined</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-50">
                    {filteredRecruiters.map((recruiter) => {
                      const companies = Array.isArray(recruiter.companies)
                        ? recruiter.companies
                        : recruiter.company
                          ? [recruiter.company]
                          : [];

                      return (
                        <tr
                          key={recruiter._id}
                          className="transition hover:bg-slate-50/70"
                        >
                          <td className="px-5 py-4 sm:px-7 sm:py-5">
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-xs font-extrabold text-blue-700 sm:h-11 sm:w-11 sm:text-sm">
                                {getInitials(recruiter.name)}
                              </div>

                              <div>
                                <p className="text-xs font-bold text-slate-800 sm:text-sm">
                                  {recruiter.name || "Recruiter"}
                                </p>
                                <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                                  Recruiting Partner
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4 sm:px-7 sm:py-5">
                            {companies.length ? (
                              <div className="space-y-1">
                                {companies.map((company, index) => (
                                  <p
                                    key={`${company}-${index}`}
                                    className="text-xs text-slate-600 sm:text-sm"
                                  >
                                    <Building2
                                      size={13}
                                      className="mr-2 inline text-blue-500"
                                    />
                                    {company}
                                  </p>
                                ))}
                              </div>
                            ) : (
                              <span className="text-xs text-slate-400 sm:text-sm">
                                Not provided
                              </span>
                            )}
                          </td>

                          <td className="px-5 py-4 sm:px-7 sm:py-5">
                            <span className="flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                              <Mail
                                size={14}
                                className="shrink-0 text-slate-400"
                              />
                              {recruiter.email || "—"}
                            </span>
                          </td>

                          <td className="px-5 py-4 sm:px-7 sm:py-5">
                            <span className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-extrabold text-blue-700">
                              <BriefcaseBusiness size={13} />
                              {recruiter.jobsPosted || 0}
                            </span>
                          </td>

                          <td className="px-5 py-4 sm:px-7 sm:py-5">
                            <span className="flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                              <CalendarDays
                                size={14}
                                className="shrink-0 text-slate-400"
                              />
                              {formatDate(
                                recruiter.joinedAt || recruiter.createdAt
                              )}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {!loading && !error && recruiters.length > 0 && (
              <div className="flex justify-between gap-3 border-t border-slate-100 bg-slate-50/50 px-4 py-4 text-[10px] text-slate-400 sm:px-7 sm:text-xs">
                <span>
                  Showing {filteredRecruiters.length} of {recruiters.length} recruiters
                </span>
                <span className="shrink-0">PlaceSync · TPO Portal</span>
              </div>
            )}
          </section>

          <footer className="py-8 text-center text-[10px] text-slate-400 sm:py-10 sm:text-xs">
            © 2026 PlaceSync · Placement Management System
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Recruiters;
