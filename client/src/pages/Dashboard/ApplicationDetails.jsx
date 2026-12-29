
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ApplicationDetails() {
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { applicationId } = useParams();

  useEffect(() => {
    const fetchApplicationById = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          `http://localhost:5000/api/applications/${applicationId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Error loading application");
          return;
        }

        setApplication(data.application);
      } catch (error) {
        console.error("Error:", error);
        setError("Unable to load application. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplicationById();
  }, [applicationId]);

  const getStatusStyle = (status) => {
    const value = String(status || "").toLowerCase();

    if (value.includes("shortlist")) {
      return "bg-emerald-50 text-emerald-600 border-emerald-100";
    }

    if (value.includes("reject")) {
      return "bg-red-50 text-red-600 border-red-100";
    }

    if (value.includes("interview")) {
      return "bg-purple-50 text-purple-600 border-purple-100";
    }

    if (value.includes("select")) {
      return "bg-green-50 text-green-600 border-green-100";
    }

    return "bg-blue-50 text-blue-600 border-blue-100";
  };

  const formatDate = (date) => {
    if (!date || isNaN(new Date(date).getTime())) {
      return "Not specified";
    }

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const DetailItem = ({ label, value }) => (
    <div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <p className="break-words text-sm font-medium text-slate-700">
        {value || "Not provided"}
      </p>
    </div>
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="text-sm font-medium text-slate-500">
            Loading application details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FF] px-5">
        <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-2xl text-red-500">
            !
          </div>

          <h2 className="text-xl font-bold text-slate-800">
            Unable to load application
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            {error || "Application details could not be found."}
          </p>

          <button
            onClick={() => navigate("/student/my-applications")}
            className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100"
          >
            Back to Applications
          </button>
        </div>
      </div>
    );
  }

  const job = application.job || {};
  const applicant = application.applicantDetails || {};

  return (
    <div className="min-h-screen bg-[#F6F8FF] text-slate-800">

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10">

        {/* Back Button */}
        <button
          onClick={() => navigate("/student/my-applications")}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
        >
          <span className="text-lg">←</span>
          Back to Applications
        </button>

        {/* Page Header */}
        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold tracking-wider text-blue-600">
            STUDENT PORTAL / APPLICATION DETAILS
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Your{" "}
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 bg-clip-text text-transparent">
              Application.
            </span>
          </h1>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Review the job information and the details you submitted with your application.
          </p>
        </div>

        {/* Application Overview */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 p-7 text-white shadow-xl shadow-blue-100">

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">

            <div>
              <p className="mb-2 text-sm font-medium text-blue-100">
                {job.company || "Company"}
              </p>

              <h2 className="text-2xl font-bold sm:text-3xl">
                {job.title || "Job Position"}
              </h2>

              <p className="mt-3 text-sm text-blue-100">
                {job.location || "Location not specified"}
                {job.jobType ? ` • ${job.jobType}` : ""}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-100">
                Application Status
              </p>

              <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm">
                {application.status || "Pending"}
              </span>
            </div>

          </div>

          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-cyan-300/20 blur-3xl" />

        </section>

        {/* Job Information */}
        <section className="mb-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-7">
            <h2 className="text-xl font-bold text-slate-800">
              Job Information
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Details about the opportunity you applied for.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            <DetailItem
              label="Company"
              value={job.company}
            />

            <DetailItem
              label="Position"
              value={job.title}
            />

            <DetailItem
              label="Location"
              value={job.location}
            />

            <DetailItem
              label="Job Type"
              value={job.jobType}
            />

            <DetailItem
              label="Salary"
              value={job.salary}
            />

            <DetailItem
              label="Application Deadline"
              value={formatDate(job.deadline)}
            />

            <DetailItem
              label="Applied On"
              value={formatDate(application.createdAt)}
            />

          </div>

        </section>

        {/* Job Description */}
        <section className="mb-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-800">
              Job Description
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Responsibilities and requirements for this position.
            </p>
          </div>

          <p className="whitespace-pre-line text-sm leading-8 text-slate-600">
            {job.description || "No description available."}
          </p>

        </section>

        {/* Submitted Information */}
        <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">

          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-800">
              Your Submitted Information
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Personal and academic information submitted during application.
            </p>
          </div>

          {/* Personal & Academic Details */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-blue-600">
              Personal & Academic Details
            </h3>

            <div className="grid gap-6 border-b border-slate-100 pb-8 sm:grid-cols-2 lg:grid-cols-3">

              <DetailItem
                label="Full Name"
                value={applicant.name}
              />

              <DetailItem
                label="Email Address"
                value={applicant.email}
              />

              <DetailItem
                label="Phone Number"
                value={applicant.phone}
              />

              <DetailItem
                label="College"
                value={applicant.college}
              />

              <DetailItem
                label="Roll Number"
                value={applicant.rollNumber}
              />

              <DetailItem
                label="Branch"
                value={applicant.branch}
              />

              <DetailItem
                label="CGPA"
                value={applicant.cgpa}
              />

              <DetailItem
                label="Graduation Year"
                value={applicant.graduationYear}
              />

            </div>
          </div>

          {/* Skills */}
          <div className="border-b border-slate-100 py-8">

            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-600">
              Skills
            </h3>

            <div className="flex flex-wrap gap-2">

              {applicant.skills?.length > 0 ? (
                applicant.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  No skills provided.
                </p>
              )}

            </div>
          </div>

          {/* Professional Links */}
          <div className="border-b border-slate-100 py-8">

            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-blue-600">
              Professional Links
            </h3>

            <div className="grid gap-6 sm:grid-cols-2">

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  GitHub
                </p>

                {applicant.github ? (
                  <a
                    href={applicant.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-sm font-medium text-blue-600 transition hover:text-purple-600 hover:underline"
                  >
                    {applicant.github}
                  </a>
                ) : (
                  <p className="text-sm text-slate-400">
                    Not provided
                  </p>
                )}
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  LinkedIn
                </p>

                {applicant.linkedin ? (
                  <a
                    href={applicant.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-sm font-medium text-blue-600 transition hover:text-purple-600 hover:underline"
                  >
                    {applicant.linkedin}
                  </a>
                ) : (
                  <p className="text-sm text-slate-400">
                    Not provided
                  </p>
                )}
              </div>

            </div>
          </div>

          {/* Resume */}
          <div className="pt-8">

            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-600">
              Submitted Resume
            </h3>

            {applicant.resume ? (
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:flex-row sm:items-center">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl text-blue-600 shadow-sm">
                    ▤
                  </div>

                  <div>
                    <p className="font-semibold text-slate-800">
                      Resume Document
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Your submitted application resume
                    </p>
                  </div>

                </div>

                <a
                  href={applicant.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-100 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  View Resume →
                </a>

              </div>
            ) : (
              <p className="text-sm text-slate-400">
                No resume provided.
              </p>
            )}

          </div>

        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-slate-200 py-6 text-center">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} PlaceSync. All rights reserved.
          </p>
        </footer>

      </main>
    </div>
  );
}

export default ApplicationDetails;
