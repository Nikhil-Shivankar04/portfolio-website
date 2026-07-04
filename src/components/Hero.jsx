
import profile from "../assets/images/profile.jpg";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section
    id="home"
    className="min-h-screen flex items-center justify-center bg-slate-950 text-white px-6 pt-24 md:pt-0"
  >
      <div className="max-w-7xl mx-auto w-full">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

        
      <div className="flex justify-center mt-6 md:mt-0">

<motion.div
  animate={{
    y: [0, -12, 0],
  }}
  transition={{
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="relative"
>

  {/* Glow */}
  <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-3xl scale-110"></div>

  <img
    src={profile}
    alt="Nikhil Shivankar"
    className="
      relative
w-[200px]
h-[200px]
sm:w-[240px]
sm:h-[240px]
md:w-[320px]
md:h-[320px]
      object-cover
      rounded-full
      border
      border-white/20
      shadow-[0_0_40px_rgba(255,255,255,0.08)]
      hover:scale-105
      transition-all duration-500
    "
  />

</motion.div>

</div>
          {/* Right Side */}
          <div className="text-center md:text-left">

            <p className="text-cyan-400 font-medium mb-3">
              Hello, I'm
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">
              Nikhil Shivankar
            </h1>

            <div className="mt-2">
  <TypeAnimation
    sequence={[
      "MERN Stack Developer",
      2000,
      "Java Full Stack Developer",
      2000,
      "Cloud & Security Enthusiast",
      2000,
    ]}
    wrapper="span"
    speed={50}
    repeat={Infinity}
    className="
    text-lg
    sm:text-xl
    md:text-2xl
    font-semibold
    text-cyan-400
    tracking-wide
    block
    min-h-[40px]
  "
  />
</div>

<p className="text-slate-400 mt-4 text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
              MCA student passionate about building modern web applications,
              solving real-world problems, and continuously learning new
              technologies in full-stack development.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-5 mt-8">

              <a
                href="/Nikhil_Shivankar_Resume.pdf"
                target="_blank"
                rel="noreferrer"
               className="w-full sm:w-auto px-8 py-3 bg-cyan-400 text-black font-semibold rounded-xl hover:scale-105 transition duration-300"
              >
                Download Resume
              </a>

              <a
                href="#projects"
               className="w-full sm:w-auto px-8 py-3 border border-cyan-400 text-cyan-400 rounded-xl hover:bg-cyan-400 hover:text-black transition duration-300"
              >
                View Projects
              </a>

            </div>

            {/* Social Links */}
            <div className="flex justify-center md:justify-start gap-5 mt-8">

              <a
                href="https://github.com/Nikhil-Shivankar04"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400 hover:scale-110 transition-all duration-300"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://linkedin.com/in/nikhilshivankar"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400 hover:scale-110 transition-all duration-300"
              >
                <FaLinkedin size={20} />
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;