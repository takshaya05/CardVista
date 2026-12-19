import {
  ArrowRight,
  Upload,
  CreditCard,
  ScanLine,
  Box
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {
  const navigate = useNavigate();
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setAnimate(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const features = [
    { icon: Upload, title: "Upload Card" },
    { icon: CreditCard, title: "View Cards" },
    { icon: ScanLine, title: "Scan Card" },
    { icon: Box, title: "AR Simulation" }
  ];

  return (
    <section className="home section">

      <div className="home-background-glow glow-cyan" />
      <div className="home-background-glow glow-blue" />

      <div className={`home-container ${animate ? "home-animate" : ""}`}>

        <div className="home-content">

          <h1>CARDVISTA</h1>

          <h2>SCAN, VIEW, CONNECT</h2>

          <p className="home-description">
            Transform the way you exchange information. Create, manage,
            scan, and experience digital visiting cards with interactive
            3D and immersive AR-style visualization.
          </p>

          <div className="home-features">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div className="home-feature-item" key={index}>

                  <div className="home-feature-icon">
                    <Icon size={19} />
                  </div>

                  <span>{feature.title}</span>

                </div>
              );
            })}

          </div>

          <div className="home-actions">

            <button
              className="primary-button"
              onClick={() => navigate("/dashboard")}
            >
              Explore CardVista
              <ArrowRight size={18} />
            </button>

            <button
              className="secondary-button"
              onClick={() => navigate("/about")}
            >
              About CardVista
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

        <div className="home-visual">

          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-orbit orbit-three" />

          <div className="visual-glow" />

          <div className="home-logo-container">

            <div className="home-logo-card">

              <img
                src="/CardVista.png"
                alt="CardVista"
                className="hero-logo"
              />

            </div>

          </div>

          <div className="floating-tag tag-top">
            <CreditCard size={15} />
            <span>Digital Identity</span>
          </div>

          <div className="floating-tag tag-bottom">
            <ScanLine size={15} />
            <span>Scan & Connect</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Home;