import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md z-50">

      <div className="px-6 py-4 flex justify-between items-center">

        <h1 className="text-xl font-bold text-cyan-400">
          Nikhil Shivankar
        </h1>
      
        <ul className="hidden md:flex gap-6 text-slate-300">
  <li><a href="#about">About</a></li>
  <li><a href="#education">Education</a></li>
  <li><a href="#experience">Experience</a></li>
  <li><a href="#projects">Projects</a></li>
  <li><a href="#skills">Skills</a></li>
  <li><a href="#achievements">Achievements</a></li>
  <li><a href="#contact">Contact</a></li>
</ul>
   
        {/* Mobile Icon */}
        <button
          className="md:hidden text-white text-xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
  <ul className="md:hidden flex flex-col gap-4 px-6 py-4 bg-slate-900 text-slate-300">
    <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
    <li><a href="#education" onClick={() => setMenuOpen(false)}>Education</a></li>
    <li><a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a></li>
    <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
    <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
    <li><a href="#achievements" onClick={() => setMenuOpen(false)}>Achievements</a></li>
    <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
  </ul>
)}
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
    </nav>
  );
}

export default Navbar;