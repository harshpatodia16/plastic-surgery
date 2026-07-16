import "./Hero.css";
import { FaAward } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-tag">
          <FaAward />
          Trusted Cosmetic Specialists
        </span>

        <h1>
          Enhance Your
          <span> Natural Beauty</span>
        </h1>

        <p>
          Experience world-class plastic and cosmetic surgery with
          personalized care, advanced techniques, and natural-looking
          results that help you feel your absolute best.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Book Consultation</button>
          <button className="secondary-btn">Our Services</button>
        </div>

        <div className="hero-stats">
          <div>
            <h2>15+</h2>
            <p>Years Experience</p>
          </div>

          <div>
            <h2>8K+</h2>
            <p>Happy Patients</p>
          </div>

          <div>
            <h2>98%</h2>
            <p>Patient Satisfaction</p>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80"
          alt="Plastic Surgeon"
        />
      </div>
    </section>
  );
}

export default Hero;