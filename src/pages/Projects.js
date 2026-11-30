function Projects() {
  const projects = [
    {
      name: "MegaMart",
      category: "Grocery E-Commerce",
      description:
        "A full-stack grocery shopping application that allows users to explore products, manage their cart, save wishlist items and place orders.",
      tech: "React, Node.js, Express, MongoDB",
      features: [
        "Product search and filtering",
        "Shopping cart and wishlist",
        "User authentication",
        "Order management",
        "Razorpay payment integration",
      ],
    },
    {
      name: "FitAI",
      category: "AI Fitness Application",
      description:
        "An AI-powered fitness platform designed to help users explore workouts, nutrition guidance and personalized fitness recommendations.",
      tech: "React, Node.js, MongoDB, AI API",
      features: [
        "AI-powered fitness assistance",
        "Workout recommendations",
        "Nutrition guidance",
       "AI API integration",
      ],
    },
    {
      name: "Movie Ticket Booking",
      category: "Booking Application",
      description:
        "A movie ticket booking project designed to provide users with a simple movie discovery and ticket booking experience.",
      tech: "React, JavaScript, CSS",
      features: [
        "Movie listing",
        "Movie details",
        "Booking interface",
        "Responsive user interface",
      ],
    },
    {
      name: "Invora",
      category: "Web Application",
      description:
        "A modern web application project focused on creating a clean user interface and structured navigation between different sections.",
      tech: "React, JavaScript, CSS",
      features: [
        "Component-based architecture",
       "Multiple pages",
        "Interactive navigation",
       "Responsive design",
      ],
    },
    {
      name: "AstroGanesh",
      category: "Astrology Platform",
      description:
        "An astrology platform featuring user-facing interfaces and platform functionality with experience working on UI, administration and integrations.",
      tech: "React, JavaScript, APIs",
      features: [
        "Astrology platform UI",
        "Admin panel",
       "Payment functionality",
       "Call functionality",
      ],
    },
  ];

  return (
    <section className="page projects-page">
      <div className="section-heading">
        <p className="intro-tag">WHAT I'VE BUILT</p>
        <h1>My Projects</h1>
        <p>
          Some projects I have worked on while learning
          and developing my skills.
        </p>
      </div>

      <div className="projects">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-number">
              PROJECT 0{index + 1}
            </div>

            <h2>{project.name}</h2>

            <p className="project-category">
              {project.category}
            </p>

            <p className="project-description">
              {project.description}
            </p>

            <h4>Key Features</h4>

            <ul>
              {project.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

            <div className="project-tech">
              {project.tech}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;