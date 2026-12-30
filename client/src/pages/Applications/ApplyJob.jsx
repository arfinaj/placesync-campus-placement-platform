
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  GraduationCap,
  UserRound,
  Mail,
  Phone,
  Building2,
  Hash,
  BookOpen,
  Award,
  CalendarDays,
  FileText,
  Code2,
  Globe,
  Sparkles,
  Send,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

function ApplyJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    rollNumber: "",
    branch: "",
    cgpa: "",
    graduationYear: "",
    resume: "",
    skills: "",
    github: "",
    linkedin: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/applications",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            jobId,
            applicantDetails: {
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              college: formData.college,
              rollNumber: formData.rollNumber,
              branch: formData.branch,
              cgpa: Number(formData.cgpa),
              graduationYear: Number(formData.graduationYear),
              resume: formData.resume,
              skills: formData.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean),
              github: formData.github,
              linkedin: formData.linkedin,
            },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Application failed");
        return;
      }

      alert("Application submitted successfully!");
      navigate("/jobs");
    } catch (error) {
      console.error("Application error:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:5000/api/jobs/${jobId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Failed to load job");
          return;
        }

        setJob(data.job);
      } catch (error) {
        console.error(error);
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100";

  const Field = ({ label, icon: Icon, children, className = "" }) => (
    <div className={className}>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <div className="relative">
        <Icon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400"
        />
        {children}
      </div>
    </div>
  );

  const SectionHeading = ({ number, title, description }) => (
    <div className="mb-7 flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-sm font-bold text-white shadow-lg shadow-indigo-100">
        {number}
      </div>
      <div>
        <h2 className="text-xl font-bold text-slate-800">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8ff]">
        <div className="text-center">
          <LoaderCircle className="mx-auto animate-spin text-indigo-500" size={36} />
          <p className="mt-4 font-medium text-slate-600">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (error && !job) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f7f8ff] px-6">
        <div className="rounded-3xl border border-red-100 bg-white p-10 text-center shadow-xl">
          <p className="font-semibold text-red-500">{error}</p>
          <button
            onClick={() => navigate("/jobs")}
            className="mt-5 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white"
          >
            Back to Jobs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f8ff] px-5 py-10 text-slate-800 md:px-10 lg:px-16">

      <div className="mx-auto max-w-5xl">

        <button
          onClick={() => navigate("/jobs")}
          className="mb-8 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
        >
          <ArrowLeft size={18} />
          Back to Opportunities
        </button>

        {/* Page heading */}
        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
            <Sparkles size={15} />
            Career Opportunity
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            <span className="bg-gradient-to-r from-indigo-600 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Let's get you
            </span>
            <br />
            <span className="text-slate-800">one step closer.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
            Complete your application details carefully and take the next step
            towards your dream career.
          </p>
        </div>

        {/* Selected job card */}
        <div className="mb-9 overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-[0_12px_40px_rgba(79,70,229,0.07)]">
          <div className="h-2 bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500" />

          <div className="flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600">
                <BriefcaseBusiness size={30} />
              </div>

              <div>
                <p className="mb-2 text-sm font-bold text-indigo-600">
                  {job.company}
                </p>

                <h2 className="text-2xl font-extrabold text-slate-800 md:text-3xl">
                  {job.title}
                </h2>

                <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={16} />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BriefcaseBusiness size={16} />
                    {job.jobType}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-indigo-50 px-5 py-4">
              <p className="text-xs font-semibold text-indigo-500">
                Minimum CGPA
              </p>
              <p className="mt-1 text-2xl font-extrabold text-indigo-700">
                {job.eligibility?.minCGPA}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 px-7 py-5 md:px-9">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Eligible Branches
            </p>
            <div className="flex flex-wrap gap-2">
              {job.eligibility?.branches?.map((branch, index) => (
                <span
                  key={index}
                  className="rounded-lg border border-indigo-100 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-600"
                >
                  {branch}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Application form */}
        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Personal information */}
          <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_8px_35px_rgba(15,23,42,0.04)] md:p-10">
            <SectionHeading
              number="01"
              title="Personal Information"
              description="Let's start with your basic contact details."
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Full Name" icon={UserRound}>
                <input name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} required className={inputClass} />
              </Field>

              <Field label="Email Address" icon={Mail}>
                <input name="email" type="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required className={inputClass} />
              </Field>

              <Field label="Phone Number" icon={Phone}>
                <input name="phone" type="tel" placeholder="Enter phone number" value={formData.phone} onChange={handleChange} required className={inputClass} />
              </Field>

              <Field label="College Name" icon={Building2}>
                <input name="college" placeholder="Your college name" value={formData.college} onChange={handleChange} required className={inputClass} />
              </Field>
            </div>
          </div>

          {/* Academic information */}
          <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_8px_35px_rgba(15,23,42,0.04)] md:p-10">
            <SectionHeading
              number="02"
              title="Academic Details"
              description="Share your educational background and eligibility."
            />

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Roll Number" icon={Hash}>
                <input name="rollNumber" placeholder="Enter roll number" value={formData.rollNumber} onChange={handleChange} required className={inputClass} />
              </Field>

              <Field label="Branch / Department" icon={BookOpen}>
                <input name="branch" placeholder="e.g. CSE, ECE, IT" value={formData.branch} onChange={handleChange} required className={inputClass} />
              </Field>

              <Field label="Current CGPA" icon={Award}>
                <input name="cgpa" type="number" step="0.01" min="0" max="10" placeholder="e.g. 8.5" value={formData.cgpa} onChange={handleChange} required className={inputClass} />
              </Field>

              <Field label="Graduation Year" icon={CalendarDays}>
                <input name="graduationYear" type="number" placeholder="e.g. 2027" value={formData.graduationYear} onChange={handleChange} required className={inputClass} />
              </Field>
            </div>
          </div>

          {/* Professional profile */}
          <div className="rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_8px_35px_rgba(15,23,42,0.04)] md:p-10">
            <SectionHeading
              number="03"
              title="Professional Profile"
              description="Highlight your skills, resume and online presence."
            />

            <div className="space-y-6">
              <Field label="Resume URL" icon={FileText}>
                <input name="resume" type="url" placeholder="https://your-resume-link.com" value={formData.resume} onChange={handleChange} required className={inputClass} />
              </Field>

              <Field label="Technical Skills" icon={Code2}>
                <input name="skills" placeholder="React, Node.js, MongoDB, Python..." value={formData.skills} onChange={handleChange} className={inputClass} />
              </Field>

              <p className="-mt-4 text-xs text-slate-400">
                Separate your skills using commas.
              </p>

              <Field label="GitHub Profile" icon={Globe}>
                <input name="github" type="url" placeholder="https://github.com/yourusername" value={formData.github} onChange={handleChange} className={inputClass} />
              </Field>

              <Field label="LinkedIn Profile" icon={Globe}>
                <input name="linkedin" type="url" placeholder="https://linkedin.com/in/yourusername" value={formData.linkedin} onChange={handleChange} className={inputClass} />
              </Field>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {/* Submit section */}
          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-purple-50 p-7 md:p-9">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <CheckCircle2 size={20} className="text-emerald-500" />
                  Ready to apply?
                </div>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                  Review your information before submitting your application.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 px-9 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition-all hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <LoaderCircle size={19} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Application
                    <Send size={18} />
                  </>
                )}
              </button>
            </div>
          </div>

        </form>

        <p className="mt-8 text-center text-xs text-slate-400">
          Powered by PlaceSync · Your next opportunity starts here.
        </p>

      </div>
    </div>
  );
}

export default ApplyJob;
