import React from "react";
import './About.css';
import shop_img from "../img/about_img/shop_img.jpg";

const About = () => {
  return (
    <div className="about-container">
      <header className="page-header">
        <h1 className="serif-font">About Our Workshop</h1>
        <p>A legacy of fine craftsmanship, gold embossing, and archival quality binding since 1994.</p>
      </header>

      <section className="about-content-section">
        <div className="about-grid">
          {/* Text Content */}
          <div className="about-text-column">
            <h2 className="serif-font">Thirty Years of Handcrafted Quality</h2>
            <div className="divider-gold"></div>
            
            <p className="lead-text">
              Located in Nanded, Maharashtra, <strong>Nanded Book Binding Works</strong> has been the benchmark for premium archival binding services for over three decades.
            </p>
            
            <p>
              Established in 1994, our workshop has dedicated itself to preserving and presenting written materials with the highest standards of physical durability and visual prestige. We cater to all academic, corporate, legal, and public institutions, specializing in PhD theses, graduation project reports, law journal binding, library restoration, and custom gold hot-foil embossing.
            </p>

            <p>
              Unlike automated factory binding, we treat every book as an individual artifact. Our craftsmen utilize time-tested hand sewing, double-thread stitching, premium canvas backing, and high-tensile adhesives to ensure your books survive heavy usage and stand the test of time.
            </p>

            {/* Stats Showcase */}
            <div className="stats-row">
              <div className="stat-card">
                <span className="stat-num">30+</span>
                <span className="stat-label">Years of Craft</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">100%</span>
                <span className="stat-label">Handcrafted Care</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">10-Yr</span>
                <span className="stat-label">Binding Guarantee</span>
              </div>
            </div>
          </div>

          {/* Image Showcase */}
          <div className="about-image-column">
            <div className="image-frame">
              <img src={shop_img} alt="Nanded Book Binding Workshop" />
              <div className="frame-border"></div>
            </div>
            
            <div className="highlight-box">
              <p className="serif-font italic">
                "Our specialty lies in hot-foil gold embossing, where every letter is carefully aligned and pressed with gold leaf to produce a striking, permanent sheen on premium leatherette covers."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
