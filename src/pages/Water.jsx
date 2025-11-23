export default function Water() {
  return (
    <div className="animate__animated animate__fadeIn">

      {/* Header Banner */}
      <div
        className="p-4 text-center mb-5 rounded shadow-sm"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,255,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1500&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
        }}
      >
        <h1 className="fw-bold display-5">Water Safety in Gabès</h1>
        <p className="lead">
          Water in Gabès is affected by salinity, industrial waste, and scarcity.
        </p>
      </div>

      {/* 3 Info Cards */}
      <div className="row mb-5">

        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-primary">
            <div className="card-body text-center">
              <h2 className="mb-3 text-primary">💧</h2>
              <h5 className="fw-bold">High Salinity</h5>
              <p>
                Many areas in Gabès suffer from water salinity, making tap water unsafe for drinking.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-info">
            <div className="card-body text-center">
              <h2 className="mb-3 text-info">🧪</h2>
              <h5 className="fw-bold">Chemical Contamination</h5>
              <p>
                Waste from phosphate industries affects groundwater and sea water.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-warning">
            <div className="card-body text-center">
              <h2 className="mb-3 text-warning">🚱</h2>
              <h5 className="fw-bold">Water Scarcity</h5>
              <p>
                Limited water resources create shortages, especially during summer.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Indicators Section */}
      <h3 className="fw-bold mb-3">Water Quality Indicators</h3>

      <ul className="list-group mb-4">
        <li className="list-group-item">🧂 <strong>Salinity:</strong> High salinity in many neighborhoods.</li>
        <li className="list-group-item">👃 <strong>Smell:</strong> Strong chemical odors may indicate contamination.</li>
        <li className="list-group-item">👁 <strong>Color:</strong> Yellow or cloudy water should NOT be consumed.</li>
        <li className="list-group-item">⚠️ <strong>Health Risks:</strong> Irritation, stomach issues, long-term toxicity.</li>
      </ul>

      {/* Tips */}
      <h3 className="fw-bold mb-3">Safety Tips for Residents</h3>

      <ul className="list-group">
        <li className="list-group-item">💧 Use filtered or bottled water for drinking.</li>
        <li className="list-group-item">🍲 Boil water before cooking if unsure.</li>
        <li className="list-group-item">🚿 Avoid contact with discolored water during showers.</li>
        <li className="list-group-item">📢 Report unusual smells or colors to local authorities.</li>
      </ul>

    </div>
  );
}
