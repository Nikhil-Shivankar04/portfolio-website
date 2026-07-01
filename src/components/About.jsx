import { motion } from "framer-motion";

function About() {
  return (
   
    <section
  id="about"
  className="bg-[#020617] text-white py-16 px-6 "

>
{/* <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-20"></div> */}
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
           className="text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            About Me
          </motion.h2>

          <motion.div
  initial={{ width: 0 }}
  whileInView={{ width: "180px" }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="
    h-px
    mt-4
    bg-gradient-to-r
    from-transparent
    via-white/40
    to-transparent
  "
/>
        </div>

        {/* Content */}
        <p className="max-w-4xl text-base md:text-lg text-slate-300 leading-7 mb-8">
          I'm{" "}
          <span className="text-cyan-400 font-semibold">
            Nikhil Shivankar
          </span>
          , a Full Stack Developer focused on building scalable web
          applications, modern backend systems, and secure digital
          solutions.
        </p>

        <p className="max-w-4xl text-base md:text-lg text-slate-300 leading-7 mb-8">
          Through academic research, personal projects, and practical
          development experience, I have worked on full-stack applications,
          developer tools, content platforms, and wellness-focused systems.
          My work focuses on creating efficient, maintainable, and
          user-centric software solutions that solve real-world problems.
        </p>

        <p className="max-w-4xl text-base md:text-lg text-slate-300 leading-7 mb-8">
          Beyond development, I actively explore application security,
          cloud computing, and intelligent systems. I continuously invest
          in learning emerging technologies, improving system design skills,
          and contributing to projects that create meaningful impact.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mt-8 md:mt-12">

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="h-full bg-slate-800/70 border border-slate-700 rounded-3xl p-6 md:p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >
            <h3 className="text-cyan-400 text-xl md:text-2xl font-bold mb-4">
              Education
            </h3>

            <p className="text-slate-200 text-base md:text-lg">
              MCA
            </p>

            <p className="text-slate-400 mt-2">
              CGPA: 8.51
            </p>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="h-full bg-slate-800/70 border border-slate-700 rounded-3xl p-6 md:p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >
           <h3 className="text-cyan-400 text-xl md:text-2xl font-bold mb-4">
              Experience
            </h3>

            <p className="text-slate-200 text-base md:text-lg">
              Full Stack Development
            </p>

            <p className="text-slate-400 mt-2">
              Internship & Project Experience
            </p>
          </motion.div>

          {/* Core Expertise */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-full bg-slate-800/70 border border-slate-700 rounded-3xl p-6 md:p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >
            <h3 className="text-cyan-400 text-xl md:text-2xl font-bold mb-4">
              Core Expertise
            </h3>

            <p className="text-slate-200 text-base md:text-lg">
              MERN Stack Development
            </p>

            <p className="text-slate-400 mt-2">
              Cloud & Application Security
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;