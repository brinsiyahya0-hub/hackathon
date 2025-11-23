import { useEffect, useState } from "react";

const STORAGE_KEY = "gabesEcoReports";

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [type, setType] = useState("Air pollution");
  const [severity, setSeverity] = useState(3);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageData, setImageData] = useState(null);

  const [filterType, setFilterType] = useState("all");
  const [filterSeverity, setFilterSeverity] = useState("all");

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setReports(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Error reading reports from localStorage", err);
    }
  }, []);

  // Save to localStorage whenever reports change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  }, [reports]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setImageData(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageData(reader.result); // base64 string
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim() || !location.trim()) {
      alert("Please fill in location and description.");
      return;
    }

    const newReport = {
      id: Date.now(),
      type,
      severity: Number(severity),
      location: location.trim(),
      description: description.trim(),
      imageData,
      createdAt: new Date().toLocaleString(),
    };

    setReports((prev) => [newReport, ...prev]);

    // Reset form
    setDescription("");
    setLocation("");
    setSeverity(3);
    setType("Air pollution");
    setImageData(null);
    e.target.reset();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this report?")) return;
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const severityBadgeClass = (sev) => {
    if (sev >= 4) return "badge bg-danger";
    if (sev === 3) return "badge bg-warning text-dark";
    return "badge bg-success";
  };

  const severityLabel = (sev) => {
    if (sev >= 4) return "High";
    if (sev === 3) return "Medium";
    return "Low";
  };

  const filteredReports = reports.filter((r) => {
    const typeOk = filterType === "all" || r.type === filterType;
    const sevOk =
      filterSeverity === "all" || r.severity === Number(filterSeverity);
    return typeOk && sevOk;
  });

  return (
    <div className="animate__animated animate__fadeIn">
      {/* Header */}
      <div className="mb-4">
        <h1 className="fw-bold mb-1">Citizen Reports</h1>
        <p className="text-muted">
          Log what you see in Gabès: smells, water quality, symptoms, or waste issues.
          Reports are stored locally in your browser.
        </p>
      </div>

      {/* Form */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title fw-bold mb-3">Submit a new report</h5>

          <form onSubmit={handleSubmit}>

            <div className="row g-3">
              {/* Type */}
              <div className="col-md-4">
                <label className="form-label fw-semibold">Issue type</label>
                <select
                  className="form-select"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option>Air pollution</option>
                  <option>Water quality</option>
                  <option>Health symptom</option>
                  <option>Waste / dumping</option>
                </select>
              </div>

              {/* Severity */}
              <div className="col-md-4">
                <label className="form-label fw-semibold">
                  Severity (1–5)
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  className="form-range"
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                />
                <div>
                  <span className={severityBadgeClass(Number(severity))}>
                    {severity}/5 – {severityLabel(Number(severity))}
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="col-md-4">
                <label className="form-label fw-semibold">Location</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Near industrial zone, city center..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              {/* Description */}
              <div className="col-12">
                <label className="form-label fw-semibold">
                  Description
                </label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Describe what you observed (smell, color, symptoms, time...)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Image */}
              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  Optional image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={handleImageChange}
                />
                <small className="text-muted">
                  If you have a photo of the issue, you can attach it.
                </small>
              </div>
            </div>

            <button type="submit" className="btn btn-primary mt-3">
              Save report
            </button>
          </form>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-3">
        <div className="card-body d-flex flex-wrap gap-3 align-items-center">
          <strong>Filter reports:</strong>

          <select
            className="form-select w-auto"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">All types</option>
            <option value="Air pollution">Air pollution</option>
            <option value="Water quality">Water quality</option>
            <option value="Health symptom">Health symptom</option>
            <option value="Waste / dumping">Waste / dumping</option>
          </select>

          <select
            className="form-select w-auto"
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
          >
            <option value="all">All severities</option>
            <option value="1">1 – Low</option>
            <option value="2">2 – Low</option>
            <option value="3">3 – Medium</option>
            <option value="4">4 – High</option>
            <option value="5">5 – High</option>
          </select>
        </div>
      </div>

      {/* Reports list */}
      {filteredReports.length === 0 ? (
        <p className="text-muted">
          No reports yet. Be the first to log an observation in Gabès.
        </p>
      ) : (
        <div className="row">
          {filteredReports.map((r) => (
            <div className="col-md-6 mb-4" key={r.id}>
              <div className="card shadow-sm h-100">
                {r.imageData && (
                  <img
                    src={r.imageData}
                    className="card-img-top"
                    alt="Report"
                    style={{ maxHeight: "200px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <span className="badge bg-secondary">{r.type}</span>
                    <span className={severityBadgeClass(r.severity)}>
                      {r.severity}/5 – {severityLabel(r.severity)}
                    </span>
                  </div>

                  <p className="mb-1">
                    <strong>Location:</strong> {r.location}
                  </p>
                  <p className="mb-2">{r.description}</p>

                  <p className="text-muted mb-3" style={{ fontSize: "0.85rem" }}>
                    Logged at: {r.createdAt}
                  </p>

                  <button
                    className="btn btn-sm btn-outline-danger mt-auto"
                    onClick={() => handleDelete(r.id)}
                  >
                    Delete report
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
