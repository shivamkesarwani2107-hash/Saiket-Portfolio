import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setError("Please fill in all fields.");
      setSuccess("");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address.");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("Your form has been submitted successfully!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  return (
    <section className="page contact-page">
      <div className="section-heading">
        <p className="intro-tag">GET IN TOUCH</p>
        <h1>Contact Me</h1>
        <p>
          Have a project idea or an opportunity?
          Feel free to reach out.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-details">
          <h2>Let's Connect</h2>

          <p>
            I'm always open to discussing new projects,
            opportunities and ideas.
          </p>

          <div className="contact-item">
            <h4>Email</h4>
            <a href="mailto:shivamkesarwani2107@gmail.com">
              shivamkesarwani2107@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <h4>Phone</h4>
            <a href="tel:+919336991973">
              +91 93369 91973
            </a>
          </div>

          <div className="contact-item">
            <h4>Location</h4>
            <p>Prayagraj, Uttar Pradesh, India</p>
          </div>

          <div className="contact-item">
            <h4>GitHub</h4>
            <a
              href="https://github.com/shivamkesarwani2107-hash"
              target="_blank"
              rel="noreferrer"
            >
              github.com/shivamkesarwani2107-hash
            </a>
          </div>

          <div className="contact-item">
            <h4>LinkedIn</h4>
            <a
              href="https://www.linkedin.com/in/shivam-kesarwani-634162353/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit">Send Message</button>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}
        </form>
      </div>
    </section>
  );
}

export default Contact;