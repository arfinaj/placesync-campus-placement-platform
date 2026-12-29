import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  ArrowLeft,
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
  X
} from "lucide-react";

function Recruiters() {
  const navigate = useNavigate();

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
        "http://localhost:5000/api/tpo/recruiters",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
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
      year: "numeric"
    });
  };

  return (
    <div className="min-h-screen bg-[#f7f8ff] text-gray-800">

      {/* Mobile overlay */}
      {mobileMenu && (
        <div
          className="fixed inset-0 bg-gray-900/30 z-40 md:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-white border-r border-gray-100 shadow-sm flex flex-col transition-transform duration-300 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >

        {/* Brand */}
        <div className="px-7 pt-8 pb-7">
          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-200">
              <GraduationCap size={27} className="text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
                Place<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600">Sync</span>
              </h1>

              <p className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase">
                Placement Platform
              </p>
            </div>

          </div>
        </div>

        {/* TPO Portal */}
        <div className="px-6 mb-8">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 border border-blue-100">

            <div className="flex items-center gap-2 mb-2">
              <Users size={17} className="text-blue-600" />
              <span className="text-xs font-extrabold tracking-wider text-blue-700">
                TPO PORTAL
              </span>
            </div>

            <p className="text-sm font-semibold text-gray-800">
              Placement Coordinator
            </p>

            <p className="text-xs text-gray-500 mt-1 leading-5">
              Manage your institution's placement activities.
            </p>

          </div>
        </div>

        {/* Navigation */}
        <div className="px-5">
          <p className="text-[10px] font-bold tracking-[0.18em] text-gray-400 uppercase px-3 mb-4">
            WORKSPACE
          </p>

          <button
            onClick={() => {
              navigate("/tpo/dashboard");
              setMobileMenu(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-700 border border-transparent transition-all duration-200 mb-2"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            onClick={() => setMobileMenu(false)}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-100 shadow-sm"
          >
            <Users size={19} />
            Recruiters
          </button>
        </div>

        {/* College card */}
        <div className="mt-auto px-5 pb-5">

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Building2 size={16} className="text-purple-600" />
              <span className="text-xs font-bold text-gray-500">
                YOUR INSTITUTION
              </span>
            </div>

            <p className="text-sm font-bold text-gray-800 leading-5">
              {college}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:text-red-600 hover:bg-red-50 transition font-semibold text-sm"
          >
            <LogOut size={19} />
            Logout
          </button>

        </div>
      </aside>

      {/* Main content */}
      <main className="md:ml-72 min-h-screen">

        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-gray-100 px-5 sm:px-8 lg:px-10 py-4">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <button
                onClick={() => setMobileMenu(true)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100"
              >
                <Menu size={22} />
              </button>

              <div>
                <p className="text-xs text-gray-400 font-medium">
                  Placement Management / Recruiters
                </p>

                <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
                  Recruiter Management
                </h2>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <button
                onClick={fetchRecruiters}
                disabled={loading}
                className="p-2.5 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 text-gray-500 transition"
                title="Refresh recruiters"
              >
                <RefreshCw
                  size={18}
                  className={loading ? "animate-spin" : ""}
                />
              </button>

              <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-gray-100">

                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-blue-100">
                  {getInitials(user.name)}
                </div>

                <div>
                  <p className="text-sm font-bold text-gray-800">
                    {user.name || "Coordinator"}
                  </p>
                  <p className="text-xs text-gray-400">
                    Placement Coordinator
                  </p>
                </div>

              </div>

            </div>

          </div>
        </header>

        <div className="px-5 sm:px-8 lg:px-10 py-8 max-w-[1600px] mx-auto">

          {/* Page heading */}
          <section className="relative overflow-hidden rounded-[28px] bg-white border border-gray-100 shadow-sm p-7 sm:p-10 mb-8">

            <div className="absolute -right-20 -top-28 w-80 h-80 bg-purple-100/70 rounded-full blur-3xl" />
            <div className="absolute right-48 bottom-0 w-64 h-64 bg-cyan-100/70 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-3xl">

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold mb-5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                RECRUITER DIRECTORY
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900">
                Your Recruiting{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600">
                  Partners.
                </span>
              </h1>

              <p className="text-gray-500 mt-4 text-sm sm:text-base leading-7 max-w-2xl">
                Monitor recruiting partners, explore participating companies
                and track job opportunities posted through your placement
                network.
              </p>

              <div className="flex items-center gap-2 mt-6 text-sm font-semibold text-gray-600">
                <Building2 size={17} className="text-purple-500" />
                {college}
              </div>

            </div>

          </section>

          {/* Error */}
          {error && (
            <div className="mb-8 p-5 rounded-2xl bg-red-50 border border-red-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

              <div>
                <p className="font-bold text-red-700">
                  Unable to load recruiters
                </p>
                <p className="text-sm text-red-600 mt-1">{error}</p>
              </div>

              <button
                onClick={fetchRecruiters}
                className="px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700"
              >
                Try again
              </button>

            </div>
          )}

          {/* Statistics */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">

            {[
              {
                title: "Total Recruiters",
                value: loading ? "—" : recruiters.length,
                subtitle: "Recruiting partners",
                icon: Users,
                color: "blue"
              },
              {
                title: "Companies",
                value: loading ? "—" : totalCompanies,
                subtitle: "Companies represented",
                icon: Building2,
                color: "purple"
              },
              {
                title: "Recruiters with Jobs",
                value: loading ? "—" : recruitersWithJobs,
                subtitle: "Partners who posted jobs",
                icon: BriefcaseBusiness,
                color: "cyan"
              }
            ].map((card) => {
              const Icon = card.icon;

              const colors = {
                blue: "bg-blue-50 text-blue-600",
                purple: "bg-purple-50 text-purple-600",
                cyan: "bg-cyan-50 text-cyan-600"
              };

              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:shadow-blue-100/40 transition duration-300"
                >
                  <div className="flex items-start justify-between">

                    <div>
                      <p className="text-sm font-semibold text-gray-500">
                        {card.title}
                      </p>

                      <h3 className="text-3xl font-extrabold text-gray-900 mt-4">
                        {card.value}
                      </h3>
                    </div>

                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colors[card.color]}`}>
                      <Icon size={23} />
                    </div>

                  </div>

                  <div className="flex items-center gap-2 mt-5 text-xs text-gray-400">
                    <TrendingUp size={14} className="text-emerald-500" />
                    {card.subtitle}
                  </div>
                </div>
              );
            })}

          </section>

          {/* Recruiter directory */}
          <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

            <div className="p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-gray-100">

              <div>
                <h3 className="text-lg font-extrabold text-gray-900">
                  All Recruiting Partners
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  {loading
                    ? "Fetching recruiter information..."
                    : `${filteredRecruiters.length} recruiters found`}
                </p>
              </div>

              <div className="relative w-full lg:w-96">

                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email or company..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-200 transition"
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                  >
                    <X size={16} />
                  </button>
                )}

              </div>

            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-24">
                <LoaderCircle size={38} className="animate-spin text-blue-500" />
                <p className="text-gray-500 mt-4 font-medium">
                  Loading recruiting partners...
                </p>
              </div>
            ) : error ? (
              <div className="text-center py-20">
                <AlertCircle size={36} className="mx-auto text-red-400 mb-4" />
                <p className="font-bold text-gray-700">
                  Could not retrieve recruiters
                </p>
                <button
                  onClick={fetchRecruiters}
                  className="mt-5 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold"
                >
                  Retry
                </button>
              </div>
            ) : filteredRecruiters.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500">
                  <Users size={30} />
                </div>

                <p className="font-bold text-gray-700 mt-5">
                  {search ? "No matching recruiters" : "No recruiters found"}
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  {search
                    ? "Try searching with another name, email or company."
                    : "Recruiters will appear here once they post their first job."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">

                <table className="w-full text-left min-w-[850px]">

                  <thead>
                    <tr className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
                      <th className="px-7 py-4 font-bold">Recruiter</th>
                      <th className="px-7 py-4 font-bold">Company</th>
                      <th className="px-7 py-4 font-bold">Email</th>
                      <th className="px-7 py-4 font-bold">Jobs Posted</th>
                      <th className="px-7 py-4 font-bold">Joined</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-50">

                    {filteredRecruiters.map((recruiter) => {
                      const companies = Array.isArray(recruiter.companies)
                        ? recruiter.companies
                        : recruiter.company
                          ? [recruiter.company]
                          : [];

                      return (
                        <tr
                          key={recruiter._id}
                          className="hover:bg-gray-50/70 transition"
                        >

                          <td className="px-7 py-5">
                            <div className="flex items-center gap-3">

                              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 text-blue-700 flex items-center justify-center font-extrabold text-sm">
                                {getInitials(recruiter.name)}
                              </div>

                              <div>
                                <p className="font-bold text-sm text-gray-800">
                                  {recruiter.name || "Recruiter"}
                                </p>

                                <p className="text-xs text-gray-400 mt-1">
                                  Recruiting Partner
                                </p>
                              </div>

                            </div>
                          </td>

                          <td className="px-7 py-5">
                            {companies.length ? (
                              <div className="space-y-1">
                                {companies.map((company, index) => (
                                  <p
                                    key={`${company}-${index}`}
                                    className="text-sm text-gray-600"
                                  >
                                    <Building2 size={14} className="inline mr-2 text-blue-500" />
                                    {company}
                                  </p>
                                ))}
                              </div>
                            ) : (
                              <span className="text-sm text-gray-400">
                                Not provided
                              </span>
                            )}
                          </td>

                          <td className="px-7 py-5">
                            <span className="flex items-center gap-2 text-sm text-gray-500">
                              <Mail size={15} className="text-gray-400" />
                              {recruiter.email || "—"}
                            </span>
                          </td>

                          <td className="px-7 py-5">
                            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-extrabold">
                              <BriefcaseBusiness size={14} />
                              {recruiter.jobsPosted || 0}
                            </span>
                          </td>

                          <td className="px-7 py-5">
                            <span className="flex items-center gap-2 text-sm text-gray-500">
                              <CalendarDays size={15} className="text-gray-400" />
                              {formatDate(recruiter.joinedAt || recruiter.createdAt)}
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
              <div className="px-7 py-4 border-t border-gray-100 bg-gray-50/50 flex justify-between text-xs text-gray-400">
                <span>
                  Showing {filteredRecruiters.length} of {recruiters.length} recruiters
                </span>
                <span>PlaceSync · TPO Portal</span>
              </div>
            )}

          </section>

          <footer className="text-center text-xs text-gray-400 py-10">
            © 2026 PlaceSync · Placement Management System
          </footer>

        </div>
      </main>
    </div>
  );
}

export default Recruiters;