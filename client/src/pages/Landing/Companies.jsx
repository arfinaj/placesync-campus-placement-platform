import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Users,
  Target,
  FileSearch,
  Workflow,
  CalendarDays,
  Video,
  ClipboardCheck,
  BrainCircuit,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layers3,
  UserRoundCheck,
  Search,
  Network,
  GraduationCap,
  ChartNoAxesCombined,
  Clock3,
  ListChecks,
  BadgeCheck,
} from "lucide-react";
import Navbar from "../../layouts/Navbar";

function Companies() {
  const capabilities = [
    {
      icon: BriefcaseBusiness,
      number: "01",
      title: "Define the opportunity",
      description:
        "Create structured job listings with clear role descriptions, qualifications, academic requirements and application details.",
      points: [
        "Detailed job descriptions",
        "Custom eligibility requirements",
        "Centralised job management",
      ],
    },
    {
      icon: Target,
      number: "02",
      title: "Focus on relevant talent",
      description:
        "Review applications with the information that matters. Access candidate details and evaluate applicants against the requirements of the role.",
      points: [
        "Structured applicant information",
        "Academic and skill visibility",
        "More organised candidate review",
      ],
    },
    {
      icon: Users,
      number: "03",
      title: "Manage the candidate journey",
      description:
        "Keep applicants organised as they move through the recruitment process, with a dedicated space to review and manage applications.",
      points: [
        "Applicant management",
        "Candidate status updates",
        "Centralised recruitment records",
      ],
    },
    {
      icon: CalendarDays,
      number: "04",
      title: "Coordinate interviews",
      description:
        "Organise interview schedules and manage candidate interview details through a connected recruitment workspace.",
      points: [
        "Interview scheduling",
        "Candidate-specific interview details",
        "Organised interview records",
      ],
    },
  ];

  const advantages = [
    {
      icon: Layers3,
      title: "One Connected Workspace",
      description:
        "Bring job listings, applicants and interview activities together instead of managing information across disconnected tools.",
    },
    {
      icon: BrainCircuit,
      title: "Better Candidate Insights",
      description:
        "Use structured student profiles and resume intelligence to gain a clearer understanding of candidate qualifications.",
    },
    {
      icon: Workflow,
      title: "A Structured Hiring Journey",
      description:
        "Keep recruitment stages organised from the initial job listing through candidate review and interview coordination.",
    },
    {
      icon: Clock3,
      title: "Less Administrative Friction",
      description:
        "Reduce repetitive coordination and information handling through a more organised digital recruitment process.",
    },
  ];

  const hiringStages = [
    {
      icon: FileSearch,
      title: "Discover",
      description: "Review candidate profiles and submitted applications.",
    },
    {
      icon: Target,
      title: "Evaluate",
      description: "Assess applicants against the role requirements.",
    },
    {
      icon: Video,
      title: "Interview",
      description: "Coordinate interview schedules and candidate details.",
    },
    {
      icon: BadgeCheck,
      title: "Conclude",
      description: "Update recruitment outcomes and candidate progress.",
    },
  ];

  const reveal = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.13,
      },
    },
  };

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
            className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-purple-200/40 blur-[120px]"
          />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm"
              >
                <Building2 size={16} />
                The Recruiter Experience
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="mt-8 text-5xl font-extrabold leading-[1.13] tracking-tight text-slate-900 sm:text-6xl xl:text-7xl"
              >
                Hiring Starts
                <span className="mt-2 block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  With the Right Connection.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-8 max-w-xl text-lg leading-8 text-slate-500"
              >
                A dedicated digital workspace for campus recruitment.
                Discover talent, manage applications and coordinate
                hiring activities through a more connected approach
                to finding the right candidates.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <Link
                  to="/register"
                  className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  Explore PlaceSync
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="#recruitment"
                  className="rounded-xl border border-slate-200 bg-white px-8 py-4 font-semibold text-slate-700 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:text-blue-600"
                >
                  Explore the Process
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-500" />
                  Organised hiring
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-500" />
                  Candidate visibility
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-green-500" />
                  Virtual coordination
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 65, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto w-full max-w-xl"
            >
              <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-r from-blue-200/60 via-purple-200/60 to-cyan-200/60 blur-2xl" />

              <div className="relative rounded-3xl border border-white bg-white p-6 shadow-[0_25px_80px_rgba(79,70,229,0.14)] sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                  <div>
                    <p className="text-sm text-slate-400">
                      Recruiter workspace
                    </p>
                    <h2 className="mt-1 text-2xl font-extrabold text-slate-800">
                      Hiring Overview
                    </h2>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600">
                    <Building2 size={25} />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  {[
                    {
                      icon: BriefcaseBusiness,
                      title: "Job Management",
                      text: "Publish and organise opportunities",
                      color: "bg-blue-50 text-blue-600",
                    },
                    {
                      icon: Users,
                      title: "Candidate Review",
                      text: "Access applicant information",
                      color: "bg-purple-50 text-purple-600",
                    },
                    {
                      icon: CalendarDays,
                      title: "Interview Planning",
                      text: "Coordinate interview activities",
                      color: "bg-cyan-50 text-cyan-600",
                    },
                    {
                      icon: ClipboardCheck,
                      title: "Application Tracking",
                      text: "Manage candidate progress",
                      color: "bg-green-50 text-green-600",
                    },
                  ].map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 + index * 0.13 }}
                        whileHover={{ y: -5 }}
                        className="rounded-2xl border border-slate-100 bg-[#FAFBFF] p-4"
                      >
                        <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                          <Icon size={20} />
                        </div>
                        <h3 className="text-sm font-bold text-slate-800">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-slate-500">
                          {item.text}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-5 text-white">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
                      <BrainCircuit size={22} />
                    </div>
                    <div>
                      <p className="font-bold">Talent Intelligence</p>
                      <p className="mt-1 text-xs text-blue-100">
                        Understand candidate profiles with greater clarity.
                      </p>
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                  className="absolute -right-4 top-28 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl sm:flex"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Connected workflow
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Recruitment in one workspace
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-white px-6 py-24 lg:px-10">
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
                <Sparkles size={15} />
                A smarter recruitment experience
              </span>

              <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Every Stage.
                <span className="mt-2 block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Better Connected.
                </span>
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-500">
                A recruitment process is more than finding applicants.
                It is about making each stage easier to manage and every
                hiring interaction more structured.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {advantages.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    variants={reveal}
                    transition={{ duration: 0.55 }}
                    whileHover={{ y: -8 }}
                    className="group rounded-3xl border border-slate-100 bg-[#FAFBFF] p-7 transition-all duration-300 hover:border-blue-100 hover:bg-white hover:shadow-xl hover:shadow-blue-100/40"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600 transition duration-300 group-hover:scale-110">
                      <Icon size={26} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section id="recruitment" className="scroll-mt-24 px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-700">
                  The hiring journey
                </span>

                <h2 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
                  From Talent Discovery
                  <span className="mt-2 block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    To the Final Decision.
                  </span>
                </h2>

                <p className="mt-6 text-lg leading-8 text-slate-500">
                  Keep the recruitment journey structured. Review
                  applications, evaluate candidates, coordinate
                  interviews and maintain visibility over hiring
                  progress through one connected process.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    "Clearer visibility into candidate information",
                    "A dedicated workspace for hiring activities",
                    "More organised communication of recruitment progress",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-green-500"
                      />
                      <p className="text-sm font-medium leading-6 text-slate-600">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={stagger}
                className="relative"
              >
                <div className="absolute left-7 top-8 h-[calc(100%-64px)] w-px bg-gradient-to-b from-blue-300 via-purple-300 to-green-300" />

                <div className="space-y-5">
                  {hiringStages.map((stage, index) => {
                    const Icon = stage.icon;

                    return (
                      <motion.div
                        key={stage.title}
                        variants={reveal}
                        transition={{ duration: 0.55 }}
                        className="relative flex gap-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                      >
                        <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 text-blue-600">
                          <Icon size={25} />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <h3 className="font-bold text-slate-800">
                              {stage.title}
                            </h3>
                            <span className="text-xs font-bold text-slate-300">
                              0{index + 1}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-6 text-slate-500">
                            {stage.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-100 bg-white px-6 py-24 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mx-auto max-w-3xl text-center"
            >
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                Designed for modern hiring
              </p>

              <h2 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
                Less Fragmentation.
                <span className="mt-2 block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  More Focus on Talent.
                </span>
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-500">
                PlaceSync creates a structured connection between
                institutional talent and recruiter workflows,
                giving hiring teams a clearer way to manage campus
                recruitment.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-14 grid gap-5 md:grid-cols-3"
            >
              {[
                {
                  icon: GraduationCap,
                  title: "Institutional Talent",
                  description:
                    "Access structured student profiles and academic information.",
                },
                {
                  icon: Network,
                  title: "Connected Coordination",
                  description:
                    "Work within a placement ecosystem that connects recruiters and placement teams.",
                },
                {
                  icon: ChartNoAxesCombined,
                  title: "Informed Hiring",
                  description:
                    "Use organised candidate and recruitment information to support hiring decisions.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -6 }}
                    className="rounded-3xl bg-[#F8F9FF] p-8 text-center transition hover:shadow-xl hover:shadow-indigo-100/40"
                  >
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                      <Icon size={26} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        <section className="px-6 py-24 lg:px-10">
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
                A Better Way to Approach Campus Hiring.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
                Explore a connected recruitment workspace designed
                around talent, organisation and meaningful hiring
                decisions.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  to="/register"
                  className="group inline-flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  Get Started
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/features"
                  className="rounded-xl border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Features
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

export default Companies;