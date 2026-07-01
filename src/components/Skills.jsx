import { motion } from "framer-motion";

function Skills() {
const skills = [
{
category: "Programming Languages",
items: ["Java", "JavaScript", "Python", "Rust", "C", "C++"],
},
{
category: "Frontend",
items: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Bootstrap"],
},
{
category: "Backend Technologies",
items: ["Node.js", "Express.js", "JSP & Servlet", "PHP"],
},
{
category: "Frameworks",
items: ["Spring Boot", "Django", "Flask", "Rocket Framework"],
},
{
category: "Databases",
items: ["MySQL", "MongoDB", "PostgreSQL"],
},
{
category: "Tools & Platforms",
items: ["Git", "GitHub", "Postman", "VS Code", "AWS", "Linux"],
},
];

return ( <section
   id="skills"
   className="bg-[#020617] text-white py-24 px-6"
 > <div className="max-w-6xl mx-auto">
{/* Heading */}
<motion.div
initial={{ opacity: 0, y: 30 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.7 }}
viewport={{ once: true }}
className="mb-14"
> <h2 className="text-4xl md:text-6xl font-bold">
Skills </h2>


    <div className="w-40 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent mt-4 mb-2"></div>    </motion.div>

    {/* Skills Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skills.map((skill, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="h-full bg-slate-800/70 border border-slate-700 rounded-3xl p-6 backdrop-blur-sm hover:border-cyan-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.12)] transition-all duration-300"
        >
          <h3 className="text-2xl font-bold text-cyan-400 mb-5">
            {skill.category}
          </h3>

          <div className="flex flex-wrap gap-3">
            {skill.items.map((item, i) => (
              <span
                key={i}className="px-3 py-1.5 rounded-full bg-slate-900/60 border border-slate-700 text-slate-300 text-sm hover:border-cyan-400 hover:text-cyan-400 hover:bg-slate-900 transition-all duration-300"
               
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

);
}

export default Skills;
