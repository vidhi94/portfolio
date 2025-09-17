import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
       
        <h1 className="text-2xl md:text-3xl font-bold">Vidhi Ghadiya</h1>

        <ul className="hidden md:flex gap-6 text-lg">
          <li><a href="#aboutme" className="hover:text-teal-400">About Me</a></li>
          <li><a href="#project" className="hover:text-teal-400">Project</a></li>
          <li><a href="#skills" className="hover:text-teal-400">Skills</a></li>
          <li><a href="#contact" className="hover:text-teal-400">Contact</a></li>
        </ul>

        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl focus:outline-none">{open ? "✖" : "☰"}</button>
      </div>

      {open && (
        <div className="md:hidden bg-gray-800">
          <ul className="flex flex-col gap-4 px-6 py-4 text-lg">
            <li><a href="#aboutme" className="hover:text-teal-400" onClick={() => setOpen(false)}>About Me</a></li>
            <li><a href="#project" className="hover:text-teal-400" onClick={() => setOpen(false)}>Project</a></li>
            <li><a href="#skills" className="hover:text-teal-400" onClick={() => setOpen(false)}>Skills</a></li>
            <li><a href="#contact" className="hover:text-teal-400" onClick={() => setOpen(false)}>Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar
