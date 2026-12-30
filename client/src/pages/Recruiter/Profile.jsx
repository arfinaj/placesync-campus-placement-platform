

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  PlusCircle,
  CalendarDays,
  UserRound,
  LogOut,
  Sparkles,
  Building2,
  MapPin,
  FileText,
  IndianRupee,
  GraduationCap,
  Clock,
  ArrowLeft,
  CheckCircle2,
  Users,
} from "lucide-react";



function RecruiterProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/auth/me",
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

  const navItems = [
    { name: "Dashboard", icon: "⌂", path: "/recruiter/dashboard" },
    { name: "My Jobs", icon: "▤", path: "/recruiter/my-jobs" },
    { name: "Post Jobs", icon: "＋", path: "/recruiter/createjob" },
    { name: "Interviews", icon: "◷", path: "/recruiter/interviews" },
    { name: "Profile", icon: "◉", path: "/recruiter/my" },
  ];

  const InfoCard = ({ title, children, icon }) => (
    <section className="rounded-3xl border border-[#E8EDF7] bg-white p-6 shadow-[0_10px_40px_rgba(31,54,100,0.04)] md:p-8">
      <div className="mb-7 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 text-xl text-blue-600">
          {icon}
        </div>

        <h3 className="text-lg font-bold text-[#17233D]">
          {title}
        </h3>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {children}
      </div>
    </section>
  );

  const InfoItem = ({ label, value, link }) => (
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      {link && value ? (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="mt-2 block break-all text-sm font-medium text-blue-600 transition hover:text-purple-600"
        >
          {value}
        </a>
      ) : (
        <p className="mt-2 break-words text-sm font-semibold text-[#263858]">
          {value || "Not provided"}
        </p>
      )}
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#F6F8FF] text-[#17233D]">

      {/* Background accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-100/40 blur-[120px]" />
      </div>

      {/* Recruiter Sidebar */}
     
<aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col border-r border-slate-200/70 bg-white/90 px-5 py-7 shadow-[4px_0_25px_rgba(30,41,59,0.03)] backdrop-blur-xl md:flex">
  <div className="mb-12 px-2">
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-200">
        <BriefcaseBusiness size={21} />
      </div>
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
        Place<span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">Sync</span>
      </h1>
    </div>
    <div className="mt-3 flex items-center gap-2">
      <span className="rounded-md border border-purple-100 bg-purple-50 px-2.5 py-1 text-[9px] font-black tracking-[0.15em] text-purple-700">
        RECRUITER
      </span>
      <span className="text-[10px] font-medium text-slate-400">
        Hiring workspace
      </span>
    </div>
  </div>

  <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
    Recruiter workspace
  </p>

  <nav className="space-y-2">
    {navItems.map((item) => {
      const isActive = item.path === "/recruiter/my";

      return (
        <button
          key={item.name}
          onClick={() => navigate(item.path)}
          className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
            isActive
              ? "border border-blue-100 bg-gradient-to-r from-blue-50 to-purple-50 font-semibold text-blue-700 shadow-sm"
              : "text-slate-500 hover:bg-blue-50 hover:text-blue-700"
          }`}
        >
          <span className="text-xl">{item.icon}</span>
          {item.name}
          {isActive && (
            <span className="ml-auto h-2 w-2 rounded-full bg-purple-500" />
          )}
        </button>
      );
    })}
  </nav>

  <div className="mt-auto rounded-2xl border border-purple-100 bg-gradient-to-br from-blue-50 to-purple-50 p-4">
    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm">
      ✦
    </div>

    <p className="text-sm font-semibold text-[#263858]">
      Build your dream team
    </p>

    <p className="mt-2 text-xs leading-5 text-slate-500">
      Discover talent, manage opportunities and connect with future professionals.
    </p>

    <div className="mt-4 border-t border-purple-100 pt-3">
      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
        Your Institution
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-700">
        {user?.college || "Your Institution"}
      </p>
    </div>

    <button
      onClick={handleLogout}
      className="mt-5 w-full rounded-xl border border-white bg-white/80 px-3 py-2.5 text-left text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
    >
      ↗ Sign out
    </button>
  </div>
</aside>

      {/* Main Content */}
      <main className="relative z-10 p-5 md:ml-64 md:p-9 lg:p-12">

        {/* Top header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              RECRUITER PORTAL / ACCOUNT
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#17233D] md:text-4xl">
              My Profile
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Manage your recruiter identity and company information.
            </p>
          </div>

          <span className="flex w-fit items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-purple-500" />
            <span className="text-xs font-semibold text-purple-700">
              Recruiter Account
            </span>
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-3xl border border-[#E8EDF7] bg-white p-12 text-center shadow-sm">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />

            <p className="mt-5 text-sm font-medium text-slate-500">
              Loading your recruiter profile...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
            <p className="font-semibold text-red-600">
              Unable to load your profile
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {error}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Profile content */}
        {!loading && !error && profile && (
          <div className="mx-auto max-w-6xl space-y-6">

            {/* Profile hero */}
            <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EFF5FF] via-[#F5F3FF] to-[#F8F4FF] p-7 shadow-[0_15px_45px_rgba(74,105,170,0.07)] md:p-9">

              <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-blue-200/60" />
              <div className="absolute -right-2 -top-12 h-48 w-48 rounded-full border border-purple-200/60" />

              <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center">

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 text-3xl font-black text-white shadow-lg shadow-purple-200">
                  {profile.name?.charAt(0).toUpperCase() || "R"}
                </div>

                <div className="min-w-0">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-purple-200 bg-white/80 px-3 py-1 text-[10px] font-bold tracking-widest text-purple-700">
                      VERIFIED ROLE
                    </span>

                    <span className="rounded-full border border-blue-200 bg-white/80 px-3 py-1 text-[10px] font-bold tracking-widest text-blue-700">
                      RECRUITER
                    </span>
                  </div>

                  <h3 className="break-words text-2xl font-black text-[#17233D] md:text-3xl">
                    {profile.name || "Recruiter"}
                  </h3>

                  <p className="mt-2 break-all text-sm text-slate-600">
                    {profile.email}
                  </p>

                  <p className="mt-3 text-sm font-semibold text-purple-700">
                    {profile.designation || "Recruitment Professional"}
                    {profile.company ? ` · ${profile.company}` : ""}
                  </p>
                </div>
              </div>
            </section>

            {/* Personal Information */}
            <InfoCard title="Personal Information" icon="◉">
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
            <InfoCard title="Company Information" icon="▦">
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


<InfoCard title="College Information" icon="🎓">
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
            <InfoCard title="Professional Information" icon="✦">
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
<button
  onClick={() => navigate("/recruiter/edit-profile")}
  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-100 transition hover:-translate-y-0.5"
>
  <UserRound size={17} />
  Edit Account Details
</button>
          </div>

        )}

        {/* Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© PlaceSync · Recruiter Workspace</p>
          <p>Connecting talent with opportunity ✦</p>
        </footer>
      </main>
    </div>
  );
}

export default RecruiterProfile;

