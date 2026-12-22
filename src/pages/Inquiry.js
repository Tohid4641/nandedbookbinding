import React, { useState } from "react";
import './Inquiry.css';

const Inquiry = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    myfields: "",
    otherField: "",
    department: "",
    mycat: "",
    otherCat: "",
    noOfBooks: "",
    noOfPages: "",
    addr_txtarea: "",
    comm_txtarea: ""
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

    // Verification
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.mobile.trim() ||
      !formData.myfields ||
      !formData.department.trim() ||
      !formData.mycat ||
      !formData.noOfBooks ||
      !formData.noOfPages ||
      !formData.addr_txtarea.trim() ||
      !formData.comm_txtarea.trim()
    ) {
      setStatus({
        loading: false,
        type: "error",
        message: "Please fill out all required fields."
      });
      return;
    }

    if (formData.mobile.length !== 10 || isNaN(formData.mobile)) {
      setStatus({
        loading: false,
        type: "error",
        message: "Mobile number must be a valid 10-digit number."
      });
      return;
    }

    setStatus({ loading: true, type: "", message: "" });

    try {
      const response = await fetch("http://localhost:4000/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          loading: false,
          type: "success",
          message: "Thank you! Your inquiry has been submitted successfully. We will contact you soon."
        });
        setFormData({
          name: "",
          email: "",
          mobile: "",
          myfields: "",
          otherField: "",
          department: "",
          mycat: "",
          otherCat: "",
          noOfBooks: "",
          noOfPages: "",
          addr_txtarea: "",
          comm_txtarea: ""
        });
      } else {
        setStatus({
          loading: false,
          type: "error",
          message: data.message || "Failed to submit inquiry. Please double check your entries."
        });
      }
    } catch (error) {
      console.error("Error submitting inquiry form:", error);
      setStatus({
        loading: false,
        type: "error",
        message: "Unable to connect to the server. Please verify if the backend is running."
      });
    }
  };

  return (
    <div className="inquiry-container">
      <header className="page-header">
        <h1 className="serif-font">Submit Inquiry</h1>
        <p>Fill out the form below to receive a custom quote for your book binding project.</p>
      </header>

      <section className="inquiry-content-section">
        <div className="inquiry-card">
          <div className="inquiry-alert-header">
            <h3>⚠️ First Contact Us Before Inquiry</h3>
            <p>For urgent timelines or specialized leather embossing, please call us directly.</p>
          </div>

          {status.message && (
            <div className={`form-alert alert-${status.type}`}>
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="inquiry-form">
            <div className="form-grid">
              
              {/* Row 1 */}
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name *</label>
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
                <label className="form-label" htmlFor="email">Email Address *</label>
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
                <label className="form-label" htmlFor="mobile">Mobile Number *</label>
                <input
                  type="tel"
                  id="mobile"
                  name="mobile"
                  className="form-control"
                  placeholder="10-digit number"
                  maxLength="10"
                  value={formData.mobile}
                  onChange={handleChange}
                  disabled={status.loading}
                  required
                />
              </div>

              {/* Row 2 */}
              <div className="form-group">
                <label className="form-label" htmlFor="myfields">Client Domain *</label>
                <select
                  id="myfields"
                  name="myfields"
                  className="form-control"
                  value={formData.myfields}
                  onChange={handleChange}
                  disabled={status.loading}
                  required
                >
                  <option value="" disabled>Select Domain</option>
                  <option value="school">School</option>
                  <option value="college">College</option>
                  <option value="university">University</option>
                  <option value="bank">Bank</option>
                  <option value="court">Court</option>
                  <option value="office">Office</option>
                  <option value="other">Other</option>
                </select>
                
                {formData.myfields === "other" && (
                  <input
                    type="text"
                    name="otherField"
                    className="form-control other-input"
                    placeholder="Specify client domain name"
                    value={formData.otherField}
                    onChange={handleChange}
                    disabled={status.loading}
                    required
                  />
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="department">Department *</label>
                <input
                  type="text"
                  id="department"
                  name="department"
                  className="form-control"
                  placeholder="e.g., Computer Science, HR"
                  value={formData.department}
                  onChange={handleChange}
                  disabled={status.loading}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="mycat">Books Category *</label>
                <select
                  id="mycat"
                  name="mycat"
                  className="form-control"
                  value={formData.mycat}
                  onChange={handleChange}
                  disabled={status.loading}
                  required
                >
                  <option value="" disabled>Select Category</option>
                  <option value="phd-thesis">Phd Thesis</option>
                  <option value="project-report">Project Report</option>
                  <option value="law-books">Law Books</option>
                  <option value="library-books">Library Books</option>
                  <option value="service books">Service Books</option>
                  <option value="spiral">Spiral Binding</option>
                  <option value="other">Other</option>
                </select>

                {formData.mycat === "other" && (
                  <input
                    type="text"
                    name="otherCat"
                    className="form-control other-input"
                    placeholder="Specify book category"
                    value={formData.otherCat}
                    onChange={handleChange}
                    disabled={status.loading}
                    required
                  />
                )}
              </div>

              {/* Row 3 */}
              <div className="form-group">
                <label className="form-label" htmlFor="noOfBooks">No. of Books *</label>
                <input
                  type="number"
                  id="noOfBooks"
                  name="noOfBooks"
                  className="form-control"
                  placeholder="Enter book quantity"
                  min="1"
                  value={formData.noOfBooks}
                  onChange={handleChange}
                  disabled={status.loading}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="noOfPages">No. of Pages *</label>
                <input
                  type="number"
                  id="noOfPages"
                  name="noOfPages"
                  className="form-control"
                  placeholder="Approx. pages per book"
                  min="1"
                  value={formData.noOfPages}
                  onChange={handleChange}
                  disabled={status.loading}
                  required
                />
              </div>
            </div>

            {/* Address and comments */}
            <div className="form-group">
              <label className="form-label" htmlFor="addr_txtarea">Delivery/Billing Address *</label>
              <textarea
                id="addr_txtarea"
                name="addr_txtarea"
                rows="3"
                className="form-control text-area"
                placeholder="Enter your complete address"
                value={formData.addr_txtarea}
                onChange={handleChange}
                disabled={status.loading}
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="comm_txtarea">Special Instructions / Comments *</label>
              <textarea
                id="comm_txtarea"
                name="comm_txtarea"
                rows="4"
                className="form-control text-area"
                placeholder="Mention cover material, embossing text color (gold/silver), or other instructions..."
                value={formData.comm_txtarea}
                onChange={handleChange}
                disabled={status.loading}
                required
              ></textarea>
            </div>

            <div className="inquiry-submit-btn-wrapper">
              <button
                type="submit"
                className="btn-primary form-submit-btn"
                disabled={status.loading}
              >
                {status.loading ? "Submitting Inquiry..." : "Submit Inquiry"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Inquiry;
