import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import { Link } from "react-scroll";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-violet-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-500/30 text-brand-300 text-sm font-medium"
          >
            <Terminal size={16} />
            <span>Available for new projects</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6"
          >
            We build fast, modern, and{" "}
            <span className="text-gradient">scalable web applications</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl"
          >
            A team of full-stack developers helping startups and businesses grow with powerful, high-converting digital solutions.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="projects"
              spy={true}
              smooth={true}
              offset={-70}
              className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-medium flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 cursor-pointer"
            >
              View Projects
              <ArrowRight size={18} />
            </Link>
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-70}
              className="px-8 py-4 glass hover:bg-slate-800 text-white rounded-full font-medium transition-all cursor-pointer"
            >
              Hire Us
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
