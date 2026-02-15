function App() {
  return (
    <div className="container">
      <nav className="navbar">
        <p className="logo">TC</p>
        <ul className="sidemenu">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#about-me">About Me</a>
          </li>
          <li>
            <a href="#projects">My Projects</a>
          </li>
          <li>
            <a href="#contact">Contact Me</a>
          </li>
          <li>
            <a href="./lessons.html">Lessons</a>
          </li>
        </ul>
      </nav>
      <div className="divide"></div>
      <div className="hero">
        <div className="hero-right">
          <p className="greetings">Different Greetings</p>
          <h1 className="name">I’m Stefan “Techkie” Ngago</h1>
          <p className="intro-info">
            I am a front-end developer, a database administrator and a cloud
            practitioner.
          </p>
          <div className="btn-flex">
            <a href="#contact" className="btn cta-1">
              Contact Me
            </a>
            <a href="#projects" className="btn cta-2">
              My Projects
            </a>
          </div>
        </div>
      </div>
      <div className="divide"></div>
      <div id="about-me">
        <div className="about-right"></div>
        <div className="about-left">
          <h2 className="about-head">A Little About Me</h2>
          <p className="about-text">
            I am the developer behind Techkie Creations hence the name
            “Techkie”.
          </p>
          <p className="about-text">
            Been developing for 3+ years using React with jQuery and now
            including Typescript, including Oracle database administration and
            now an AWS cloud practitioner.
          </p>
          <p className="about-text">
            It better to engage with me to know me then for me to tell you who I
            am.
          </p>
        </div>
      </div>
      <div className="certs">
        <div className="certs-logos">
          <img
            src="./icons/aws-svgrepo-com.svg"
            alt="AWS Logo"
            className="cert-icons"
          />
          <img
            src="./icons/bootstrap-fill-svgrepo-com.svg"
            alt="Bootstrap Logo"
            className="cert-icons"
          />
          <img
            src="./icons/jquery-svgrepo-com.svg"
            alt="Jquery Logo"
            className="cert-icons"
          />
          <img
            src="./icons/nodejs-svgrepo-com.svg"
            alt="Node JS Logo"
            className="cert-icons"
          />
          <img
            src="./icons/oracle-svgrepo-com.svg"
            alt="Oracle Logo"
            className="cert-icons"
          />
          <img
            src="./icons/react-javascript-js-framework-facebook-svgrepo-com.svg"
            alt="React Logo"
            className="cert-icons"
          />
          <img
            src="./icons/typescript-logo-svgrepo-com.svg"
            alt="Typescript Logo"
            className="cert-icons"
          />
        </div>
        <div className="cert-btns">
          <a href="#contact" className="btn cta-3">
            Get In Touch
          </a>
          <a href="#" className="btn cta-4">
            Download CV
          </a>
        </div>
      </div>
      <div id="projects">
        <h2 className="project-head">My Projects</h2>
      </div>
      <div className="divide"></div>
      <div id="contact">
        <h2 className="contact-head">Get In Touch</h2>
        <p>Email Me: stefan.ngago.t@gmail.com</p>
        <p>Whatsapp: +27 69 515 1499</p>
        <a href="https://www.fiverr.com/s/ljAjAvR" target="_blank">
          <img
            src="./icons/fiverr-svgrepo-com.svg"
            alt="Fiverr Logo"
            className="contact-img"
          />
        </a>
        <a href="https://www.linkedin.com/in/stefan-ngago/" target="_blank">
          <img
            src="./icons/linkedin-2-svgrepo-com.svg"
            alt="LinkedIn Logo"
            className="contact-img"
          />
        </a>
      </div>
      <footer class="footer">
        <p class="copy">Copyright @ 2024</p>
        <p class="created">Created By Techkie Creations</p>
      </footer>
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById("root"));
