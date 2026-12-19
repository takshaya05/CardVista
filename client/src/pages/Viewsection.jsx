import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaLinkedin,
  FaInstagram,
  FaEye,
  FaEdit,
  FaTrash,
  FaIdCard,
  FaTimes,
  FaSave,
  FaUser,
  FaBriefcase,
  FaBuilding,
  FaQrcode,
  FaDownload
} from "react-icons/fa";
import { QRCodeCanvas } from "qrcode.react";

function ModalHeader({ title, label = "DIGITAL CARD", onClose }) {
  return (
    <div className="card-modal-header">
      <div>
        <span className="section-label">{label}</span>
        <h2 id="card-modal-title">{title}</h2>
      </div>

      <button
        type="button"
        className="modal-close-button"
        onClick={onClose}
        aria-label="Close modal"
      >
        <FaTimes />
      </button>
    </div>
  );
}

function Viewsection() {
  const navigate = useNavigate();
  const qrCanvasRef = useRef(null);
  const messageTimerRef = useRef(null);

  const apiUrl = (
    import.meta.env.VITE_API_URL ||
    "https://cardvista-server.onrender.com"
  ).replace(/\/+$/, "");

  const emptyForm = {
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

  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeAction, setActiveAction] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [viewCard, setViewCard] = useState(null);
  const [editCard, setEditCard] = useState(null);
  const [qrCard, setQrCard] = useState(null);
  const [editErrors, setEditErrors] = useState({});
  const [qrDownloading, setQrDownloading] = useState(false);

  const getId = (card) => card?._id || card?.id;

  const isBusy = (id) => activeAction?.id === id;

  const isAction = (id, action) =>
    activeAction?.id === id &&
    activeAction?.action === action;

  const clearMessages = () => {
    setError("");
    setSuccess("");

    if (messageTimerRef.current) {
      clearTimeout(messageTimerRef.current);
      messageTimerRef.current = null;
    }
  };

  const message = (type, text) => {
    clearMessages();

    if (type === "error") {
      setError(text);
    } else {
      setSuccess(text);
    }

    messageTimerRef.current = setTimeout(() => {
      setError("");
      setSuccess("");
      messageTimerRef.current = null;
    }, 3000);
  };

  useEffect(() => {
    let cancelled = false;

    const loadCards = async () => {
      try {
        const res = await fetch(`${apiUrl}/api/cards`);
        const data = await res.json().catch(() => null);

        if (!res.ok) {
          throw new Error(data?.message || "Failed to load cards.");
        }

        const fetchedCards = Array.isArray(data)
          ? data
          : Array.isArray(data?.cards)
            ? data.cards
            : [];

        if (!cancelled) {
          setCards(fetchedCards);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load digital cards.");
          setLoading(false);
        }
      }
    };

    loadCards();

    return () => {
      cancelled = true;
    };
  }, [apiUrl]);

  useEffect(() => {
    return () => {
      if (messageTimerRef.current) {
        clearTimeout(messageTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!viewCard && !editCard && !qrCard) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (viewCard) {
          setViewCard(null);
        } else if (editCard && !isAction(getId(editCard), "edit")) {
          setEditCard(null);
        } else if (qrCard && !qrDownloading) {
          setQrCard(null);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [viewCard, editCard, qrCard, activeAction, qrDownloading]);

  const handleView = (card) => {
    if (isBusy(getId(card))) return;

    clearMessages();
    setViewCard(card);
  };

  const handleEdit = (card) => {
    if (isBusy(getId(card))) return;

    clearMessages();
    setEditErrors({});
    setEditCard({ ...emptyForm, ...card });
  };

  const handleQr = (card) => {
    if (isBusy(getId(card))) return;

    clearMessages();
    setQrCard(card);
  };

  const handleDelete = async (id) => {
    if (!id || isBusy(id)) return;

    if (!window.confirm("Are you sure you want to delete this digital card?")) {
      return;
    }

    try {
      setActiveAction({ id, action: "delete" });
      clearMessages();

      const res = await fetch(`${apiUrl}/api/cards/${id}`, {
        method: "DELETE"
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message || "Failed to delete card.");
      }

      setCards((prev) =>
        prev.filter((card) => getId(card) !== id)
      );

      if (getId(viewCard) === id) setViewCard(null);
      if (getId(editCard) === id) setEditCard(null);
      if (getId(qrCard) === id) setQrCard(null);

      message("success", "Digital card deleted successfully.");
    } catch (err) {
      message("error", err.message || "Unable to delete digital card.");
    } finally {
      setActiveAction(null);
    }
  };

  const handleEditChange = ({ target: { name, value } }) => {
    if (name === "phone") {
      value = value.replace(/[^0-9+\-\s()]/g, "");
    }

    if (name === "name") {
      value = value.replace(/[^\p{L}\p{M}\s.'-]/gu, "");
    }

    setEditCard((prev) => ({
      ...prev,
      [name]: value
    }));

    setEditErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    clearMessages();
  };

  const validUrl = (value) => {
    if (!value?.trim()) return true;

    try {
      const url = /^https?:\/\//i.test(value)
        ? new URL(value)
        : new URL(`https://${value}`);

      return (
        ["http:", "https:"].includes(url.protocol) &&
        url.hostname.includes(".")
      );
    } catch {
      return false;
    }
  };

  const validateForm = () => {
    if (!editCard) return false;

    const errors = {};

    const name = editCard.name?.trim() || "";
    const phone = editCard.phone?.trim() || "";
    const email = editCard.email?.trim() || "";

    if (!name) {
      errors.name = "Full name is required.";
    } else if (!/^[\p{L}][\p{L}\p{M}\s.'-]{1,49}$/u.test(name)) {
      errors.name = "Enter a valid name.";
    }

    if (phone) {
      const digits = phone.replace(/\D/g, "");

      if (!/^[0-9+\-\s()]+$/.test(phone)) {
        errors.phone = "Invalid phone number.";
      } else if (digits.length < 7 || digits.length > 15) {
        errors.phone = "Phone number must contain 7 to 15 digits.";
      }
    }

    if (
      email &&
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)
    ) {
      errors.email = "Enter a valid email address.";
    }

    ["website", "linkedin", "instagram"].forEach((field) => {
      if (!validUrl(editCard[field])) {
        errors[field] = "Enter a valid URL.";
      }
    });

    const rules = {
      designation: /^[\p{L}\p{M}0-9\s&.,'()/-]{1,100}$/u,
      company: /^[\p{L}\p{M}0-9\s&.,'()/-]{1,100}$/u,
      location: /^[\p{L}\p{M}0-9\s.,'()/#&-]{1,150}$/u
    };

    Object.entries(rules).forEach(([field, regex]) => {
      const value = editCard[field]?.trim();

      if (value && !regex.test(value)) {
        errors[field] = `Enter a valid ${field}.`;
      }
    });

    setEditErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!editCard || !validateForm()) {
      message("error", "Please correct the highlighted fields.");
      return;
    }

    const id = getId(editCard);

    if (!id || isBusy(id)) return;

    try {
      setActiveAction({ id, action: "edit" });
      clearMessages();

      const dataToSend = Object.fromEntries(
        Object.keys(emptyForm).map((key) => [
          key,
          (editCard[key] || "").trim()
        ])
      );

      const res = await fetch(`${apiUrl}/api/cards/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(dataToSend)
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message || "Failed to update card.");
      }

      const responseCard = data?.card || data;

      if (
        !responseCard ||
        typeof responseCard !== "object" ||
        Array.isArray(responseCard)
      ) {
        throw new Error("Invalid server response.");
      }

      const updatedCard = {
        ...editCard,
        ...responseCard
      };

      if (!getId(updatedCard)) {
        throw new Error("Updated card ID is missing.");
      }

      setCards((prev) =>
        prev.map((card) =>
          getId(card) === id ? updatedCard : card
        )
      );

      if (getId(viewCard) === id) {
        setViewCard(updatedCard);
      }

      if (getId(qrCard) === id) {
        setQrCard(updatedCard);
      }

      setEditCard(null);
      setEditErrors({});

      message("success", "Digital card updated successfully.");
    } catch (err) {
      message("error", err.message || "Unable to update digital card.");
    } finally {
      setActiveAction(null);
    }
  };

  const externalUrl = (url) => {
    if (!url) return "#";

    return /^https?:\/\//i.test(url)
      ? url
      : `https://${url}`;
  };

  const mapsUrl = (location) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  const cleanUrl = (url) =>
    url?.replace(/^https?:\/\//i, "").replace(/\/$/, "") ||
    "Not provided";

  const qrValue = (card) =>
    `${window.location.origin}/card/${getId(card)}`;

  const downloadQr = () => {
    if (!qrCard || qrDownloading) return;

    try {
      setQrDownloading(true);

      const canvas = qrCanvasRef.current;

      if (!canvas) {
        throw new Error("QR code is not ready yet.");
      }

      const name = (qrCard.name || "CardVista-Card")
        .trim()
        .replace(/[^a-zA-Z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "") || "CardVista-Card";

      const link = document.createElement("a");

      link.download = `${name}-QR.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      message("success", "QR code downloaded successfully.");
    } catch (err) {
      message("error", err.message || "Unable to download QR code.");
    } finally {
      setQrDownloading(false);
    }
  };

  const renderDigitalCard = (card) => (
    <div className="digital-card">
      <div className="digital-card-glow" />

      <div className="digital-card-header">
        <div className="digital-card-brand">
          <img src="/CardVista.png" alt="CardVista" />
          <span>CARDVISTA</span>
        </div>

        <FaIdCard className="digital-card-mark" />
      </div>

      <div className="digital-card-body">
        <h2>{card.name || "Your Name"}</h2>
        <h3>{card.designation || "Your Designation"}</h3>
        <p>{card.company || "Your Company"}</p>

        <div className="digital-card-contact">
          {[
            [card.phone, FaPhone, `tel:${card.phone}`, card.phone],
            [card.email, FaEnvelope, `mailto:${card.email}`, card.email],
            [card.website, FaGlobe, externalUrl(card.website), cleanUrl(card.website)],
            [card.location, FaMapMarkerAlt, mapsUrl(card.location), card.location]
          ].map(([value, Icon, href, text], i) =>
            value && (
              <a
                key={i}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="card-contact-link"
              >
                <Icon />
                <span>{text}</span>
              </a>
            )
          )}
        </div>
      </div>

      <div className="digital-card-social">
        {[
          [card.linkedin, FaLinkedin],
          [card.instagram, FaInstagram]
        ].map(([url, Icon], i) =>
          url && (
            <a
              key={i}
              href={externalUrl(url)}
              target="_blank"
              rel="noopener noreferrer"
              className="card-social-link"
            >
              <Icon />
              <span>{cleanUrl(url)}</span>
            </a>
          )
        )}
      </div>
    </div>
  );

  const fields = [
    ["name", "Full Name", FaUser, "Enter your full name", "text"],
    ["designation", "Designation", FaBriefcase, "Enter your designation", "text"],
    ["company", "Company", FaBuilding, "Enter company name", "text"],
    ["phone", "Phone", FaPhone, "Enter phone number", "tel"],
    ["email", "Email", FaEnvelope, "Enter email address", "email"],
    ["website", "Website", FaGlobe, "https://example.com", "url"],
    ["location", "Location", FaMapMarkerAlt, "Enter location", "text"],
    ["linkedin", "LinkedIn", FaLinkedin, "https://linkedin.com/in/username", "url"],
    ["instagram", "Instagram", FaInstagram, "https://instagram.com/username", "url"]
  ];

  if (loading) {
    return (
      <section className="view-section">
        <div className="view-container">
          <div className="view-topbar">
            <button
              type="button"
              className="view-back-button"
              onClick={() => navigate("/dashboard")}
            >
              <FaArrowLeft />
              <span>Dashboard</span>
            </button>

            <div className="view-status">
              <span className="view-status-dot" />
              CARDVISTA STUDIO
            </div>
          </div>

          <div className="view-heading">
            <div className="view-eyebrow">
              <FaIdCard />
              DIGITAL CARDS
            </div>

            <h1>Your Digital <span>Cards</span></h1>

            <p>
              View, edit, share and manage your professional digital identity.
            </p>
          </div>

          <div className="cards-loading">
            <span className="loading-spinner" />
            <strong>Loading your digital cards</strong>
            <span>Please wait while we fetch your cards.</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="view-section">
      <div className="view-container">
        <div className="view-topbar">
          <button
            type="button"
            className="view-back-button"
            onClick={() => navigate("/dashboard")}
            disabled={!!activeAction}
          >
            <FaArrowLeft />
            <span>Dashboard</span>
          </button>

          <div className="view-status">
            <span className="view-status-dot" />
            CARDVISTA STUDIO
          </div>
        </div>

        <div className="view-heading-row">
          <div className="view-heading">
            <div className="view-eyebrow">
              <FaIdCard />
              DIGITAL CARDS
            </div>

            <h1>Your Digital <span>Cards.</span></h1>

            <p>
              View, edit, generate QR codes, and manage your professional digital identity.
            </p>
          </div>

          <button
            type="button"
            className="view-create-button"
            onClick={() => navigate("/dashboard/upload")}
            disabled={!!activeAction}
          >
            <FaIdCard />
            Create New Card
          </button>
        </div>

        <div className="view-overview">
          <div className="view-overview-icon">
            <FaIdCard />
          </div>

          <div>
            <span>YOUR COLLECTION</span>
            <strong>
              {cards.length} {cards.length === 1 ? "Digital Card" : "Digital Cards"}
            </strong>
          </div>

          <div className="view-overview-note">
            <span className="view-status-dot" />
            {cards.length ? "Your cards are ready to manage" : "No cards created yet"}
          </div>
        </div>

        {error && (
          <div className="view-alert view-error-alert" role="alert">
            <FaTimes />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="view-alert view-success-alert" role="status">
            <FaIdCard />
            <span>{success}</span>
          </div>
        )}

        {!cards.length ? (
          <div className="empty-cards">
            <div className="empty-cards-icon">
              <FaIdCard />
            </div>

            <span className="empty-cards-eyebrow">YOUR SPACE IS READY</span>

            <h2>No Digital Cards Found</h2>

            <p>
              Create your first digital visiting card and keep your professional contact details ready to share.
            </p>

            <button
              type="button"
              className="view-create-button empty-create-button"
              onClick={() => navigate("/dashboard/upload")}
            >
              <FaIdCard />
              Create Your First Card
            </button>
          </div>
        ) : (
          <div className="cards-list">
            {cards.map((card) => {
              const id = getId(card);
              const busy = isBusy(id);

              return (
                <div className="digital-card-wrapper" key={id}>
                  {renderDigitalCard(card)}

                  <div className="card-actions">
                    <button
                      type="button"
                      className="card-action-button"
                      onClick={() => handleView(card)}
                      disabled={busy}
                    >
                      <FaEye /> View
                    </button>

                    <button
                      type="button"
                      className="card-action-button"
                      onClick={() => handleEdit(card)}
                      disabled={busy}
                    >
                      <FaEdit /> Edit
                    </button>

                    <button
                      type="button"
                      className="card-action-button"
                      onClick={() => handleQr(card)}
                      disabled={busy}
                    >
                      <FaQrcode /> QR Code
                    </button>

                    <button
                      type="button"
                      className="card-action-button delete-action"
                      onClick={() => handleDelete(id)}
                      disabled={busy}
                    >
                      <FaTrash />
                      {isAction(id, "delete") ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {viewCard && (
        <div className="card-modal-overlay" onClick={() => setViewCard(null)}>
          <div
            className="card-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="card-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <ModalHeader title="Card Details" onClose={() => setViewCard(null)} />

            <div className="modal-card-preview">
              {renderDigitalCard(viewCard)}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setViewCard(null)}
              >
                Close
              </button>

              <button
                type="button"
                className="primary-button"
                onClick={() => {
                  const card = viewCard;
                  setViewCard(null);
                  handleEdit(card);
                }}
              >
                <FaEdit /> Edit Card
              </button>

              <button
                type="button"
                className="primary-button"
                onClick={() => {
                  const card = viewCard;
                  setViewCard(null);
                  handleQr(card);
                }}
              >
                <FaQrcode /> QR Code
              </button>
            </div>
          </div>
        </div>
      )}

      {editCard && (
        <div
          className="card-modal-overlay"
          onClick={() => !isAction(getId(editCard), "edit") && setEditCard(null)}
        >
          <div
            className="card-modal edit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="card-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <ModalHeader
              title="Edit Card"
              onClose={() => !isAction(getId(editCard), "edit") && setEditCard(null)}
            />

            <form onSubmit={handleUpdate}>
              <div className="edit-form-grid">
                {fields.map(([name, label, Icon, placeholder, type]) => (
                  <div className="form-group" key={name}>
                    <label htmlFor={`edit-${name}`}>
                      <Icon /> {label}
                    </label>

                    <input
                      id={`edit-${name}`}
                      type={type}
                      name={name}
                      value={editCard[name] || ""}
                      onChange={handleEditChange}
                      placeholder={placeholder}
                      maxLength={
                        name === "name" ? 50 : name === "location" ? 150 : 250
                      }
                      inputMode={
                        type === "url" ? "url" : type === "tel" ? "tel" : undefined
                      }
                      required={name === "name"}
                      aria-invalid={!!editErrors[name]}
                      aria-describedby={editErrors[name] ? `error-${name}` : undefined}
                    />

                    {editErrors[name] && (
                      <small className="field-error" id={`error-${name}`}>
                        {editErrors[name]}
                      </small>
                    )}
                  </div>
                ))}
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setEditCard(null)}
                  disabled={isAction(getId(editCard), "edit")}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={isAction(getId(editCard), "edit")}
                >
                  <FaSave />
                  {isAction(getId(editCard), "edit") ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {qrCard && (
        <div
          className="card-modal-overlay"
          onClick={() => !qrDownloading && setQrCard(null)}
        >
          <div
            className="card-modal qr-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="card-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <ModalHeader
              title="Generate QR Code"
              label="CARDVISTA QR"
              onClose={() => !qrDownloading && setQrCard(null)}
            />

            <div className="qr-modal-content">
              <div className="qr-card-info">
                <FaIdCard />

                <div>
                  <h3>{qrCard.name || "Digital Card"}</h3>
                  <p>{qrCard.designation || "CardVista Digital Visiting Card"}</p>
                  {qrCard.company && <span>{qrCard.company}</span>}
                </div>
              </div>

              <div className="qr-code-container">
                <QRCodeCanvas
                  ref={qrCanvasRef}
                  value={qrValue(qrCard)}
                  size={280}
                  bgColor="#ffffff"
                  fgColor="#071018"
                  level="H"
                  includeMargin
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setQrCard(null)}
                  disabled={qrDownloading}
                >
                  Close
                </button>

                <button
                  type="button"
                  className="primary-button"
                  onClick={downloadQr}
                  disabled={qrDownloading}
                >
                  <FaDownload />
                  {qrDownloading ? "Downloading..." : "Download QR"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Viewsection;