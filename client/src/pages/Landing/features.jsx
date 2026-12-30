import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  BrainCircuit,
  FileSearch,
  Target,
  BriefcaseBusiness,
  Users,
  CalendarDays,
  Video,
  ClipboardCheck,
  Building2,
  ShieldCheck,
  Workflow,
  CheckCircle2,
  Search,
  ChartNoAxesCombined,
  UserCheck,
  FileText,
  Sparkles,
  Layers3,
  GitBranch,
  BellRing,
  BadgeCheck,
} from "lucide-react";
import Navbar from "../../layouts/Navbar";

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

function Features() {
  const studentFeatures = [
    {
      icon: UserCheck,
      title: "A Complete Professional Profile",
      description:
        "Maintain your academic details, skills, qualifications and professional information in one place. Give recruiters a clearer picture of your capabilities.",
      points: [
        "Centralised academic information",
        "Skills and profile management",
        "Professional links and details",
      ],
    },
    {
      icon: Search,
      title: "Opportunity Discovery",
      description:
        "Explore available job opportunities and understand the requirements before applying. Keep your placement journey organised instead of tracking opportunities manually.",
      points: [
        "Explore available job openings",
        "Review eligibility requirements",
        "Access application details",
      ],
    },
    {
      icon: BrainCircuit,
      title: "Resume Intelligence",
      description:
        "Get an AI-assisted review of your resume. Understand how well your resume communicates your skills and experience and identify areas that need improvement.",
      points: [
        "Resume analysis and ATS insights",
        "Skill and content gap identification",
        "Actionable improvement suggestions",
      ],
    },
    {
      icon: ClipboardCheck,
      title: "Application Tracking",
      description:
        "Keep track of your applications and their progress. Know where each application stands without having to depend on scattered updates.",
      points: [
        "View submitted applications",
        "Track application status",
        "Stay informed about recruitment progress",
      ],
    },
  ];

  const recruiterFeatures = [
    {
      icon: BriefcaseBusiness,
      title: "Structured Job Publishing",
      description:
        "Create and manage job opportunities with clearly defined eligibility criteria, job descriptions and application requirements.",
      points: [
        "Publish and manage job listings",
        "Define academic and skill requirements",
        "Edit recruitment details",
      ],
    },
    {
      icon: Target,
      title: "Candidate Eligibility Review",
      description:
        "Review candidates against the requirements of a job opening. Make shortlisting more organised with access to relevant student and application information.",
      points: [
        "Review candidate applications",
        "Compare qualifications with requirements",
        "Identify suitable applicants",
      ],
    },
    {
      icon: CalendarDays,
      title: "Interview Coordination",
      description:
        "Manage interview activities and coordinate schedules for shortlisted candidates through a dedicated interview workflow.",
      points: [
        "Schedule candidate interviews",
        "Manage interview information",
        "Keep recruitment stages organised",
      ],
    },
    {
      icon: Users,
      title: "Applicant Management",
      description:
        "Access applications for your job openings and manage candidates throughout the hiring process from one workspace.",
      points: [
        "View applicants for each job",
        "Review student profiles",
        "Manage candidate progress",
      ],
    },
  ];

  const tpoFeatures = [
    {
      icon: Layers3,
      title: "Centralised Placement Operations",
      description:
        "Manage placement activities through a dedicated workspace instead of relying on disconnected records and manual coordination.",
      points: [
        "Dedicated TPO dashboard",
        "Centralised recruitment information",
        "Organised placement activities",
      ],
    },
    {
      icon: Building2,
      title: "Recruiter Visibility",
      description:
        "Keep track of recruiter participation and job opportunities available to students through the placement platform.",
      points: [
        "View recruiter information",
        "Monitor posted opportunities",
        "Maintain visibility across hiring activities",
      ],
    },
    {
      icon: GraduationCap,
      title: "Student Placement Oversight",
      description:
        "Access student-related placement information and follow recruitment progress across available opportunities.",
      points: [
        "Access student information",
        "Monitor application activity",
        "Support placement coordination",
      ],
    },
    {
      icon: ChartNoAxesCombined,
      title: "Better Recruitment Decisions",
      description:
        "Use organised placement information to understand recruitment activity and make more informed coordination decisions.",
      points: [
        "Review recruitment activity",
        "Identify placement workflow gaps",
        "Make informed operational decisions",
      ],
    },
  ];

  const workflow = [
    {
      number: "01",
      title: "Create an Opportunity",
      description:
        "A recruiter publishes a job with the role description and eligibility criteria.",
      icon: BriefcaseBusiness,
      color: "bg-blue-50 text-blue-600",
    },
    {
      number: "02",
      title: "Discover and Apply",
      description:
        "Students explore opportunities, review requirements and submit applications.",
      icon: FileText,
      color: "bg-purple-50 text-purple-600",
    },
    {
      number: "03",
      title: "Review Candidates",
      description:
        "Recruiters review applications and identify candidates for the next stage.",
      icon: UserCheck,
      color: "bg-cyan-50 text-cyan-600",
    },
    {
      number: "04",
      title: "Coordinate Interviews",
      description:
        "Interview activities are organised for shortlisted candidates.",
      icon: Video,
      color: "bg-orange-50 text-orange-600",
    },
    {
      number: "05",
      title: "Update Selection",
      description:
        "Recruitment progress and candidate outcomes are updated through the platform.",
      icon: BadgeCheck,
      color: "bg-green-50 text-green-600",
    },
  ];

  const benefits = [
    {
      icon: GitBranch,
      title: "A More Organised Process",
      description:
        "Reduce scattered information by keeping important recruitment activities connected.",
    },
    {
      icon: ShieldCheck,
      title: "Role-Based Workspaces",
      description:
        "Give students, recruiters and placement officers dedicated spaces for their respective responsibilities.",
    },
    {
      icon: BrainCircuit,
      title: "Smarter Resume Evaluation",
      description:
        "Use AI-assisted resume insights to help students understand and improve their applications.",
    },
    {
      icon: Workflow,
      title: "Connected Hiring Stages",
      description:
        "Bring job publishing, applications, candidate review and interview coordination into one workflow.",
    },
  ];

  const FeatureGroup = ({ label, heading, description, items, reverse }) => (
    <section className="px-6 py-20 lg:px-10">
      <div
        className={`mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-2 lg:gap-20 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={reveal}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-28"
        >
          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
            {label}
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            {heading}
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-500">
            {description}
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-blue-600">
            <CheckCircle2 size={19} />
            Designed around real placement workflows
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="space-y-5"
        >
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                variants={reveal}
                transition={{ duration: 0.55 }}
                whileHover={{ y: -5 }}
                className="group rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/40 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 transition duration-300 group-hover:scale-110">
                    <Icon size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <h3 className="text-lg font-bold text-slate-800">
                        {item.title}
                      </h3>
                      <span className="text-xs font-bold text-slate-300">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-green-500"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen overflow-hidden bg-[#F8F9FF] text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <Navbar/>
      </header>

      <main>
        <section className="relative overflow-hidden px-6 pb-24 pt-24 lg:px-10 lg:pb-32 lg:pt-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-blue-200/40 blur-[120px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="pointer-events-none absolute -right-32 bottom-0 h-[450px] w-[450px] rounded-full bg-purple-200/40 blur-[120px]"
          />

          <div className="relative mx-auto max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm"
            >
              <Sparkles size={16} />
              Explore the PlaceSync Ecosystem
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-8 text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl"
            >
              More Than a Placement Portal.
              <span className="mt-3 block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                A Complete Hiring Ecosystem.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-500"
            >
              From preparing a student's resume to coordinating interviews
              and managing recruitment activities, discover how PlaceSync
              brings every stage of campus hiring into a connected digital
              experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 flex flex-wrap justify-center gap-4"
            >
              <a
                href="#student-tools"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:shadow-xl"
              >
                Explore Capabilities
                <ArrowRight size={17} className="ml-2 inline" />
              </a>

              <a
                href="#workflow"
                className="rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-700 transition hover:-translate-y-1 hover:border-blue-200 hover:text-blue-600"
              >
                See How It Works
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mx-auto mt-16 grid max-w-3xl grid-cols-3 divide-x divide-slate-200 rounded-3xl border border-white bg-white/80 p-6 shadow-xl shadow-indigo-100/40 backdrop-blur-sm"
            >
              {[
                { icon: GraduationCap, label: "Student Workspace" },
                { icon: Building2, label: "Recruiter Workspace" },
                { icon: ShieldCheck, label: "TPO Workspace" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-3 px-2 text-center"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={22} />
                    </div>
                    <p className="text-xs font-bold leading-5 text-slate-600 sm:text-sm">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <div id="student-tools" className="scroll-mt-24">
          <FeatureGroup
            label="01 / Student Experience"
            heading="Give every student a clearer path to opportunity."
            description="Students need more than a list of job openings. They need a place to prepare, understand requirements, apply confidently and follow their recruitment progress."
            items={studentFeatures}
          />
        </div>

        <div className="border-y border-slate-100 bg-white scroll-mt-24">
          <FeatureGroup
            label="02 / Recruiter Experience"
            heading="Make every hiring decision more organised."
            description="Recruiters need a structured way to publish opportunities, review applicants and coordinate hiring stages without losing track of candidate information."
            items={recruiterFeatures}
            reverse
          />
        </div>

        <section className="scroll-mt-24" id="tpo-tools">
          <FeatureGroup
            label="03 / Placement Officer Experience"
            heading="Bring placement operations under one roof."
            description="Placement officers need visibility across student activity, recruiter participation and recruitment progress. A dedicated workspace helps keep these activities organised."
            items={tpoFeatures}
          />
        </section>

        <section
          id="workflow"
          className="scroll-mt-20 bg-white px-6 py-24 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              transition={{ duration: 0.7 }}
              className="mx-auto mb-16 max-w-3xl text-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-purple-700">
                <Workflow size={15} />
                The recruitment lifecycle
              </span>

              <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                From First Application
                <span className="mt-2 block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  To Final Selection.
                </span>
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-500">
                A structured journey that connects recruiters and students
                through the important stages of campus recruitment.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="grid gap-5 md:grid-cols-5"
            >
              {workflow.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.div
                    key={step.number}
                    variants={reveal}
                    transition={{ duration: 0.6 }}
                    className="relative rounded-3xl border border-slate-100 bg-[#FAFBFF] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-100/40"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${step.color}`}>
                        <Icon size={23} />
                      </div>
                      <span className="text-2xl font-black text-slate-200">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-800">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {step.description}
                    </p>

                    {index !== workflow.length - 1 && (
                      <ArrowRight
                        size={18}
                        className="absolute -right-3 top-10 z-10 hidden text-blue-300 md:block"
                      />
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              transition={{ duration: 0.7 }}
              className="mx-auto mb-14 max-w-3xl text-center"
            >
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Why PlaceSync
              </p>

              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Built Around the Real
                <span className="mt-2 block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Challenges of Campus Hiring.
                </span>
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <motion.div
                    key={benefit.title}
                    variants={reveal}
                    transition={{ duration: 0.55 }}
                    whileHover={{ y: -7 }}
                    className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl hover:shadow-indigo-100/40"
                  >
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-lg font-bold text-slate-800">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {benefit.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="px-6 pb-24 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-16 text-center shadow-2xl shadow-indigo-200 sm:px-16"
          >
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

            <div className="relative z-10">
              <Sparkles className="mx-auto mb-6 text-cyan-200" size={36} />

              <h2 className="text-3xl font-extrabold text-white sm:text-5xl">
                Ready to Experience Smarter Placements?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
                Join a connected placement ecosystem built to bring
                students, recruiters and placement officers together.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  Get Started
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/"
                  className="rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              <BriefcaseBusiness size={18} />
            </div>
            <span className="text-lg font-extrabold text-slate-800">
              PlaceSync
            </span>
          </Link>

          <p className="text-center text-sm text-slate-400">
            Connecting talent with opportunity. © {new Date().getFullYear()} PlaceSync.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Features;