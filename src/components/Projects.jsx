function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="projects-container">
        
        <div className="project-card">
          <h3>E-Commerce Website</h3>
          <p>A full-stack MERN e-commerce application with secure authentication,
            product management, shopping cart, and online payment integration.</p>

            <p><strong>Tech Stack:</strong> React, Node.js, Express.js, MongoDB</p>

            <p><strong>Features:</strong></p>

            <ul>
                <li>JWT Authentication</li>
                <li>Product Listing</li>
                <li>Shopping Cart</li>
                <li>UPI Payment QR</li>
                <li>Responsive UI</li>
            </ul>

          <a href="https://e-commerce-app-ecru-one.vercel.app" target="_blank">
          <button>Live Demo</button>
          </a>

          <a href="https://github.com/princearya7969/E-commerce-app" target="_blank">
          <button>GitHub</button>
          </a>

        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          
          <p> A responsive personal portfolio built with React to showcase my
            projects, technical skills and contact information.</p>

            <p><strong>Teck Stack:</strong> React, HTML, CSS, JavaScript</p>

            <p><strong>Features:</strong></p>

            <ul>

              <li>Responsive Design</li>
              <li>Project Showcase</li>
              <li>GitHub Integration</li>
              <li>LinkedIn Integration</li>
              
            </ul>

          <a href="#" target="_blank">
          <button>Live Demo</button>
          </a>

          <a href="#" target="_blank">
          <button>GitHub</button>
          </a>

        </div>
      </div>
    </section>
  );
}

export default Projects;