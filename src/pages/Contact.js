import React, { useState } from "react";
import './Contact.css';
import { submitContact } from "../api";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: ""
  });

  const [status, setStatus] = useState({
    loading: false,
    type: "", // "success" | "error"
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.mobile.trim() || !formData.message.trim()) {
      setStatus({
        loading: false,
        type: "error",
        message: "Please fill out all fields."
      });
      return;
    }

    if (!/^\d{10}$/.test(formData.mobile.trim())) {
      setStatus({
        loading: false,
        type: "error",
        message: "Mobile number must be a valid 10-digit number."
      });
      return;
    }

    setStatus({ loading: true, type: "", message: "" });

    try {
      const { ok, data } = await submitContact(formData);

      if (ok && data.success) {
        setStatus({
          loading: false,
          type: "success",
          message: "Thank you! Your message has been sent successfully."
        });
        setFormData({ name: "", email: "", mobile: "", message: "" });
      } else {
        setStatus({
          loading: false,
          type: "error",
          message: data.message || "Something went wrong. Please try again."
        });
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setStatus({
        loading: false,
        type: "error",
        message: "Unable to connect to the server. Please check if backend is running."
      });
    }
  };

  return (
    <div className="contact-container">
      <header className="page-header">
        <h1 className="serif-font">Contact Us</h1>
        <p>Have questions about a binding project? Reach out to us or visit our workshop.</p>
      </header>

      <section className="contact-content-section">
        <div className="contact-grid">
          {/* Map and Details Column */}
          <div className="contact-info-column">
            <div className="map-wrapper">
              <iframe
                title="Nanded Book Binding & Printers Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3743.435773121516!2d77.3060021!3d19.1678887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd1d66330a5cbb1%3A0xadf807bc6f8045fa!2sNanded%20Book%20Binding%20%26%20Printers!5e0!3m2!1sen!2sin!4v1634539084543!5m2!1sen!2sin"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>

            <div className="contact-details-card">
              <h3 className="serif-font">Workshop Details</h3>
              <div className="details-divider"></div>
              
              <div className="detail-item">
                <span className="detail-icon">📍</span>
                <div className="detail-text">
                  <strong>Address:</strong>
                  <p>Nanded Book Binding & Printers, Y Point Ganesh Nagar Rd, Nanded, Maharashtra - 431602</p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">📞</span>
                <div className="detail-text">
                  <strong>Phone:</strong>
                  <p>+91 98765 43210 / +91 2462 234567</p>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">✉️</span>
                <div className="detail-text">
                  <strong>Email:</strong>
                  <p>info@nandedbookbinding.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="contact-form-column">
            <div className="contact-form-card">
              <h2 className="serif-font">Send a Message</h2>
              <p className="card-subtitle">Fill out the form below and we will get back to you within 24 hours.</p>

              {status.message && (
                <div className={`form-alert alert-${status.type}`}>
                  {status.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="modern-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-control"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={status.loading}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status.loading}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="mobile" className="form-label">Mobile Number</label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    className="form-control"
                    placeholder="Enter your 10-digit mobile number"
                    maxLength="10"
                    value={formData.mobile}
                    onChange={handleChange}
                    disabled={status.loading}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className="form-control text-area"
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status.loading}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary form-submit-btn"
                  disabled={status.loading}
                >
                  {status.loading ? "Sending Message..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
