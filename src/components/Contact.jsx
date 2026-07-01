import { motion } from "framer-motion";
import { MdEmail } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";
import { Send } from "lucide-react";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#020617] text-white py-16 px-6 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Contact Me
          </h2>

          <div className="mt-4 w-40">
            <div className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          </div>

          <p className="text-slate-400 mt-6 text-lg max-w-2xl">
            Let's connect and build something amazing together.
          </p>
        </motion.div>

        {/* Main Card */}
        <div className="grid lg:grid-cols-2 gap-8 bg-slate-900/40 border border-slate-800 rounded-3xl p-6 md:p-8
hover:border-cyan-400
hover:shadow-[0_0_35px_rgba(34,211,238,0.15)]
hover:-translate-y-1
transition-all duration-300">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">
              Let's Connect
            </h3>

            <div className="w-20 h-1 bg-cyan-400 rounded-full mb-6"></div>

            <p className="text-slate-400 leading-8 mb-8">
              I'm always interested in discussing new projects,
              internship opportunities, full-stack development,
              and innovative ideas. Feel free to reach out.
            </p>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <MdEmail className="text-cyan-400 text-3xl" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-slate-400">
                    nikhilshivankar81@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <HiLocationMarker className="text-cyan-400 text-3xl" />
                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-slate-400">
                    Pune, Maharashtra, India
                  </p>
                </div>
              </div>

            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-10">

              <a
                href="https://linkedin.com/in/nikhil-shivankar-b505ab230"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
              >
                <FaLinkedin size={24} />
              </a>

              <a
                href="https://github.com/Nikhil-Shivankar04"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="mailto:nikhilshivankar81@gmail.com"
                className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
              >
                <MdEmail size={24} />
              </a>

            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form
  action="https://formspree.io/f/xzdlaowp"
  method="POST"
  className="space-y-5"
>
<input
  type="hidden"
  name="_subject"
  value="New Portfolio Contact Message"
/>
<input
  type="text"
  name="name"
  required
  placeholder="Your Name"
  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400"
/>

<input
  type="email"
  name="email"
  required
  placeholder="Your Email"
  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400"
/>

<textarea
  name="message"
  required
  rows="6"
  placeholder="Your Message"
  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 resize-none focus:outline-none focus:border-cyan-400"
/>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 w-full py-3 bg-cyan-500 text-slate-950 font-semibold rounded-xl hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.35)] transition-all duration-300"
              >
                <Send size={18} />
                Send Message
              </button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Contact;