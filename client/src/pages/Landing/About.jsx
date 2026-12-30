import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Network,
  Sparkles,
  Users,
  Workflow,
  Puzzle,
} from "lucide-react";
import Navbar from "../../layouts/Navbar";

function About() {
  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  const sections = [
    {
      icon: Users,
      title: "Three connected roles",
      description:
        "Dedicated spaces for students, recruiters and placement coordinators, with access based on their responsibilities.",
    },
    {
      icon: Workflow,
      title: "One recruitment workflow",
      description:
        "Job postings, applications, eligibility review and interview coordination brought into a structured process.",
    },
    {
      icon: Network,
      title: "Centralised coordination",
      description:
        "A shared platform designed to make placement information easier to manage, access and follow.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FF] text-slate-800">
    <Navbar/>
      <main>
        <section className="relative overflow-hidden px-6 py-24 text-center lg:py-32">
          <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-200/30 blur-3xl" />

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-4xl"
          >
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600 shadow-sm">
              <Sparkles size={14} />
              About PlaceSync
            </div>

            <h1 className="mt-8 text-5xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Bringing campus recruitment
              <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                into one connected space.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
              PlaceSync is a campus placement management platform designed to
              simplify coordination between students, recruiters and placement
              coordinators through a structured digital workflow.
            </p>

            <div className="mt-9 flex justify-center">
              <Link
                to="/features"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1"
              >
                Explore the platform
                <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>
        </section>

        <section className="bg-white px-6 py-20 lg:px-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-5xl text-center"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              The idea
            </p>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              A real administrative challenge. A practical digital solution.
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-500">
              The idea for PlaceSync came from observing the administrative
              side of campus placements. Managing student details, company
              requirements, eligibility and recruitment updates across
              different channels can make coordination demanding. I saw an
              opportunity to bring these activities together in one organised
              system and chose to develop that idea as my major project.
            </p>
          </motion.div>
        </section>

        <section className="px-6 py-20 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mb-12 text-center"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
                What PlaceSync brings together
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                One platform. Three perspectives.
              </h2>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-3">
              {sections.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: index * 0.12 }}
                    className="rounded-3xl border border-slate-200/80 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 text-indigo-600">
                      <Icon size={24} />
                    </div>

                    <h3 className="mt-6 text-lg font-extrabold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-y border-indigo-100 bg-white px-6 py-20 lg:px-10">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                <Code2 size={14} />
                Project Contributor
              </div>

              
<div className="relative overflow-hidden rounded-[2rem] border border-indigo-100/80 bg-gradient-to-br from-white via-[#F8F9FF] to-[#EEF0FF] p-9 text-slate-800 shadow-[0_20px_50px_rgba(79,70,229,0.10)]">
  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-200/30 blur-3xl" />
  <div className="relative">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50 text-indigo-600 shadow-sm">
      <Puzzle size={32} strokeWidth={1.7} />
    </div>

    <p className="mt-12 text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">
      PlaceSync · Major Project
    </p>

    <h2 className="mt-4 text-5xl font-extrabold tracking-tight text-slate-900">
      Arfina J<span className="text-indigo-500">.</span>
    </h2>

    <p className="mt-4 text-sm font-medium text-slate-500">
      Computer Science &amp; Engineering
    </p>
  </div>
</div>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
               
              </p>

              <h3 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900">
                The thought process behind PlaceSync.
              </h3>

              <p className="mt-6 text-sm leading-8 text-slate-500 sm:text-base">
           Seeing these challenges firsthand at my college, I wanted to create a system that brought everyone onto the same page, rather than having placement activities managed in disconnected ways.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-500 sm:text-base">
                While planning the platform, I made deliberate choices about how each role should interact with it, what information should be easy to access, and how the overall experience should feel. I focused on keeping the interface clean, the navigation straightforward and the features relevant to the actual placement process. 
              </p>
            </motion.div>
          </div>
        </section>

        <section className="px-6 py-20 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl rounded-[2rem] bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 px-8 py-14 text-center shadow-2xl shadow-indigo-200/60 sm:px-14"
          >
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Explore a more organised approach to placements.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-indigo-100">
              Discover how the different parts of campus recruitment come
              together in PlaceSync.
            </p>

            <Link
              to="/features"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:-translate-y-1"
            >
              View platform features
              <ArrowRight size={17} />
            </Link>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-6 py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <Link to="/" className="text-xl font-extrabold text-slate-900">
            Place<span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Sync</span>
          </Link>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} PlaceSync. Campus placement management.
          </p>

          <Link
            to="/"
            className="text-xs font-semibold text-slate-500 transition hover:text-indigo-600"
          >
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default About;