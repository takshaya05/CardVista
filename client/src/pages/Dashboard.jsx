import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUpload,
  FaEye,
  FaQrcode,
  FaCube,
  FaUserCircle,
  FaEdit,
  FaSave,
  FaTimes,
  FaArrowRight
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  const [name, setName] = useState(
    () => sessionStorage.getItem("cardvistaName") || "Your Name"
  );

  const [editedName, setEditedName] = useState(
    () => sessionStorage.getItem("cardvistaName") || "Your Name"
  );

  const [isEditing, setIsEditing] = useState(false);

  const sections = [
    {
      title: "Upload Card",
      description: "Create your digital visiting card.",
      path: "/dashboard/upload",
      action: "Upload Card",
      icon: FaUpload,
      number: "01"
    },
    {
      title: "View Cards",
      description: "View and manage your saved cards.",
      path: "/dashboard/view",
      action: "View Cards",
      icon: FaEye,
      number: "02"
    },
    {
      title: "Scan Card",
      description: "Scan QR codes using an image or camera.",
      path: "/dashboard/scan",
      action: "Scan Card",
      icon: FaQrcode,
      number: "03"
    },
    {
      title: "AR Simulation",
      description: "Explore your cards in interactive 3D.",
      path: "/dashboard/ar",
      action: "Explore AR",
      icon: FaCube,
      number: "04"
    }
  ];

  const handleSave = (e) => {
    e.preventDefault();

    if (editedName.trim()) {
      const updatedName = editedName.trim();

      setName(updatedName);
      sessionStorage.setItem("cardvistaName", updatedName);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedName(name);
    setIsEditing(false);
  };

  return (
    <section className="dashboard section">
      <div className="section-container">
        <div className="dashboard-heading">
          <div className="dashboard-title">
            <span className="section-label">YOUR DIGITAL SPACE</span>
            <h1>CARDVISTA DASHBOARD</h1>
          </div>

          <p>
            Everything you need to create, manage, and share
            your digital visiting cards.
          </p>
        </div>

        <div className="dashboard-profile">
          <div className="profile-details">
            <div className="profile-avatar">
              <FaUserCircle />
            </div>

            <div className="profile-info">
              <span>WELCOME BACK</span>

              {isEditing ? (
                <form className="profile-edit-form" onSubmit={handleSave}>
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    placeholder="Enter your name"
                    autoFocus
                    required
                  />

                  <button type="submit" className="profile-save-icon" title="Save">
                    <FaSave />
                  </button>

                  <button
                    type="button"
                    className="profile-cancel-icon"
                    onClick={handleCancel}
                    title="Cancel"
                  >
                    <FaTimes />
                  </button>
                </form>
              ) : (
                <div className="profile-name-row">
                  <h2>{name}</h2>

                  <button
                    className="profile-edit-icon"
                    onClick={() => {
                      setEditedName(name);
                      setIsEditing(true);
                    }}
                    title="Edit name"
                  >
                    <FaEdit />
                  </button>
                </div>
              )}

              <p>Manage your digital identity with CardVista.</p>
            </div>
          </div>

          <div className="profile-status">
            <span></span>
            Personal Dashboard
          </div>
        </div>

        <div className="dashboard-section-title">
          <div>
            <span className="section-label">YOUR WORKSPACE</span>
            <h2>Explore Dashboard</h2>
          </div>

          <p>Choose what you want to do</p>
        </div>

        <div className="dashboard-grid">
          {sections.map(({ title, description, path, action, icon: Icon, number }) => (
            <div className="dashboard-card" key={title}>
              <div className="dashboard-card-top">
                <div className="dashboard-icon">
                  <Icon />
                </div>

                <span className="dashboard-card-number">{number}</span>
              </div>

              <div className="dashboard-card-content">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>

              <button
                className="dashboard-button"
                onClick={() => navigate(path)}
              >
                {action}
                <FaArrowRight />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Dashboard;