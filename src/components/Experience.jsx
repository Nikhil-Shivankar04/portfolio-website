import { motion } from "framer-motion";

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#020617] text-white py-24 px-6 "
    >
      
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold"
          >
            Experience
          </motion.h2>

          <motion.div
  initial={{ width: 0 }}
  whileInView={{ width: "160px" }}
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

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-slate-800/70 backdrop-blur-sm border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(34,211,238,0.12)] transition-all duration-300"
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-start">

            <div>
              <h3 className="text-3xl font-bold text-cyan-400">
                Full Stack Developer Intern
              </h3>

              <p className="text-xl text-slate-200 mt-2">
                Regent Atlas Infotech
              </p>
            </div>

            <div className="mt-4 md:mt-0 text-slate-400">
              Jan 2026 – Present
            </div>

          </div>

          <div className="mt-8 space-y-4 text-slate-300">

            <p>
              • Contributing to full-stack application development and backend services.
            </p>

            <p>
              • Working on API integration, database operations, and secure software development practices.
            </p>

            <p>
            • Developed{" "}
            <span className="text-cyan-400 font-semibold">
             AASL (API Access Security Layer)
            </span>
           , a middleware-based security solution for protecting APIs and web applications.
           </p>

            <p>
              • Implemented authentication, request validation, threat detection, and logging mechanisms.
            </p>

            <p>
              • Utilized Rust, Rocket Framework, and PostgreSQL to build secure and scalable solutions.
            </p>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Experience;