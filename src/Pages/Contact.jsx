// src/Pages/Contact.jsx
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message sent:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    // TODO: Connect to backend/email service
  };

  return (
    <div className="kard">
      <h2>Contact</h2>

      {submitted && (
        <p className="mb-2" style={{ color: "#16a34a" }}>
          Thank you! Your message has been sent.
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-2">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-2">
          <label>Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
          />
        </div>

        <button type="submit" className="btn btn-primary mt-2">
          Send Message
        </button>
      </form>
    </div>
  );
}
