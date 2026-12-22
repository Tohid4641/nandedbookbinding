import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import './Samples.css';

// Project Report images
import pr1_small from '../img/gallary_imgs/projectReport/pr1-small.jpg';
import pr2_small from '../img/gallary_imgs/projectReport/pr2-small.jpg';
import pr3_small from '../img/gallary_imgs/projectReport/pr3-small.jpg';
import pr4_small from '../img/gallary_imgs/projectReport/pr4-small.jpg';
import pr5_small from '../img/gallary_imgs/projectReport/pr5-small.jpg';
import pr6_small from '../img/gallary_imgs/projectReport/pr6-small.jpg';

// PhD Thesis images
import phd1_small from '../img/gallary_imgs/phdThesis/phd1-small.jpg';
import phd2_small from '../img/gallary_imgs/phdThesis/phd2-small.jpg';
import phd3_small from '../img/gallary_imgs/phdThesis/phd3-small.jpg';
import phd4_small from '../img/gallary_imgs/phdThesis/phd4.jpg';
import phd5_small from '../img/gallary_imgs/phdThesis/phd5-small.jpg';
import phd6_small from '../img/gallary_imgs/phdThesis/phd6-small.jpg';
import phd7_small from '../img/gallary_imgs/phdThesis/phd7-small.jpg';
import phd8_small from '../img/gallary_imgs/phdThesis/phd8-small.jpg';
import phd9_small from '../img/gallary_imgs/phdThesis/phd9-small.jpg';
import phd10_small from '../img/gallary_imgs/phdThesis/phd10-small.jpg';
import phd11_small from '../img/gallary_imgs/phdThesis/phd11-small.jpg';
import phd12_small from '../img/gallary_imgs/phdThesis/phd12-small.jpg';

// Law Books images
import lb1_small from '../img/gallary_imgs/lawBooks/lb1-small.jpg';
import lb2_small from '../img/gallary_imgs/lawBooks/lb2-small.jpg';
import lb3_small from '../img/gallary_imgs/lawBooks/lb3-small.jpg';
import lb4_small from '../img/gallary_imgs/lawBooks/lb4-small.jpg';
import lb5_small from '../img/gallary_imgs/lawBooks/lb5-small.jpg';
import lb6_small from '../img/gallary_imgs/lawBooks/lb6-small.jpg';
import lb7_small from '../img/gallary_imgs/lawBooks/lb7-small.jpg';

// Notebook images
import nb1_small from '../img/gallary_imgs/notebook/nb1-small.jpg';
import nb2_small from '../img/gallary_imgs/notebook/nb2.jpg';
import nb3_small from '../img/gallary_imgs/notebook/nb3-small.jpg';
import nb4_small from '../img/gallary_imgs/notebook/nb4-small.jpg';
import nb5_small from '../img/gallary_imgs/notebook/nb5-small.jpg';
import nb6_small from '../img/gallary_imgs/notebook/nb6-small.jpg';

// Spiral images
import sp1_small from '../img/gallary_imgs/spiral/sp1-small.jpg';
import sp2_small from '../img/gallary_imgs/spiral/sp2-small.jpg';
import sp3_small from '../img/gallary_imgs/spiral/sp3-small.jpg';
import sp4_small from '../img/gallary_imgs/spiral/sp4-small.jpg';
import sp5_small from '../img/gallary_imgs/spiral/sp5-small.jpg';
import sp6_small from '../img/gallary_imgs/spiral/sp6-small.jpg';

// Combine in a single array
const SAMPLES_DATA = [
  // PhD Thesis
  { id: "phd-1", category: "phd", src: phd1_small, title: "PhD Thesis Cover" },
  { id: "phd-2", category: "phd", src: phd2_small, title: "PhD Gold Embossing" },
  { id: "phd-3", category: "phd", src: phd3_small, title: "PhD Hardcover Work" },
  { id: "phd-4", category: "phd", src: phd4_small, title: "PhD Archival Binding" },
  { id: "phd-5", category: "phd", src: phd5_small, title: "Academic Thesis Binding" },
  { id: "phd-6", category: "phd", src: phd6_small, title: "Thesis Cover Styling" },
  { id: "phd-7", category: "phd", src: phd7_small, title: "Premium Thesis Leatherette" },
  { id: "phd-8", category: "phd", src: phd8_small, title: "Thesis Binding Details" },
  { id: "phd-9", category: "phd", src: phd9_small, title: "PhD Gold Foiling" },
  { id: "phd-10", category: "phd", src: phd10_small, title: "Doctoral Dissertation Cover" },
  { id: "phd-11", category: "phd", src: phd11_small, title: "Thesis Spine Lettering" },
  { id: "phd-12", category: "phd", src: phd12_small, title: "Premium Leatherette Emboss" },

  // Project Reports
  { id: "pr-1", category: "project", src: pr1_small, title: "Engineering Project Report" },
  { id: "pr-2", category: "project", src: pr2_small, title: "College Project Binding" },
  { id: "pr-3", category: "project", src: pr3_small, title: "Project Gold Lettering" },
  { id: "pr-4", category: "project", src: pr4_small, title: "Hardbound Project Report" },
  { id: "pr-5", category: "project", src: pr5_small, title: "Undergraduate Dissertation" },
  { id: "pr-6", category: "project", src: pr6_small, title: "Postgraduate Project Work" },

  // Law Books
  { id: "lb-1", category: "law", src: lb1_small, title: "Legal Journal Binding" },
  { id: "lb-2", category: "law", src: lb2_small, title: "High Court Law Book" },
  { id: "lb-3", category: "law", src: lb3_small, title: "Law Journal Leatherette" },
  { id: "lb-4", category: "law", src: lb4_small, title: "Legal Report Binding" },
  { id: "lb-5", category: "law", src: lb5_small, title: "Archival Law Volumes" },
  { id: "lb-6", category: "law", src: lb6_small, title: "Law Library Hardcover" },
  { id: "lb-7", category: "law", src: lb7_small, title: "Gold Lettered Court Book" },

  // Notebooks
  { id: "nb-1", category: "notebook", src: nb1_small, title: "School Notebooks" },
  { id: "nb-2", category: "notebook", src: nb2_small, title: "Custom Bound Ledger" },
  { id: "nb-3", category: "notebook", src: nb3_small, title: "Hardbound Ledger Book" },
  { id: "nb-4", category: "notebook", src: nb4_small, title: "Library Register Work" },
  { id: "nb-5", category: "notebook", src: nb5_small, title: "Premium Ruled Ledger" },
  { id: "nb-6", category: "notebook", src: nb6_small, title: "Hand-Stitched Notebook" },

  // Spiral Books
  { id: "sp-1", category: "spiral", src: sp1_small, title: "Plastic Ring Spiral" },
  { id: "sp-2", category: "spiral", src: sp2_small, title: "Premium Coil Binding" },
  { id: "sp-3", category: "spiral", src: sp3_small, title: "Laminated Spiral Report" },
  { id: "sp-4", category: "spiral", src: sp4_small, title: "Spiral Document Binding" },
  { id: "sp-5", category: "spiral", src: sp5_small, title: "Custom Softcover Spiral" },
  { id: "sp-6", category: "spiral", src: sp6_small, title: "Professional Spiral Folio" }
];

const FILTER_CATEGORIES = [
  { value: "all", label: "Show All" },
  { value: "phd", label: "Phd Thesis" },
  { value: "project", label: "Project Report" },
  { value: "law", label: "Law Books" },
  { value: "spiral", label: "Spiral Books" },
  { value: "notebook", label: "Notebooks" }
];

const Samples = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);
  const location = useLocation();

  // Listen to router state sent from Navbar dropdown
  useEffect(() => {
    if (location.state && location.state.category) {
      setActiveCategory(location.state.category);
    }
  }, [location.state]);

  // Handle keyboard events (Esc to close Lightbox)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredSamples = SAMPLES_DATA.filter((item) => {
    return activeCategory === "all" ? true : item.category === activeCategory;
  });

  return (
    <div className="samples-container">
      <header className="page-header">
        <h1 className="serif-font">Our Work Samples</h1>
        <p>Browse through our gallery of beautifully bound books, thesis covers, and custom ledgers.</p>
      </header>

      <section className="gallery-section">
        {/* Category Filter Pills */}
        <div className="filter-buttons-wrapper">
          {FILTER_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              className={`filter-btn ${activeCategory === cat.value ? "active" : ""}`}
              onClick={() => setActiveCategory(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Image Grid */}
        <div className="gallery-grid">
          {filteredSamples.map((sample) => (
            <div
              key={sample.id}
              className="gallery-card"
              onClick={() => setSelectedImage(sample)}
            >
              <div className="gallery-img-wrapper">
                <img src={sample.src} alt={sample.title} />
                <div className="gallery-card-hover">
                  <span className="zoom-icon">🔍</span>
                  <span className="hover-text">View Large</span>
                </div>
              </div>
              <div className="gallery-card-info">
                <h4>{sample.title}</h4>
                <p className="category-tag">{sample.category.toUpperCase()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modern React Modal Lightbox */}
      {selectedImage && (
        <div className="lightbox-overlay" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close-btn" onClick={() => setSelectedImage(null)}>
              &times;
            </button>
            <div className="lightbox-img-wrapper">
              <img src={selectedImage.src} alt={selectedImage.title} />
            </div>
            <div className="lightbox-caption">
              <h3>{selectedImage.title}</h3>
              <p>{FILTER_CATEGORIES.find(c => c.value === selectedImage.category)?.label}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Samples;
