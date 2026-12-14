import {
  CreditCard,
  Eye,
  ScanLine,
  Box,
  Database,
  Server,
  Layers,
  Workflow,
  Share2
} from "lucide-react";

const techStack = [
  {
    icon: Layers,
    name: "React.js",
    description: "Builds the user interface."
  },
  {
    icon: Server,
    name: "Node.js & Express.js",
    description: "Powers the backend and APIs."
  },
  {
    icon: Database,
    name: "MongoDB",
    description: "Stores user and card data."
  },
  {
    icon: Workflow,
    name: "Vite & Render",
    description: "Builds and deploys the app."
  },
  {
    icon: Box,
    name: "Three.js",
    description: "Creates interactive 3D scenes."
  }
];

const features = [
  {
    icon: CreditCard,
    title: "Upload Card",
    description: "Create digital cards with your details."
  },
  {
    icon: Eye,
    title: "View Cards",
    description: "View, edit, and manage your cards."
  },
  {
    icon: ScanLine,
    title: "Scan Card",
    description: "Scan QR codes using an image or camera."
  },
  {
    icon: Box,
    title: "AR Simulation",
    description: "Explore cards in interactive 3D."
  }
];

const steps = [
  {
    title: "Create or Upload",
    description: "Add your digital card details.",
    icon: CreditCard
  },
  {
    title: "Manage Cards",
    description: "View, edit, or delete your cards.",
    icon: Eye
  },
  {
    title: "Scan QR Codes",
    description: "Upload a QR image or use your camera.",
    icon: ScanLine
  },
  {
    title: "Explore 3D Scenes",
    description: "Experience cards in 3D.",
    icon: Box
  },
  {
    title: "Connect & Share",
    description: "Access and share contact details.",
    icon: Share2
  }
];

function About() {
  return (
    <section className="about section" id="about">
      <div className="section-container">
        <div className="section-heading">
          <h2 className="main-about-heading">ABOUT CARDVISTA</h2>
        </div>

        <div className="about-content">
          <div className="about-panel overview-panel">
            <div className="panel-section-heading">
              <h3>PROJECT OVERVIEW</h3>
            </div>

            <p className="overview-description">
              CardVista is a digital visiting card platform that makes
              networking simple. Create, manage, scan, and explore
              digital cards with interactive 3D experiences.
            </p>
          </div>

          <div className="about-panel tech-panel">
            <div className="panel-section-heading">
              <h3>TECH STACK</h3>
            </div>

            <div className="tech-grid">
              {techStack.map(({ icon: Icon, name, description }) => (
                <div className="tech-item" key={name}>
                  <div className="tech-icon">
                    <Icon size={21} />
                  </div>

                  <div className="tech-info">
                    <h4>{name}</h4>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bottom-grid">
            <div className="about-panel features-panel">
              <div className="panel-section-heading">
                <span className="section-label">WHAT YOU CAN DO</span>
                <h3>Explore Our Features</h3>
              </div>

              <div className="features-grid">
                {features.map(({ icon: Icon, title, description }) => (
                  <div className="feature-card" key={title}>
                    <div className="feature-icon">
                      <Icon size={21} />
                    </div>

                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-panel instructions-panel">
              <div className="panel-section-heading">
                <span className="section-label">GETTING STARTED</span>
                <h3>How to Use</h3>
              </div>

              <div className="instructions-list">
                {steps.map(({ title, description, icon: Icon }, index) => (
                  <div className="instruction-item" key={title}>
                    <div className="instruction-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="instruction-content">
                      <h4>{title}</h4>
                      <p>{description}</p>
                    </div>

                    <div className="instruction-icon">
                      <Icon size={19} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;