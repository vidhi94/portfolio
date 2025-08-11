import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import "../App.css"

function Home() {
  return (
   <>
    <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand className='text-3xl'>Vidhi Ghadiya</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
          </Nav>
          <Nav>
            <Nav.Link href='#abotme' className='text-xl ms-4'>about me</Nav.Link>
            <Nav.Link className='text-xl ms-4'>project</Nav.Link>
            <Nav.Link className='text-xl ms-4'>skills</Nav.Link>
            <Nav.Link className='text-xl ms-4'>contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

      <div className='max-w-5xl mx-auto p-4 mt-5'>
        <div className='grid grid-cols-1 md:grid-cols-2'>
           <div className='flex justify-center items-center gap-2'>
           <img src="https://tse3.mm.bing.net/th/id/OIP.9gx1LHpV9_PqoXWEDM5GYwHaHa?pid=Api&P=0&h=180" alt="" style={{width:"300px"}}/>
         </div>

         <div className='flex flex-col justify-center items-center w-full gap-4 text-white text-center mt-3'>
          <p className='text-3xl'>Hello I'm</p>
          <p className='text-5xl'>Vidhi Ghadiya</p>
          <p className='text-2xl'>Full Stack Developer</p>
         </div>
        </div>
      </div>

      <div className='text-center max-w-5xl mx-auto mt-3 p-4'>
        <p className='text-4xl font-bold' style={{textDecoration: "underline", textUnderlineOffset: "10px"}}><a href="#aboutme">About Myself</a></p>


        <div className='text-left md:ms-5 mt-5'>
           <p>Hi, I'm Vidhi Ghadiya, a passionate Full Stack Developer with a unique academic background in commerce (B.Com).
              After completing my degree, I chose to pursue my love for technology by upskilling myself through a comprehensive
              full stack development course.I have hands-on experience with a wide range of technologies including HTML, CSS,
              Bootstrap, Tailwind CSS, jQuery, JavaScript, React.js on the frontend, and Node.js, Express, and MongoDB on the backend. 
              Additionally, I have knowledge of C programming, which helps strengthen my programming fundamentals.I enjoy building
              responsive, user-friendly web applications that solve real-world problems with clean, efficient code. My goal is to 
              work in a forward-thinking tech company where I can grow professionally, contribute meaningfully to impactful projects,
              and continue developing innovative solutions.</p>
        </div>
     </div>

     <div className='text-center max-w-5xl mx-auto mt-3 p-4'>
          <p className='text-4xl font-bold' style={{textDecoration: "underline", textUnderlineOffset: "10px"}}>Education</p>

     </div>

     <div className='text-center max-w-5xl mx-auto mt-3 p-4'>
        <p className='text-4xl font-bold' style={{textDecoration: "underline", textUnderlineOffset: "10px"}}>Projects</p>

     </div>

     <div className='text-center max-w-5xl mx-auto mt-3 p-4'>
        <p className='text-4xl font-bold' style={{textDecoration: "underline", textUnderlineOffset: "10px"}}>Skills</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-5">
          {["HTML", "CSS", "Bootstrap", "jQuery", "JavaScript", "React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"]
            .map((skill) => (
              <span key={skill} className="bg-[rgb(9,184,172)] text-white px-2 py-2 rounded-lg">
                {skill}
              </span>
          ))}
        </div>
     </div>

     {/* <div className='text-center max-w-5xl mx-auto mt-3 p-4'>
        <p className='text-4xl font-bold' style={{textDecoration: "underline", textUnderlineOffset: "10px"}}>Contact</p>

        <input type="text" placeholder='enter your name'/>
        <input type="text" placeholder='enter your email'/>
        <input type="text" placeholder='your message'/>

     </div> */}

     <div className="text-center max-w-5xl mx-auto mt-8 p-6">
 
  <p className="text-4xl font-bold underline underline-offset-8 mb-8">
    Contact
  </p>
  <form className="flex flex-col gap-4 max-w-md mx-auto">
    <input
      type="text"
      placeholder="Enter your name"
      className="p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
    />
    <input
      type="email"
      placeholder="Enter your email"
      className="p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
    />
    <textarea
      placeholder="Your message"
      rows="2"
      className="p-3 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
    ></textarea>
    <button
      type="submit"
      className="bg-[rgb(6,133,124)] text-white py-3 px-6 rounded-lg hover:bg-teal-700 transition duration-300"
    >
      Send Message
    </button>
  </form>
</div>

   </>



  );
}

export default Home;