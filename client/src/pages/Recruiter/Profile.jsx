
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Menu,
  X,
  LogOut,
  Sparkles,
  UserRound,
  Building2,
  GraduationCap,
  Pencil,
} from "lucide-react";
import API_URL from "../../config/api";
function RecruiterProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
         `${API_URL}/api/auth/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load profile.");
        }

        setProfile(data.user);
      } catch (err) {
        setError(err.message || "Error loading profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNavigation = (path) => {
    setIsSidebarOpen(false);
    navigate(path);
  };

  const navItems = [
    { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
    { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
    { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
    { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
    { name: "Profile", icon: "◉", path: "/recruiter/my" },
  ];

  const InfoCard = ({ title, children, icon }) => (
    <section className="rounded-xl border border-[#E8EDF7] bg-white p-4 shadow-sm sm:rounded-2xl sm:p-6 lg:p-7">
      <div className="mb-4 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 sm:h-11 sm:w-11 sm:rounded-xl">
          {icon}
        </div>

        <h3 className="text-sm font-bold text-[#17233D] sm:text-lg">
          {title}
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-6 sm:gap-y-6">
        {children}
      </div>
    </section>
  );

  const InfoItem = ({ label, value, link }) => (
    <div className="min-w-0">
      <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 sm:text-xs">
        {label}
      </p>

      {link && value ? (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="mt-1.5 block break-all text-[11px] font-medium text-blue-600 transition hover:text-purple-600 sm:mt-2 sm:text-sm"
        >
          {value}
        </a>
      ) : (
        <p className="mt-1.5 break-words text-[11px] font-semibold text-[#263858] sm:mt-2 sm:text-sm">
          {value || "Not provided"}
        </p>
      )}
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F6F8FF] text-[#17233D]">

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-[54px] items-center justify-between border-b border-[#E9EDF7] bg-white/95 px-3 shadow-sm backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white">
            <BriefcaseBusiness size={17} />
          </div>

          <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
            Place
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sync
            </span>
          </h1>
        </div>

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600"
          aria-label="Toggle menu"
        >
          {isSidebarOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Recruiter Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[190px] flex-col overflow-hidden border-r border-[#E9EDF7] bg-white px-2.5 py-2 shadow-[4px_0_25px_rgba(31,54,100,0.08)] transition-transform duration-300 ease-in-out min-[380px]:w-[205px] sm:w-64 sm:px-5 sm:py-4 md:z-30 md:translate-x-0 md:shadow-[4px_0_25px_rgba(31,54,100,0.03)] ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Branding */}
        <div className="mb-5 shrink-0 px-1 sm:mb-9 sm:px-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-md shadow-indigo-100 sm:h-10 sm:w-10 sm:rounded-xl">
              <BriefcaseBusiness size={18} />
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Place
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Sync
              </span>
            </h1>
          </div>

          <div className="mt-2 flex items-center gap-1.5 sm:mt-3 sm:gap-2">
            <span className="rounded-md border border-purple-100 bg-purple-50 px-2 py-0.5 text-[8px] font-black tracking-[0.12em] text-purple-700 sm:px-2.5 sm:py-1 sm:text-[9px]">
              RECRUITER
            </span>

            <span className="text-[9px] font-medium text-slate-400 sm:text-[10px]">
              Hiring workspace
            </span>
          </div>
        </div>

        {/* Navigation Label */}
        <div className="mb-2 shrink-0 px-1 sm:mb-3 sm:px-2">
          <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-slate-400 sm:text-[10px] sm:tracking-[0.2em]">
            Workspace
          </p>
        </div>

        {/* Navigation */}
        <nav className="shrink-0 space-y-1 sm:space-y-2">
          {navItems.map((item) => {
            const isActive = item.path === location.pathname;

            return (
              <button
                key={item.name}
                onClick={() => handleNavigation(item.path)}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] transition sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${
                  isActive
                    ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
                    : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <span className="w-4 text-center text-sm sm:w-5 sm:text-lg">
                  {item.icon}
                </span>

                <span className="truncate">{item.name}</span>

                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500 sm:h-2 sm:w-2" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto shrink-0 pt-2">
          <div className="rounded-xl border border-purple-100 bg-gradient-to-br from-blue-50 to-purple-50 p-2.5 sm:rounded-2xl sm:p-4">
            <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-lg bg-white text-purple-600 shadow-sm sm:mb-3 sm:h-9 sm:w-9 sm:rounded-xl">
              <Sparkles size={15} />
            </div>

            <p className="text-[10px] font-bold leading-tight text-[#263858] sm:text-sm">
              Build your dream team
            </p>

            <p className="mt-1 text-[9px] leading-3.5 text-slate-500 sm:mt-2 sm:text-xs sm:leading-5">
              Discover talent and connect with future professionals.
            </p>

            <div className="mt-2 border-t border-purple-100 pt-2 sm:mt-4 sm:pt-3">
              <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400 sm:text-[9px]">
                Your Institution
              </p>

              <p className="mt-0.5 truncate text-[10px] font-semibold text-slate-700 sm:text-sm">
                {user?.college || "Your Institution"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="mt-2 flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-slate-500 transition hover:border-red-100 hover:bg-red-50 hover:text-red-600 sm:mt-3 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-xs"
          >
            <LogOut size={15} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen px-3 py-5 sm:px-6 sm:py-7 md:ml-64 lg:px-10 lg:py-9">

        {/* Top Header */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400 sm:text-xs">
              RECRUITER PORTAL / ACCOUNT
            </p>

            <h2 className="mt-1.5 text-2xl font-black tracking-tight text-[#17233D] sm:mt-2 sm:text-4xl">
              My Profile
            </h2>

            <p className="mt-1.5 text-xs text-slate-500 sm:mt-2 sm:text-sm">
              Manage your recruiter identity and company information.
            </p>
          </div>

          <span className="flex w-fit items-center gap-2 rounded-full border border-purple-100 bg-white px-3 py-1.5 shadow-sm sm:px-4 sm:py-2">
            <span className="h-2 w-2 rounded-full bg-purple-500" />
            <span className="text-[10px] font-semibold text-purple-700 sm:text-xs">
              Recruiter Account
            </span>
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-xl border border-[#E8EDF7] bg-white p-8 text-center shadow-sm sm:rounded-2xl sm:p-12">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600 sm:h-10 sm:w-10" />

            <p className="mt-4 text-xs font-medium text-slate-500 sm:mt-5 sm:text-sm">
              Loading your recruiter profile...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-white p-5 text-center sm:rounded-2xl sm:p-8">
            <p className="text-sm font-semibold text-red-600">
              Unable to load your profile
            </p>

            <p className="mt-2 text-xs text-slate-500 sm:text-sm">
              {error}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white sm:mt-5 sm:rounded-xl sm:px-6 sm:py-3 sm:text-sm"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Profile Content */}
        {!loading && !error && profile && (
          <div className="mx-auto max-w-6xl space-y-4 sm:space-y-6">

            {/* Profile Hero */}
            <section className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-[#EFF5FF] via-[#F5F3FF] to-[#F8F4FF] p-4 shadow-sm sm:rounded-3xl sm:p-7 lg:p-9">

              <div className="absolute -right-10 -top-16 h-44 w-44 rounded-full border border-blue-200/60 sm:h-64 sm:w-64" />
              <div className="absolute -right-2 -top-10 h-32 w-32 rounded-full border border-purple-200/60 sm:h-48 sm:w-48" />

              <div className="relative z-10 flex items-center gap-3 sm:gap-6">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-xl font-black text-white shadow-lg shadow-purple-200 sm:h-20 sm:w-20 sm:rounded-3xl sm:text-3xl">
                  {profile.name?.charAt(0).toUpperCase() || "R"}
                </div>

                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-1.5 sm:mb-3 sm:gap-2">
                    <span className="rounded-full border border-purple-200 bg-white/80 px-2 py-0.5 text-[8px] font-bold tracking-wider text-purple-700 sm:px-3 sm:py-1 sm:text-[10px]">
                      VERIFIED ROLE
                    </span>

                    <span className="rounded-full border border-blue-200 bg-white/80 px-2 py-0.5 text-[8px] font-bold tracking-wider text-blue-700 sm:px-3 sm:py-1 sm:text-[10px]">
                      RECRUITER
                    </span>
                  </div>

                  <h3 className="break-words text-lg font-black text-[#17233D] sm:text-2xl md:text-3xl">
                    {profile.name || "Recruiter"}
                  </h3>

                  <p className="mt-1 break-all text-[10px] text-slate-600 sm:mt-2 sm:text-sm">
                    {profile.email}
                  </p>

                  <p className="mt-1.5 break-words text-[10px] font-semibold text-purple-700 sm:mt-3 sm:text-sm">
                    {profile.designation || "Recruitment Professional"}
                    {profile.company ? ` · ${profile.company}` : ""}
                  </p>
                </div>
              </div>
            </section>

            {/* Personal Information */}
            <InfoCard
              title="Personal Information"
              icon={<UserRound size={18} />}
            >
              <InfoItem
                label="Full Name"
                value={profile.name}
              />

              <InfoItem
                label="Email Address"
                value={profile.email}
              />

              <InfoItem
                label="Phone Number"
                value={profile.phone}
              />

              <InfoItem
                label="Designation"
                value={profile.designation}
              />
            </InfoCard>

            {/* Company Information */}
            <InfoCard
              title="Company Information"
              icon={<Building2 size={18} />}
            >
              <InfoItem
                label="Company Name"
                value={profile.company}
              />

              <InfoItem
                label="Company Website"
                value={profile.website}
                link={profile.website}
              />
            </InfoCard>

            {/* College Information */}
            <InfoCard
              title="College Information"
              icon={<GraduationCap size={19} />}
            >
              <InfoItem
                label="College Name"
                value={profile.college || profile.collegeName}
              />

              <InfoItem
                label="College Address"
                value={profile.collegeAddress}
              />

              <InfoItem
                label="College Website"
                value={profile.collegeWebsite}
                link={profile.collegeWebsite}
              />

              <InfoItem
                label="Institution Code"
                value={profile.collegeCode}
              />

              <InfoItem
                label="Registered On"
                value={
                  profile.createdAt
                    ? new Date(profile.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : profile.registeredAt
                      ? new Date(profile.registeredAt).toLocaleDateString("en-IN")
                      : "Not available"
                }
              />

              <InfoItem
                label="Verification Status"
                value={profile.collegeVerified ? "Verified" : "Not verified"}
              />
            </InfoCard>

            {/* Professional Information */}
            <InfoCard
              title="Professional Information"
              icon={<Sparkles size={18} />}
            >
              <InfoItem
                label="LinkedIn Profile"
                value={profile.linkedin}
                link={profile.linkedin}
              />

              <InfoItem
                label="Account Role"
                value={profile.role || "Recruiter"}
              />
            </InfoCard>

            {/* Edit Profile Button */}
            <div className="flex justify-start pt-1 sm:pt-2">
              <button
                onClick={() => navigate("/recruiter/edit-profile")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-100 transition hover:-translate-y-0.5 hover:shadow-lg sm:w-auto sm:rounded-xl sm:px-5 sm:py-3 sm:text-sm"
              >
                <Pencil size={15} />
                Edit Account Details
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-7 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-4 text-[10px] text-slate-400 sm:mt-10 sm:flex-row sm:pt-6 sm:text-xs">
          <p>© PlaceSync · Recruiter Workspace</p>
          <p className="font-medium">Connecting talent with opportunity</p>
        </footer>
      </main>
    </div>
  );
}

export default RecruiterProfile;
