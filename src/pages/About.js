function About() {
  const skills = [
    "JavaScript",
    "React.js",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "REST APIs",
    "JWT Authentication",
    "Redis",
    "Git & GitHub",
    "Postman",
    "Razorpay",
    "Nodemailer",
  ];

  return (
    <section className="page about-page">
      <div className="section-heading">
        <p className="intro-tag">GET TO KNOW ME</p>
        <h1>About Me</h1>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h2>My Journey</h2>

          <p>
            Hello, I'm Shivam Kesarwani, a Full Stack Developer
            from Prayagraj, Uttar Pradesh. I enjoy creating
            responsive websites and full-stack applications
            using modern web technologies.
          </p>

          <p>
            I have hands-on experience working with React.js,
            Node.js, Express.js and MongoDB. During my internship,
            I worked on web development tasks and learned how
            applications are developed and maintained in a
            professional environment.
          </p>

          <p>
            I enjoy learning new technologies, solving problems
            and building projects that provide a useful experience
            to users.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <h3>Education</h3>
            <p>Bachelor of Commerce (B.Com)</p>
            <span>University of Allahabad · 2027</span>
          </div>

          <div className="detail-card">
            <h3>Experience</h3>
            <p>MERN Stack Developer Intern</p>
            <span>Devlupers · 6 Months</span>
          </div>

          <div className="detail-card">
            <h3>Location</h3>
            <p>Prayagraj, Uttar Pradesh</p>
            <span>India</span>
          </div>
        </div>
      </div>

      <div className="skills-section">
        <h2>Technical Skills</h2>

        <div className="skills">
          {skills.map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;