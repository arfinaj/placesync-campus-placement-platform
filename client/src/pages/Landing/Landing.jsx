import Navbar from "../../layouts/Navbar";
import Hero from "./Hero";
import ProblemSection from "./ProblemSection";
import SolutionTimeline from "../../components/landing/SolutionTimeline";
import Features from "./features";
import Companies from "./Companies";
import About from "./About";

function Landing() {
  return (
    <>
      <Navbar />
       <Hero />
       <Features/>
       <Companies/>
       <About/>
    </>
  );
}

export default Landing;