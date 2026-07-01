

import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
    title: "WellVriddha",
    image: "/projects/wellvriddha.jpg",
    description:
    "A web platform designed for senior citizens featuring yoga sessions, meditation guidance, secure fund management, and wellness-focused resources.",
    tech: "Java • JSP • Servlet • MySQL",
    github: "https://github.com/Nikhil-Shivankar04/WellVriddha",
    },
    {
    title: "ShopSphere",
    image: "/projects/shopsphere.jpg",
    description:
    "A MERN stack e-commerce platform featuring authentication, product management, shopping cart functionality, and responsive design.",
    tech: "MongoDB • Express • React • Node.js",
    github: "https://github.com/Nikhil-Shivankar04/ShopSphere",
    },
    {
    title: "Wanderlust",
    image: "/projects/wanderlust.jpg",
    description:
    "A full-stack accommodation booking platform inspired by Airbnb with property listing, CRUD operations, image uploads, and user authentication.",
    tech: "Node.js • Express.js • MongoDB • EJS",
    github: "https://github.com/Nikhil-Shivankar04/Wanderlust",
    },
    {
    title: "HealthPulse",
    image: "/projects/healthpulse.jpg",
    description:
    "A healthcare-focused web application designed to manage patient information and health records through an intuitive interface.",
    tech: "HTML • CSS • JavaScript • Python • ML",
    github: "https://github.com/sakxhii/healthpulse",
    },
    {
    title: "NewsHub",
    image: "/projects/newshub.jpg",
    description:
    "News portal providing categorized news content with responsive navigation and clean user experience.",
    tech: "HTML • CSS • JavaScript • PHP",
    github: "https://github.com/Nikhil-Shivankar04/NewsHub",
    },
    {
    title: "Spotify Clone",
    image: "/projects/spotify.jpg",
    description:
    "Frontend clone of Spotify featuring music dashboard UI, playlists, and responsive design.",
    tech: "HTML • CSS",
    github: "https://github.com/Nikhil-Shivankar04/Spotify-Clone",
    },
    {
    title: "Nikk Photography",
    image: "/projects/nikk.jpg",
    description:
    "Professional photography portfolio website showcasing galleries, responsive layouts, and modern visual presentation.",
    tech: "HTML • CSS",
    github: "https://github.com/Nikhil-Shivankar04/Nikk-Photography",
    },
    ];
    

return ( <section
   id="projects"
   className="bg-[#020617] text-white py-24 px-6"
 > <div className="max-w-6xl mx-auto">
{/* Heading */}
<motion.div
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.7 }}
viewport={{ once: true }}
className="mb-14"
> <h2 className="text-5xl md:text-6xl font-bold">
Projects </h2>
<div className="w-40 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent mt-4 mb-2"></div> 
    </motion.div>

    {/* Projects Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="h-full flex flex-col bg-slate-800/70 border border-slate-700 rounded-3xl overflow-hidden hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] transition-all duration-300"
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-52 object-cover"
          />

<div className="p-6 flex flex-col flex-grow">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              {project.title}
            </h3>

            <p className="text-slate-300 leading-7 text-sm mb-5 flex-grow">
              {project.description}
            </p>

            <p className="text-sm text-slate-400 mb-6">
              {project.tech}
            </p>

            <div className="flex justify-end">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.58 7.58 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

);
}

export default Projects;
