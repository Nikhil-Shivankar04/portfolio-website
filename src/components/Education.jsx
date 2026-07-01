import { motion } from "framer-motion";

function Education() {
  return (
    <section
    id="education"
    className="bg-[#020617] text-white py-16 md:py-20 px-6"
  >
    {/* <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-20"></div> */}
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
           className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Education & Certifications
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

          {/* MCA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="h-full bg-slate-800/70 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-3">
              MCA
            </h3>

            <p className="text-slate-200">
              Dr. D. Y. Patil Institute of MCA, Akurdi
            </p>

            <p className="text-slate-400 mt-4">
              CGPA: 8.51
            </p>

            <p className="text-slate-500 mt-2">
              Expected 2026
            </p>
          </motion.div>

          {/* BCA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="h-full bg-slate-800/70 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-3">
              BCA
            </h3>

            <p className="text-slate-200">
              Dr. Ambedkar College, Nagpur
            </p>

            <p className="text-slate-400 mt-4">
              78.93%
            </p>

            <p className="text-slate-500 mt-2">
              Graduated 2023
            </p>
          </motion.div>

          {/* NPTEL */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="h-full bg-slate-800/70 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-3">
              Programming in Java
            </h3>

            <p className="text-slate-200">
              NPTEL
            </p>

            <p className="text-slate-400 mt-4">
              Score: 93/100
            </p>

            <p className="text-slate-500 mt-2">
              2025
            </p>
          </motion.div>

          {/* DSA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="h-full bg-slate-800/70 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-cyan-400 mb-3">
              Alpha (DSA with Java)
            </h3>

            <p className="text-slate-200">
              Apna College
            </p>

            <p className="text-slate-400 mt-4">
              Data Structures & Algorithms
            </p>

            <p className="text-slate-500 mt-2">
              Completed
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Education;