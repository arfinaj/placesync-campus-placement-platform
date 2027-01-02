
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
  GraduationCap,
  Code2,
  ArrowUpRight,
} from "lucide-react";
import API_URL from "../../config/api";
function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/api/auth/me`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        setProfile(data.user);
      } catch (err) {
        setError(err.message || "Error loading profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navigationItems = [
    { name: "Dashboard", icon: "⌂", path: "/student/dashboard" },
    { name: "Explore Jobs", icon: "⌕", path: "/student/jobs" },
    { name: "Applications", icon: "▤", path: "/student/my-applications" },
    { name: "My Profile", icon: "◉", path: "/student/me" },
    {
      name: "Resume Intelligence",
      icon: "✦",
      path: "/student/analyze-resume",
    },
  ];

  const handleNavigation = (path) => {
    setIsSidebarOpen(false);
    navigate(path);
  };

  const skills = Array.isArray(profile?.skills)
    ? profile.skills
    : typeof profile?.skills === "string"
      ? profile.skills.split(",").map((s) => s.trim()).filter(Boolean)
      : [];

  const InfoCard = ({ label, value }) => (
    <div className="min-w-0 rounded-2xl border border-slate-100 bg-[#FAFBFF] p-4 transition hover:border-indigo-200 hover:shadow-md sm:p-5">
      <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:text-xs">
        {label}
      </p>
      <p className="break-words text-sm font-semibold text-slate-800 sm:text-base">
        {value || "Not provided"}
      </p>
    </div>
  );

  const Sidebar = () => (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[210px] flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-3 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 ease-in-out min-[380px]:w-[230px] sm:w-64 sm:px-5 sm:py-4 md:z-30 md:translate-x-0 md:shadow-[4px_0_25px_rgba(31,54,100,0.03)] ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Branding */}
      <div className="mb-3 flex shrink-0 items-center justify-between min-[380px]:mb-4 sm:mb-7">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-sm min-[380px]:h-8 min-[380px]:w-8 sm:h-9 sm:w-9 sm:rounded-xl">
              <BriefcaseBusiness size={15} />
            </div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
              Place
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
          </div>
          <p className="mt-1 pl-1 text-[8px] uppercase tracking-[0.13em] text-slate-400 sm:text-[10px] sm:tracking-[0.16em]">
            Student workspace
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsSidebarOpen(false)}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 md:hidden"
          aria-label="Close sidebar"
        >
          <X size={17} />
        </button>
      </div>

      {/* Navigation */}
      <div className="shrink-0">
        <p className="mb-1.5 px-2 text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400 sm:mb-3 sm:text-[10px]">
          Workspace
        </p>
        <nav className="space-y-1 sm:space-y-1.5">
          {navigationItems.map((item) => {
            const isActive = item.path === location.pathname;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => handleNavigation(item.path)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[11px] transition min-[380px]:py-2.5 min-[380px]:text-xs sm:gap-3 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-[13px] ${
                  isActive
                    ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <span className="w-4 text-center text-sm sm:w-5 sm:text-lg">
                  {item.icon}
                </span>
                <span className="flex-1">{item.name}</span>
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="mt-auto shrink-0 pt-2 sm:pt-4">
        <div className="rounded-lg border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 p-2 min-[380px]:p-2.5 sm:rounded-xl sm:p-3">
          <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-md bg-white text-blue-600 shadow-sm sm:mb-2 sm:h-8 sm:w-8 sm:rounded-lg">
            <Sparkles size={14} />
          </div>
          <p className="text-[10px] font-bold text-[#263858] min-[380px]:text-[11px] sm:text-xs">
            Career growth starts here
          </p>
          <p className="mt-0.5 text-[9px] leading-3 text-slate-500 sm:mt-1 sm:text-[11px] sm:leading-4">
            Understand your strengths and improve your job readiness.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-2 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-600 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 min-[380px]:text-xs sm:mt-3 sm:gap-3 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-[13px]"
        >
          <LogOut size={15} />
          Logout
        </button>
      </div>
    </aside>
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600 sm:h-12 sm:w-12" />
          <p className="text-sm font-medium text-slate-500">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF] p-4 sm:p-6">
        <div className="w-full max-w-md rounded-3xl border border-red-100 bg-white p-6 text-center shadow-xl sm:p-8">
          <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
            Unable to load profile
          </h2>
          <p className="mt-3 break-words text-sm text-red-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E9EDF7] bg-white/95 px-4 py-3 backdrop-blur-xl md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white">
            <BriefcaseBusiness size={16} />
          </div>
          <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
            Place
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </h1>
        </div>

        <button
          onClick={() => setIsSidebarOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-blue-50 hover:text-blue-600"
          aria-label="Open sidebar"
        >
          <Menu size={19} />
        </button>
      </header>

      {/* Sidebar backdrop */}
      {isSidebarOpen && (
        <button
          aria-label="Close sidebar backdrop"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] md:hidden"
        />
      )}

      <Sidebar />

      {/* Main Content */}
      <main className="min-h-screen md:ml-64">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-8 sm:py-8 lg:px-10">
          {/* Header */}
          <div className="mb-6 sm:mb-9">
            <p className="text-xs font-medium text-slate-400 sm:text-sm">
              Student Portal / My Profile
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              My Profile
              <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 bg-clip-text text-transparent">
                .
              </span>
            </h2>

            <p className="mt-2 max-w-2xl text-xs leading-6 text-slate-500 sm:mt-3 sm:text-sm">
              Your personal space to showcase your academic and professional journey.
            </p>
          </div>

          {/* Profile Banner */}
          <section className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-5 text-white shadow-xl shadow-indigo-200 sm:mb-8 sm:rounded-[28px] sm:p-8 lg:p-10">
            <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

            <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-6 sm:text-left">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-3xl font-extrabold shadow-inner sm:h-24 sm:w-24 sm:rounded-[28px] sm:text-4xl">
                {profile?.name?.charAt(0)?.toUpperCase() || "S"}
              </div>

              <div className="min-w-0">
                <span className="inline-block rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-[10px] font-semibold sm:text-xs">
                  Your PlaceSync Profile
                </span>

                <h3 className="mt-3 break-words text-2xl font-extrabold sm:mt-4 sm:text-4xl">
                  {profile?.name || "Student"}
                </h3>

                <p className="mt-2 break-all text-xs text-blue-100 sm:text-sm">
                  {profile?.email || "Email not provided"}
                </p>

                <span className="mt-3 inline-block rounded-full bg-white/20 px-4 py-1.5 text-[10px] font-bold sm:mt-4 sm:text-xs">
                  {profile?.role || "Student"}
                </span>
              </div>
            </div>
          </section>

          {/* Personal Information */}
          <section className="mb-5 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_8px_35px_rgba(60,72,120,0.05)] sm:mb-7 sm:rounded-[26px] sm:p-7">
            <div className="mb-5 sm:mb-7">
              <h3 className="text-lg font-bold text-slate-800 sm:text-xl">
                Personal Information
              </h3>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                Your basic account details
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4">
              <InfoCard label="Full Name" value={profile?.name} />
              <InfoCard label="Email Address" value={profile?.email} />
              <InfoCard label="Phone Number" value={profile?.phone} />
              <InfoCard label="Account Role" value={profile?.role} />
            </div>
          </section>

          {/* Academic Information */}
          <section className="mb-5 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_8px_35px_rgba(60,72,120,0.05)] sm:mb-7 sm:rounded-[26px] sm:p-7">
            <div className="mb-5 sm:mb-7">
              <h3 className="text-lg font-bold text-slate-800 sm:text-xl">
                Academic Information
              </h3>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                Your educational background
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4">
              <InfoCard label="College" value={profile?.college} />
              <InfoCard label="Roll Number" value={profile?.rollNumber} />
              <InfoCard label="Branch" value={profile?.branch} />
              <InfoCard label="CGPA" value={profile?.cgpa} />
              <InfoCard label="Graduation Year" value={profile?.graduationYear} />
            </div>
          </section>

          {/* Professional Information */}
          <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_8px_35px_rgba(60,72,120,0.05)] sm:rounded-[26px] sm:p-7">
            <div className="mb-5 sm:mb-7">
              <h3 className="text-lg font-bold text-slate-800 sm:text-xl">
                Professional Information
              </h3>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                Your skills and professional presence
              </p>
            </div>

            <div className="mb-6 sm:mb-8">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:mb-4 sm:text-xs">
                Technical Skills
              </p>

              <div className="flex flex-wrap gap-2 sm:gap-3">
                {skills.length > 0 ? (
                  skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="rounded-lg border border-indigo-100 bg-gradient-to-r from-blue-50 to-violet-50 px-3 py-2 text-xs font-semibold text-indigo-700 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-400 sm:text-sm">
                    No skills added yet.
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              <div className="min-w-0 rounded-2xl border border-slate-100 bg-[#FAFBFF] p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <Code2 size={16} className="text-indigo-500" />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:text-xs">
                    GitHub
                  </p>
                </div>

                {profile?.github ? (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 block break-all text-xs font-semibold text-indigo-600 hover:text-violet-600 sm:text-sm"
                  >
                    {profile.github}
                  </a>
                ) : (
                  <p className="mt-3 text-xs text-slate-400 sm:text-sm">
                    Not provided
                  </p>
                )}
              </div>

              <div className="min-w-0 rounded-2xl border border-slate-100 bg-[#FAFBFF] p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <GraduationCap size={16} className="text-indigo-500" />
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:text-xs">
                    LinkedIn
                  </p>
                </div>

                {profile?.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 block break-all text-xs font-semibold text-indigo-600 hover:text-violet-600 sm:text-sm"
                  >
                    {profile.linkedin}
                  </a>
                ) : (
                  <p className="mt-3 text-xs text-slate-400 sm:text-sm">
                    Not provided
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="mt-6 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-blue-50 to-purple-50 p-5 sm:mt-8 sm:flex-row sm:items-center sm:rounded-[26px] sm:p-7">
            <div>
              <h3 className="text-sm font-bold text-indigo-700 sm:text-base">
                Ready for your next opportunity?
              </h3>
              <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm">
                Explore opportunities and take your next career step.
              </p>
            </div>

            <button
              onClick={() => navigate("/student/jobs")}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 sm:w-auto sm:px-6 sm:py-3.5 sm:text-sm"
            >
              Explore Jobs
              <ArrowUpRight size={16} />
            </button>
          </section>

          <footer className="py-6 text-center text-[10px] text-slate-400 sm:py-8 sm:text-xs">
            © {new Date().getFullYear()} PlaceSync. Empowering your placement journey.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default MyProfile;
