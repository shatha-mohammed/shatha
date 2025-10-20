import profile from '../assets/profile.png'; 
export default function Main() {
  return (
    
<div className='main'>
    <div className='header'>
        <img
        src={profile}
        alt="My Profile"
      />
      <h1>Shatha Abu Qamar</h1>
      <p>Frontnd Developer</p>

       <div className="social-buttons">
          <a href="mailto:shazaqamar@gmail.com" className="btn btn-light">
            <i className="fa-solid fa-envelope"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/shatha-abu-qamar-634585355/"
            target="_blank"
            className="btn btn-light"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a
            href="https://github.com/shatha-mohammed"
            target="_blank"
            className="btn btn-light"
          >
            <i className="fa-brands fa-github"></i>
          </a>
        </div>

        <section className="about mt-4">
  <h2>About Me</h2>
  <p>
    I’m a Computer Systems Engineering student with a passion for building clean, modern, and
    user-friendly web applications. I love transforming creative ideas into interactive digital
    experiences using technologies like <strong>React.js</strong> and <strong>Tailwind CSS</strong>.
    <br /><br />
    Currently, I’m focusing on improving my front-end skills and exploring how design and technology
    come together to make people’s lives easier. My goal is to become a confident Front-End Engineer
    and contribute to innovative tech projects that make a difference.
  </p>
</section>

<section className="skills mt-4">
  <h2>SKILLS</h2>
  <ul className="skills-list">
    <li>HTML5</li>
    <li>CSS3 / Bootstrap / Tailwind CSS</li>
    <li>JavaScript (ES6+)</li>
    <li>React.js / Next.js</li>
    <li>Git & GitHub</li>
    <li>Responsive Web Design</li>
    <li>Problem Solving & Algorithms</li>
  </ul>
</section>

<section className="projects">
  <h2>Projects</h2>
  <div className="projects-list">
    <div className="project-card">
      <h3>Weather App</h3>
      <p>Displays live weather data using API integration.</p>
      <a href="https://shatha-mohammed.github.io/-Weather-API/" target="_blank">View Project</a>
    </div>

    <div className="project-card">
      <h3>social App</h3>
 <p>
    A modern social media web app where users can create posts, like, and comment in real time. 
    Built using <strong>React.js</strong>, <strong>Firebase</strong>, and <strong>Tailwind CSS</strong>.
  </p>     
   <a href="https://social-app-features.vercel.app/" target="_blank">View Project</a>
    </div>

    <div className="project-card">
      <h3>React One Page</h3>
  <p>
    A personal portfolio website built with <strong>React.js</strong> and <strong>Tailwind CSS</strong>.  
    Designed as a one-page responsive layout to showcase skills and projects.
  </p>
      <a href="https://react-app1-self.vercel.app/" target="_blank">View Project</a>
    </div>
  </div>
</section>




    </div>



</div>
    
  )
}
