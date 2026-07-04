function Intro() {
  return (
    <section id="home" className="intro">
      <h1>Hi, I'm Prince Kumar Arya👋</h1>

      <h2>MERN Stack Developer</h2>
       <p> Passionate about building modern, responsive and full-stack web
        applications using MongoDB, Express.js, React and Node.js.</p>

        <div className="hero-buttons">

      <button onClick={() => (window.location.href="#projects")}>
        View Projects
       </button>
       
       <button onClick={() => (window.location.href="#resume")}>
        Download Resume
       </button>

       </div>
    </section>
  );
}

export default Intro;