import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaIdCard,
  FaUser,
  FaBriefcase,
  FaBuilding,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaLinkedin,
  FaInstagram,
  FaSave,
  FaArrowLeft,
  FaEye,
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner,
  FaRedo,
  FaExternalLinkAlt,
  FaVenusMars
} from "react-icons/fa";

function Uploadsection() {
  const navigate = useNavigate();

  const initialFormData = {
    name: "",
    designation: "",
    company: "",
    phone: "",
    email: "",
    website: "",
    location: "",
    linkedin: "",
    instagram: ""
  };

  const [formData, setFormData] = useState(initialFormData);
  const [gender, setGender] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isFlipped, setIsFlipped] = useState(false);

  const apiUrl =
    import.meta.env.VITE_API_URL ||
    "https://cardvista-backend.onrender.com";

  const fields = [
    {
      name: "designation",
      label: "Designation",
      icon: FaBriefcase,
      placeholder: "e.g. Software Engineer",
      type: "text"
    },
    {
      name: "company",
      label: "Company",
      icon: FaBuilding,
      placeholder: "Enter company name",
      type: "text"
    },
    {
      name: "phone",
      label: "Phone Number",
      icon: FaPhone,
      placeholder: "+91 98765 43210",
      type: "tel"
    },
    {
      name: "location",
      label: "Location",
      icon: FaMapMarkerAlt,
      placeholder: "City, Country",
      type: "text"
    },
    {
      name: "email",
      label: "Email Address",
      icon: FaEnvelope,
      placeholder: "name@example.com",
      type: "email"
    },
    {
      name: "website",
      label: "Website",
      icon: FaGlobe,
      placeholder: "https://example.com",
      type: "url"
    },
    {
      name: "linkedin",
      label: "LinkedIn Profile",
      icon: FaLinkedin,
      placeholder: "https://linkedin.com/in/username",
      type: "url"
    },
    {
      name: "instagram",
      label: "Instagram Profile",
      icon: FaInstagram,
      placeholder: "https://instagram.com/username",
      type: "url"
    }
  ];

  const validateUrl = (value, field) => {
    if (!value.trim()) return "This field is required.";

    try {
      const url = new URL(value.trim());

      if (!["http:", "https:"].includes(url.protocol)) {
        return "Only HTTP and HTTPS links are allowed.";
      }

      if (
        !url.hostname.includes(".") ||
        url.hostname.startsWith(".") ||
        url.hostname.endsWith(".") ||
        url.hostname.includes("..")
      ) {
        return "Enter a valid website address.";
      }

      if (url.username || url.password) {
        return "URL must not contain login credentials.";
      }

      if (
        field === "linkedin" &&
        !/(^|\.)linkedin\.com$/i.test(url.hostname)
      ) {
        return "Enter a valid LinkedIn profile URL.";
      }

      if (
        field === "instagram" &&
        !/(^|\.)instagram\.com$/i.test(url.hostname)
      ) {
        return "Enter a valid Instagram profile URL.";
      }

      if (
        (field === "linkedin" || field === "instagram") &&
        url.pathname === "/"
      ) {
        return "Enter your actual profile URL.";
      }

      return "";
    } catch {
      return "Enter a valid URL starting with https://.";
    }
  };

  const validateForm = () => {
    const errors = {};
    const values = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, value.trim()])
    );

    const {
      name,
      designation,
      company,
      phone,
      email,
      website,
      location,
      linkedin,
      instagram
    } = values;

    if (!name) {
      errors.name = "Full name is required.";
    } else if (!/^[\p{L}][\p{L}\s.'-]{1,49}$/u.test(name)) {
      errors.name = "Enter a valid name.";
    }

    if (!gender) {
      errors.gender = "Please select a gender.";
    }

    if (!designation) {
      errors.designation = "Designation is required.";
    } else if (!/^[\p{L}\p{N}\s&.,'()/-]{1,100}$/u.test(designation)) {
      errors.designation = "Enter a valid designation.";
    }

    if (!company) {
      errors.company = "Company is required.";
    } else if (!/^[\p{L}\p{N}\s&.,'()/-]{1,100}$/u.test(company)) {
      errors.company = "Enter a valid company name.";
    }

    if (!phone) {
      errors.phone = "Phone number is required.";
    } else if (!/^[0-9+\-\s()]+$/.test(phone)) {
      errors.phone = "Only numbers and + - ( ) are allowed.";
    } else {
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        errors.phone = "Phone number must contain 7 to 15 digits.";
      }
    }

    if (!email) {
      errors.email = "Email address is required.";
    } else {
      const emailPattern =
        /^[A-Za-z0-9]+([._%+-][A-Za-z0-9]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

      if (
        !emailPattern.test(email) ||
        email.includes("..") ||
        email.split("@")[1]?.includes("..")
      ) {
        errors.email = "Enter a valid email address.";
      }
    }

    if (!location) {
      errors.location = "Location is required.";
    } else if (!/^[\p{L}\p{N}\s.,'()/#&-]{1,150}$/u.test(location)) {
      errors.location = "Enter a valid location.";
    }

    [website, linkedin, instagram].forEach((value, index) => {
      const field = ["website", "linkedin", "instagram"][index];
      const validationError = validateUrl(value, field);
      if (validationError) errors[field] = validationError;
    });

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = ({ target: { name, value } }) => {
    const updatedValue =
      name === "phone" ? value.replace(/[^0-9+\-\s()]/g, "") : value;

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue
    }));

    setMessage("");
    setError("");
    setFieldErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };

  const handleGenderChange = (value) => {
    setGender(value);
    setMessage("");
    setError("");
    setFieldErrors((prev) => ({
      ...prev,
      gender: ""
    }));
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setGender("");
    setFieldErrors({});
    setMessage("");
    setError("");
    setIsFlipped(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!validateForm()) {
      setError("Please complete all fields and correct the highlighted entries.");
      return;
    }

    setLoading(true);

    try {
      const cleanedData = {
        ...Object.fromEntries(
          Object.entries(formData).map(([key, value]) => [key, value.trim()])
        ),
        gender
      };

      const response = await fetch(`${apiUrl}/api/cards`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(cleanedData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save digital card.");
      }

      setMessage("Digital card saved successfully.");
      setFormData(initialFormData);
      setGender("");
      setFieldErrors({});
      setIsFlipped(false);

      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const completedFields =
    Object.values(formData).filter((value) => value.trim()).length +
    (gender ? 1 : 0);
  const completion = Math.round((completedFields / 10) * 100);

  const PreviewValue = ({ icon: Icon, value, label }) => (
    <div className="preview-detail">
      <Icon />
      <span>{value || label}</span>
    </div>
  );

  const getAvatar = () => {
    if (gender === "male") return "👨";
    if (gender === "female") return "👩";
    return <FaUser />;
  };

  const handlePreviewKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <section className="upload-section">
      <div className="upload-container">
        <div className="upload-topbar">
          <button
            type="button"
            className="upload-back"
            onClick={() => navigate("/dashboard")}
            disabled={loading}
          >
            <FaArrowLeft />
            <span>Dashboard</span>
          </button>

          <div className="upload-status">
            <span className="status-dot"></span>
            CARDVISTA STUDIO
          </div>
        </div>

        <div className="upload-heading">
          <div className="upload-eyebrow">
            <FaIdCard />
            DIGITAL IDENTITY
          </div>
          <h1>Create Your <span>Digital Card.</span></h1>
          <p>
            Build your professional identity and share your contact information
            through your digital visiting card.
          </p>
        </div>

        <div className="upload-workspace">
          <div className="upload-main">
            <div className="upload-card">
              <div className="upload-card-topline">
                <div className="upload-card-heading">
                  <div className="heading-icon">
                    <FaIdCard />
                  </div>
                  <div>
                    <h2>Card Information</h2>
                    <p>Enter your professional details below.</p>
                  </div>
                </div>

                <div className="completion-section">
                  <div className="completion-info">
                    <span>PROFILE COMPLETION</span>
                    <strong>{completion}%</strong>
                  </div>
                  <div
                    className="completion-track"
                    role="progressbar"
                    aria-valuenow={completion}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="completion-fill"
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                </div>
              </div>

              {message && (
                <div className="upload-alert success-alert">
                  <FaCheckCircle />
                  {message}
                </div>
              )}

              {error && (
                <div className="upload-alert error-alert">
                  <FaExclamationCircle />
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="upload-form-grid">
                  <div className={`upload-field ${fieldErrors.name ? "has-error" : ""}`}>
                    <label htmlFor="name">
                      <FaUser />
                      Full Name
                    </label>
                    <div className="input-wrapper">
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        maxLength={50}
                        autoComplete="name"
                        required
                        aria-invalid={!!fieldErrors.name}
                      />
                      {formData.name && !fieldErrors.name && (
                        <FaCheckCircle className="input-check" />
                      )}
                    </div>
                    {fieldErrors.name && (
                      <div className="field-footer">
                        <small className="field-error">{fieldErrors.name}</small>
                      </div>
                    )}
                  </div>

                  <div className={`upload-field gender-field ${fieldErrors.gender ? "has-error" : ""}`}>
                    <label>
                      <FaVenusMars />
                      Gender
                    </label>
                    <div className="gender-options">
                      <button
                        type="button"
                        className={`gender-option ${gender === "male" ? "active" : ""}`}
                        onClick={() => handleGenderChange("male")}
                        disabled={loading}
                        aria-pressed={gender === "male"}
                      >
                        <span>👨</span>
                        <small>Male</small>
                      </button>
                      <button
                        type="button"
                        className={`gender-option ${gender === "female" ? "active" : ""}`}
                        onClick={() => handleGenderChange("female")}
                        disabled={loading}
                        aria-pressed={gender === "female"}
                      >
                        <span>👩</span>
                        <small>Female</small>
                      </button>
                    </div>
                    {fieldErrors.gender && (
                      <div className="field-footer">
                        <small className="field-error">{fieldErrors.gender}</small>
                      </div>
                    )}
                  </div>

                  {fields.map((field) => {
                    const Icon = field.icon;
                    return (
                      <div
                        className={`upload-field ${fieldErrors[field.name] ? "has-error" : ""}`}
                        key={field.name}
                      >
                        <label htmlFor={field.name}>
                          <Icon />
                          {field.label}
                        </label>
                        <div className="input-wrapper">
                          <input
                            id={field.name}
                            type={field.type}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            maxLength={field.name === "phone" ? 20 : 250}
                            autoComplete={
                              field.name === "company"
                                ? "organization"
                                : field.name === "phone"
                                  ? "tel"
                                  : field.name === "email"
                                    ? "email"
                                    : "off"
                            }
                            inputMode={
                              field.type === "url"
                                ? "url"
                                : field.type === "tel"
                                  ? "tel"
                                  : undefined
                            }
                            required
                            aria-invalid={!!fieldErrors[field.name]}
                            aria-describedby={
                              fieldErrors[field.name]
                                ? `${field.name}-error`
                                : undefined
                            }
                          />
                          {formData[field.name] && !fieldErrors[field.name] && (
                            <FaCheckCircle className="input-check" />
                          )}
                        </div>
                        {fieldErrors[field.name] && (
                          <div className="field-footer">
                            <small
                              className="field-error"
                              id={`${field.name}-error`}
                            >
                              {fieldErrors[field.name]}
                            </small>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="upload-form-actions">
                  <button
                    type="button"
                    className="upload-reset"
                    onClick={handleReset}
                    disabled={loading}
                  >
                    <FaRedo />
                    Reset
                  </button>
                  <button
                    type="button"
                    className="upload-cancel"
                    onClick={() => navigate("/dashboard")}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="upload-submit"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <FaSpinner className="spin-icon" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <FaSave />
                        Save Digital Card
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <aside className="upload-preview">
            <div className="preview-heading">
              <div>
                <span>LIVE PREVIEW</span>
                <h2>Your Digital Identity</h2>
              </div>
              <FaEye />
            </div>

            <div
              className="preview-flip-container"
              onClick={() => setIsFlipped((prev) => !prev)}
              onKeyDown={handlePreviewKeyDown}
              role="button"
              tabIndex={0}
              aria-label={isFlipped ? "Show front of digital card" : "Show back of digital card"}
              aria-pressed={isFlipped}
            >
              <div className={`preview-flipper ${isFlipped ? "is-flipped" : ""}`}>
                <div className="preview-card preview-card-front">
                  <div className="preview-card-top">
                    <div className="preview-brand">
                      <FaIdCard />
                      CARDVISTA
                    </div>
                    <span>VIRTUAL CARD</span>
                  </div>

                  <div className="preview-avatar">
                    {getAvatar()}
                  </div>

                  <div className="preview-identity">
                    <h3>{formData.name || "Your Name"}</h3>
                    <p>{formData.designation || "Your Designation"}</p>
                    <span>{formData.company || "Your Company"}</span>
                  </div>

                  <div className="preview-divider" />

                  <div className="preview-front-gender">
                    <FaVenusMars />
                    <span>{gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : "Gender"}</span>
                  </div>

                  <div className="preview-card-footer">
                    <span>PROFESSIONAL IDENTITY</span>
                    <FaExternalLinkAlt />
                  </div>
                </div>

                <div className="preview-card preview-card-back">
                  <div className="preview-card-top">
                    <div className="preview-brand">
                      <FaIdCard />
                      CARDVISTA
                    </div>
                    <span>CONTACT DETAILS</span>
                  </div>

                  <div className="preview-back-title">Get in touch</div>

                  <div className="preview-details">
                    <PreviewValue
                      icon={FaPhone}
                      value={formData.phone}
                      label="Phone number"
                    />
                    <PreviewValue
                      icon={FaMapMarkerAlt}
                      value={formData.location}
                      label="Location"
                    />
                    <PreviewValue
                      icon={FaEnvelope}
                      value={formData.email}
                      label="Email address"
                    />
                    <PreviewValue
                      icon={FaGlobe}
                      value={formData.website}
                      label="Website"
                    />
                    <PreviewValue
                      icon={FaLinkedin}
                      value={formData.linkedin}
                      label="LinkedIn profile"
                    />
                    <PreviewValue
                      icon={FaInstagram}
                      value={formData.instagram}
                      label="Instagram profile"
                    />
                  </div>

                  <div className="preview-card-footer">
                    <span>CARDVISTA CONTACT</span>
                    <FaRedo />
                  </div>
                </div>
              </div>
            </div>

            <div className="preview-flip-hint">
              <FaRedo />
              <span>Click the card to {isFlipped ? "view the front" : "flip and view the back"}.</span>
            </div>

            <div className="preview-progress">
              <div>
                <span>Fields completed</span>
                <strong>{completedFields}/10</strong>
              </div>
              <div className="preview-progress-track">
                <div style={{ width: `${completion}%` }} />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Uploadsection;