import "../App.css"
import { MdOutlineSchool } from "react-icons/md";
import { RiSchoolFill } from "react-icons/ri";
import Project from "./Project";
import { useState } from "react";
import Navbar from "./Navbar";

function Home() {

  return (
    <>
    
     <Navbar/>

      {/* Hero Section */}
      <section className="pt-32 max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="flex justify-center">
          <img
            src="https://tse3.mm.bing.net/th/id/OIP.9gx1LHpV9_PqoXWEDM5GYwHaHa?pid=Api&P=0&h=180"
            alt="profile"
            className="w-60 md:w-72 rounded-full border-4 border-teal-500 shadow-lg"
          />
        </div>

        <div className="flex flex-col items-center text-center text-white gap-3">
          <p className="text-2xl md:text-3xl">Hello I'm</p>
          <h2 className="text-4xl md:text-5xl font-bold text-teal-400">Vidhi Ghadiya</h2>
          <p className="text-xl md:text-2xl font-medium">Full Stack Developer</p>
          <a
            href="/vidhi_ghadiya.pdf"
            download
            className="bg-teal-500 px-5 py-2 rounded-lg mt-4 hover:bg-teal-600"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="aboutme" className="text-center max-w-5xl mx-auto mt-12 p-6 text-white">
        <h2 className="text-3xl md:text-4xl font-bold underline underline-offset-8">About Myself</h2>
        <p className="text-left mt-6 leading-relaxed">
          Hi, I'm Vidhi Ghadiya, a Full Stack Developer with a commerce background (B.Com). Passionate about technology,
          I upskilled through a full stack development course and gained hands-on experience with HTML, CSS, Bootstrap,
          Tailwind CSS, JavaScript, React.js, Node.js, Express, and MongoDB. I enjoy building responsive, user-friendly
          web applications with clean and efficient code. My goal is to grow in a forward-thinking company while
          contributing to impactful projects and innovative solutions.
        </p>
      </section>

      {/* Education Section */}
      <section className="text-center max-w-5xl mx-auto mt-12 p-6 text-white">
        <h2 className="text-3xl md:text-4xl font-bold underline underline-offset-8">Education</h2>

        <div className="flex flex-wrap gap-6 justify-center mt-10">
          <div className="w-80 border border-teal-500 bg-gray-800 p-5 rounded-xl shadow-md hover:scale-105 transition-transform">
            <MdOutlineSchool className="mx-auto text-6xl text-teal-400" />
            <h3 className="text-2xl font-semibold mt-2">School</h3>
            <p className="mt-2">Secondary School • Gujarat Board • 2020 • 78%</p>
            <p className="mt-2">Higher Secondary • Gujarat Board • 2020 • 87%</p>
          </div>

          <div className="w-80 border border-teal-500 bg-gray-800 p-5 rounded-xl shadow-md hover:scale-105 transition-transform">
            <RiSchoolFill className="mx-auto text-6xl text-teal-400" />
            <h3 className="text-2xl font-semibold mt-2">College</h3>
            <p className="mt-2">Bachelor of Commerce (B.Com)</p>
            <p>Saurashtra University • 2025</p>
            <p>First Class with Distinction</p>
          </div>
        </div>
      </section>

      <Project/>

      {/* Skills */}
      <section id="skills" className="text-center max-w-5xl mx-auto mt-12 p-6 text-white">
        <h2 className="text-3xl md:text-4xl font-bold underline underline-offset-8">Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-6">
          {["HTML","CSS","C Programming","Bootstrap","jQuery","JavaScript","React.js","Tailwind CSS","Node.js","Express.js","MongoDB"]
            .map((skill) => (
              <span key={skill} className="bg-teal-500 text-white px-3 py-2 rounded-lg shadow text-sm md:text-base">
                {skill}
              </span>
            ))}
        </div>
      </section>

      {/* Certification */}
      <section className="text-center max-w-5xl mx-auto mt-12 p-6 text-white">
        <h2 className="text-3xl md:text-4xl font-bold underline underline-offset-8">Certification</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 mt-10">
          <div className="text-center">
            <img src="/image/certificate1.png" alt="Certificate 1" className="w-80 md:w-96 rounded-lg shadow-md" />
            <div className="mt-3">
              <a href="/image/certificate1.png" target="_blank" className="px-4 py-2 bg-teal-500 text-white rounded-md">View</a>
            </div>
          </div>
          <div className="text-center">
            <img src="/image/certificate2.png" alt="Certificate 2" className="w-80 md:w-96 rounded-lg shadow-md" />
            <div className="mt-3">
              <a href="/image/certificate2.png" target="_blank" className="px-4 py-2 bg-teal-500 text-white rounded-md">View</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="text-center max-w-5xl mx-auto mt-12 p-6 text-white">
        <h2 className="text-3xl md:text-4xl font-bold underline underline-offset-8">Contact Me</h2>
        <form className="flex flex-col gap-4 mt-6 text-black">
          <input type="text" placeholder="Enter your name" className="w-full py-2 px-3 rounded-lg" />
          <input type="email" placeholder="Enter your email" className="w-full py-2 px-3 rounded-lg" />
          <textarea placeholder="Enter your message" className="w-full py-2 px-3 rounded-lg"></textarea>
          <button type="submit" className="bg-teal-500 text-white py-2 rounded-lg hover:bg-teal-600">
            Submit
          </button>
        </form>
      </section>
    </>
  );
}

export default Home;
