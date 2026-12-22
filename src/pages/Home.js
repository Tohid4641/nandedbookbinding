import React, { useState } from 'react';
import './Home.css';
import bg1 from '../img/new_samples_img/bg1.jpg';
import bg3 from '../img/new_samples_img/bg3.jpg';
import bg5 from '../img/new_samples_img/bg5.jpg';
import bg4 from '../img/new_samples_img/bg4.jpg';
import logo7 from '../img/Logo_img/logo7.png';
import logo9 from '../img/Logo_img/logo9.png';
import Typewriter from '../components/Typewriter';

// Import Hero Backgrounds matching Typewriter categories
import bgGeneral from '../img/Background_img/bg5.jpg';
import bgPhd from '../img/Background_img/bg1.jpg';
import bgProject from '../img/Background_img/bg3.jpg';
import bgLaw from '../img/Background_img/bg8.jpg';
import bgSpiral from '../img/Background_img/bg10.jpg';
import bgService from '../img/Background_img/bg4.jpg';
import bgTheory from '../img/Background_img/bg2.jpg';
import bgAll from '../img/Background_img/bg7.jpg';

const HERO_BACKGROUNDS = [
  bgGeneral, // Specialist In
  bgPhd,     // Phd Thesis
  bgProject, // Project Report
  bgLaw,     // Law Books
  bgSpiral,  // Spiral Binding
  bgService, // Service Books
  bgTheory,  // Theory File
  bgAll      // All Types Of Binding Works
];

const Home = () => {
  const [bgIndex, setBgIndex] = useState(0);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section 
        className="hero-section"
        style={{ backgroundImage: `url(${HERO_BACKGROUNDS[bgIndex]})` }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-logo left-logo">
            <img src={logo7} alt="NBB Emblem Left" />
          </div>
          <Typewriter onWordChange={setBgIndex} />
          <div className="hero-logo right-logo">
            <img src={logo9} alt="NBB Emblem Right" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-title-wrapper">
          <h2 className="section-title serif-font">Our Premium Services</h2>
          <p className="section-subtitle">Crafting durable and elegant bound volumes with 10 years of binding guarantee</p>
        </div>

        <div className="services-grid">
          {/* Card 1 */}
          <div className="service-card">
            <div className="card-image-wrapper">
              <img src={bg1} alt="Binding On Demand" />
              <div className="card-image-overlay"></div>
            </div>
            <div className="card-info">
              <h3 className="card-title">Binding On Demand</h3>
              <p className="card-description">
                Transform your digital or loose-leaf papers into custom-bound, hand-stitched, beautifully covered hardcovers tailored to your exact size and material specifications.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="service-card">
            <div className="card-image-wrapper">
              <img src={bg3} alt="Quality Standards" />
              <div className="card-image-overlay"></div>
            </div>
            <div className="card-info">
              <h3 className="card-title">Premium Quality</h3>
              <p className="card-description">
                Using double-thread sewing, archival-grade adhesives, and gold leaf foil to guarantee superb durability, flat-lay opening, and unmatched reading longevity.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="service-card">
            <div className="card-image-wrapper">
              <img src={bg5} alt="Work & Experience" />
              <div className="card-image-overlay"></div>
            </div>
            <div className="card-info">
              <h3 className="card-title">Expert Craftsmanship</h3>
              <p className="card-description">
                Our legacy spans decades of artisan work in gold embossing, restoration, and leather binding. Every volume is inspected by master binders before release.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="service-card why-us-card">
            <div className="card-image-wrapper">
              <img src={bg4} alt="Why Choose Us" />
              <div className="card-image-overlay"></div>
            </div>
            <div className="card-info">
              <h3 className="card-title">Why NBB Works?</h3>
              <ul className="why-us-list">
                <li>
                  <span className="bullet-icon">✦</span> Better Quality Materials
                </li>
                <li>
                  <span className="bullet-icon">✦</span> Highly Experienced Binders
                </li>
                <li>
                  <span className="bullet-icon">✦</span> Genuine Hot Foil Gold Embossing
                </li>
                <li>
                  <span className="bullet-icon">✦</span> Strict Timeline Guarantee
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;