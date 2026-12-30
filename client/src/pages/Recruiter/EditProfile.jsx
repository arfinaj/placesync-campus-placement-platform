import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  PlusCircle,
  CalendarDays,
  UserRound,
  LogOut,
  ArrowLeft,
  Save,
  Building2,
  Mail,
  Phone,
  Globe,
 
  GraduationCap,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

function EditRecruiterProfile() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    company: "",
    website: "",
    college: "",
   
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load profile");
        }

        setFormData({
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          designation: data.user.designation || "",
          company: data.user.company || "",
          website: data.user.website || "",
          college: data.user.college || "",
   
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:5000/api/auth/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update profile");
      }

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...user,
          ...data.user,
        })
      );

      setSuccess("Your profile has been updated successfully.");

      setTimeout(() => {
        navigate("/recruiter/my");
      }, 1000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const navItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={19} />, path: "/recruiter/dashboard" },
    { name: "My Jobs", icon: <BriefcaseBusiness size={19} />, path: "/recruiter/my-jobs" },
    { name: "Post Jobs", icon: <PlusCircle size={19} />, path: "/recruiter/createjob" },
    { name: "Interviews", icon: <CalendarDays size={19} />, path: "/recruiter/interviews" },
    { name: "Profile", icon: <UserRound size={19} />, path: "/recruiter/my" },
  ];

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50";

  const fields = [
    {
      title: "Personal Information",
      description: "Your basic contact and account details.",
      icon: <UserRound size={20} />,
      items: [
        { name: "name", label: "Full Name", placeholder: "Enter your full name", icon: <UserRound size={17} /> },
        { name: "email", label: "Email Address", placeholder: "Enter your email", icon: <Mail size={17} />, type: "email" },
        { name: "phone", label: "Phone Number", placeholder: "Enter your phone number", icon: <Phone size={17} /> },
      ],
    },
    {
      title: "Company Information",
      description: "Tell students about your organisation and position.",
      icon: <Building2 size={20} />,
      items: [
        { name: "company", label: "Company Name", placeholder: "Enter company name", icon: <Building2 size={17} /> },
        { name: "designation", label: "Your Designation", placeholder: "e.g. HR Manager, Talent Acquisition Lead", icon: <BriefcaseBusiness size={17} /> },
        { name: "website", label: "Company Website", placeholder: "https://www.example.com", icon: <Globe size={17} /> },
      ],
    },
    {
      title: "Institution & Professional Links",
      description: "Your institution and professional profile details.",
      icon: <GraduationCap size={20} />,
      items: [
        { name: "college", label: "Institution / College", placeholder: "Enter institution name", icon: <GraduationCap size={17} /> },
   
      ],
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">
      <div className="pointer-events-none fixed -left-32 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-[100px]" />
      <div className="pointer-events-none fixed right-0 top-0 h-96 w-96 rounded-full bg-purple-200/30 blur-[110px]" />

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
            <span className="text-[10px] font-medium text-slate-400">Hiring workspace</span>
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
                {item.icon}
                {item.name}
                {isActive && <span className="ml-auto h-2 w-2 rounded-full bg-purple-500" />}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-purple-100 bg-gradient-to-br from-blue-50 to-purple-50 p-4">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-purple-600 shadow-sm">
            <Sparkles size={19} />
          </div>
          <p className="text-sm font-semibold text-[#263858]">Build your dream team</p>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Discover talent, manage opportunities and connect with future professionals.
          </p>
          <div className="mt-4 border-t border-purple-100 pt-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
              Your Institution
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
              {formData.college || "Your Institution"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="mt-5 w-full rounded-xl border border-white bg-white/80 px-3 py-2.5 text-left text-xs font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={14} className="mr-2 inline" />
            Sign out
          </button>
        </div>
      </aside>

      <main className="relative z-10 px-5 py-8 md:ml-64 md:px-10 lg:px-14">
        <div className="mx-auto max-w-5xl">
          <button
            onClick={() => navigate("/recruiter/my")}
            className="mb-7 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
          >
            <ArrowLeft size={17} />
            Back to profile
          </button>

          <div className="mb-9">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-600 shadow-sm">
              <Sparkles size={14} />
              Account settings
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              Edit your{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                profile.
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">
              Keep your professional information up to date so students and institutions can connect with you.
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700">
              <CheckCircle2 size={19} />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            {fields.map((section) => (
              <section
                key={section.title}
                className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_35px_rgba(30,41,59,0.035)]"
              >
                <div className="flex items-center gap-4 border-b border-slate-100 px-6 py-6 md:px-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 text-indigo-600">
                    {section.icon}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">{section.title}</h2>
                    <p className="mt-1 text-xs text-slate-400">{section.description}</p>
                  </div>
                </div>

                <div className="grid gap-6 px-6 py-7 md:grid-cols-2 md:px-8">
                  {section.items.map((field) => (
                    <div key={field.name} className="space-y-2">
                      <label className="text-xs font-bold text-slate-600">
                        {field.label}
                      </label>

                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                          {field.icon}
                        </span>
                        <input
                          type={field.type || "text"}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleChange}
                          placeholder={field.placeholder}
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}

            <div className="flex flex-col-reverse justify-end gap-3 pb-8 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate("/recruiter/my")}
                className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Saving changes..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default EditRecruiterProfile;