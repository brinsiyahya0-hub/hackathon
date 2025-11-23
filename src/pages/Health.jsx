export default function Health() {
  return (
     <div className="animate__animated animate__fadeIn">

      {/* Header Banner */}
      <div
        className="p-4 text-center mb-5 rounded shadow-sm"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
        }}
      >
        <h1 className="fw-bold display-5">Health Risks in Gabès</h1>
        <p className="lead">
          Pollution affects the lungs, skin, blood, and overall well-being of residents.
        </p>
      </div>

      {/* 4 Health Cards */}
      <div className="row mb-5">

        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card h-100 shadow-sm border-danger">
            <div className="card-body text-center">
              <h2 className="text-danger mb-3">🫁</h2>
              <h5 className="fw-bold">Respiratory Issues</h5>
              <p>
                Air pollution increases asthma, coughing, shortness of breath, and lung irritation.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card h-100 shadow-sm border-warning">
            <div className="card-body text-center">
              <h2 className="text-warning mb-3">🤧</h2>
              <h5 className="fw-bold">Skin Allergies</h5>
              <p>
                Toxic dust and chemicals cause rashes, itching, eye irritation, and dryness.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card h-100 shadow-sm border-primary">
            <div className="card-body text-center">
              <h2 className="text-primary mb-3">🤕</h2>
              <h5 className="fw-bold">Headaches & Fatigue</h5>
              <p>
                Chemical exposure contributes to frequent headaches and chronic tiredness.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card h-100 shadow-sm border-dark">
            <div className="card-body text-center">
              <h2 className="text-dark mb-3">⚠️</h2>
              <h5 className="fw-bold">Long-Term Risks</h5>
              <p>
                Long exposure increases risks of cancer, heart disease, and chronic illness.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Key Facts */}
      <h3 className="fw-bold mb-3">Health Impact in Gabès</h3>

      <ul className="list-group mb-4">
        <li className="list-group-item">
          🧪 Many residents near industrial areas report chronic coughing and breathing difficulties.
        </li>
        <li className="list-group-item">
          🤧 Skin irritation cases increase during periods of heavy emissions.
        </li>
        <li className="list-group-item">
          🫁 The region shows higher respiratory disease rates compared to national average.
        </li>
        <li className="list-group-item">
          😵‍💫 Pollution contributes to headaches, nausea, and long-term fatigue.
        </li>
        <li className="list-group-item">
          ⚠️ Exposure to toxic chemicals is linked to increased cancer risk.
        </li>
      </ul>

    </div>
  );
}
