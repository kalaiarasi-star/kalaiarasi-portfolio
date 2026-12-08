
import React, { useState } from "react";

import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane
} from "react-icons/fa";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setStatus("Sending...");

    try {
      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStatus("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: ""
      });

    } catch (error) {
      setStatus(error.message || "Unable to send message.");
    }
  }

  return (
    <section id="contact" className="section contact">

      <p className="section-subtitle">
        LET'S CONNECT
      </p>

      <h2 className="section-title">
        Contact <span>Me</span>
      </h2>

      <div className="contact-container">

        <div className="contact-info">

          <h3>Let's work together!</h3>

          <p>
            Have an idea, opportunity or project?
            Feel free to send me a message.
            I would love to connect with you.
          </p>

          <p>
            <FaEnvelope /> your-email@example.com
          </p>

          <p>
            <FaMapMarkerAlt /> Tamil Nadu, India
          </p>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            rows="5"
            required
          ></textarea>

          <button
            type="submit"
            className="primary-btn"
          >
            Send Message <FaPaperPlane />
          </button>

          <p className="form-status" aria-live="polite">
            {status}
          </p>

        </form>

      </div>

    </section>
  );
}

export default Contact;
