import project1img from '../Images/project1.png'
import project2img from '../Images/project2.png'
import project3img from '../Images/project3.png'
import project4img from '../Images/project4.png'
import project5img from '../Images/project5.png'
import project6img from '../Images/project6.png'

const ProjectDetails = [
  {
    img: project1img,
    title: "Password Generator",
    desc: "React app to generate secure passwords with copy, length, and character options.",
    github: "https://github.com/vidhi94/password",
    demo: "https://roaring-tanuki-f0b52e.netlify.app/",
    hasDemo: true,
  },
  {
    img: project2img,
    title: "Tic-Tac-Toe",
    desc: "A classic two-player Tic-Tac-Toe game with win and draw detection.",
    github: "https://github.com/vidhi94/Tic-Tac-Toe-project",
    demo: "https://willowy-florentine-a4ccf7.netlify.app/",
    hasDemo: true,
  },
  {
    img: project3img,
    title: "Weather",
    desc: "A React Weather App that shows real-time weather updates using API.",
    github: "https://github.com/vidhi94/Weather-project",
    demo: "https://reliable-gelato-01c80d.netlify.app/",
    hasDemo: true,
  },
  {
    img: project4img,
    title: "Calculator",
    desc: "A simple calculator built with HTML, CSS and JavaScript for basic arithmetic operations.",
    github: "https://github.com/vidhi94/Calculator-project",
    demo: "https://chipper-kheer-a9925d.netlify.app/",
    hasDemo: true,
  },
  {
    img: project5img,
    title: "Movie Watchlist",
    desc: "A React Movie Watchlist app with add, delete, and total movies count features.",
    github: "https://github.com/vidhi94/To-do-project",
    demo: "https://chipper-kheer-a9925d.netlify.app/",
    hasDemo: true,
  },
  {
    img: project6img,
    title: "Product Form",
    desc: "A Node.js and MongoDB app to add, update, delete, and view products with images.",
    github: "https://github.com/vidhi94/product-project",
    demo: "",
    hasDemo: false,
  },
]

const Project = () => {
  return (
    <>
      <div className="text-center max-w-5xl mx-auto mt-3 p-4" id="project">
        <p className="text-4xl font-bold underline underline-offset-8">Projects</p>
      </div>

      <div className="flex flex-wrap justify-center gap-5 mt-6">
        {ProjectDetails.map((project, index) => (
          <div key={index} className="bg-gray-800 text-white rounded-xl shadow-md overflow-hidden w-full sm:w-1/2 md:w-1/3 lg:w-1/4 hover:scale-105 transition-transform">
            {/* Image */}
            <img src={project.img} alt={project.title} className="w-full h-48 sm:h-56 md:h-64 object-cover"/>

            {/* Content */}
            <div className="p-4 flex flex-col justify-between">
              <h2 className="text-2xl font-bold">{project.title}</h2>
              <p className="text-sm text-gray-300 mt-2">{project.desc}</p>

              {/* Buttons */}
              <div className="flex justify-center gap-3 flex-wrap mt-4">
                <a href={project.github} target="_blank" className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-700">
                  GitHub
                </a>
                {project.hasDemo && (
                  <a href={project.demo} target="_blank" className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600" >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Project






