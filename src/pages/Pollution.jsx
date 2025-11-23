export default function Pollution() {
  return (
    <div className="animate__animated animate__fadeIn">

      {/* Banner Section */}
      <div
        className="p-4 text-center mb-5 rounded shadow-sm"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1500&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
        }}
      >
        <h1 className="fw-bold display-5">Pollution in Gabès</h1>
        <p className="lead">
          Understanding the environmental crisis affecting air, water, and soil.
        </p>
      </div>

      {/* 4 Pollution Cards */}
      <div className="row mb-5">

        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card h-100 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1519838251292-7a56f1e36f8b?auto=format&fit=crop&w=900&q=80"
              className="card-img-top"
              alt="Air Pollution"
            />
            <div className="card-body">
              <h5 className="fw-bold">Air Pollution</h5>
              <p>
                Emissions from phosphate factories release sulfur dioxide and toxic dust.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card h-100 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=900&q=80"
              className="card-img-top"
              alt="Water Pollution"
            />
            <div className="card-body">
              <h5 className="fw-bold">Water Pollution</h5>
              <p>
                Chemical waste and phosphogypsum discharge affect groundwater and the sea.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card h-100 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=80"
              className="card-img-top"
              alt="Soil Degradation"
            />
            <div className="card-body">
              <h5 className="fw-bold">Soil Degradation</h5>
              <p>
                Pollutants harm agricultural lands, reducing crop quality and soil fertility.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card h-100 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80"
              className="card-img-top"
              alt="Marine Impact"
            />
            <div className="card-body">
              <h5 className="fw-bold">Marine Damage</h5>
              <p>
                Toxic waste affects the Gulf of Gabès, destroying sea life & ecosystems.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Key Facts Section */}
      <h3 className="fw-bold mb-3">Key Facts About Gabès Pollution</h3>

      <ul className="list-group mb-5">
        <li className="list-group-item">
          🌫 Gabès is one of Tunisia’s most polluted regions due to chemical industries.
        </li>
        <li className="list-group-item">
          🧪 Phosphates and phosphogypsum waste are major sources of contamination.
        </li>
        <li className="list-group-item">
          🌊 Marine life in the Gulf of Gabès has decreased dramatically in the last 20 years.
        </li>
        <li className="list-group-item">
          🫁 Residents report high rates of respiratory and skin problems.
        </li>
        <li className="list-group-item">
          🚫 Waste management is insufficient, contributing to soil and water degradation.
        </li>
      </ul>
    </div>
  );
}
