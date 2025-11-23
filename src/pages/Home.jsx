export default function Home() {
  return (
    <div className="animate__animated animate__bounceInDown">
      

      {/* Hero Section */}
      <div
        className="p-5 text-center mb-5 rounded shadow-sm"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1500&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
        }}
      >
        <h1 className="display-4 fw-bold">Gabès Eco Health Monitor</h1>
        <p className="lead fw-semibold">
          Understand the environmental and health crisis affecting Gabès.
        </p>
        <button className="btn btn-primary btn-lg mt-3">
          Explore the Crisis
        </button>
      </div>

      {/* Cards */}
      <div className="row text-center mb-5">

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm h-100">
            <img
              src="https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=80"
              className="card-img-top"
              alt="Air Pollution"
            />
            <div className="card-body">
              <h5 className="card-title fw-bold">Air Pollution</h5>
              <p>Industrial emissions affect air quality and respiratory health.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm h-100">
            <img
              src="https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=900&q=80"
              className="card-img-top"
              alt="Water Quality"
            />
            <div className="card-body">
              <h5 className="card-title fw-bold">Water Quality</h5>
              <p>Salinity and chemical waste affect drinking and irrigation water.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm h-100">
            <img
              src="https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=900&q=80"
              className="card-img-top"
              alt="Health Risks"
            />
            <div className="card-body">
              <h5 className="card-title fw-bold">Health Risks</h5>
              <p>Pollution increases irritation, asthma, and long-term diseases.</p>
            </div>
          </div>
        </div>

      </div>

      {/* SDG Section */}
      <h3 className="fw-bold text-center mb-4">Our SDG Focus</h3>

      <div className="row text-center">

        <div className="col-md-4 mb-3">
          <div className="alert alert-success d-flex flex-column align-items-center">
            <img
              src="https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/08/E_SDG-goals-icons-individual-rgb-03.png"
              alt="SDG 3"
              width="60"
              className="mb-2"
            />
            <strong>SDG 3</strong> – Good Health and Well-Being
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="alert alert-info d-flex flex-column align-items-center">
            <img
              src="https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/08/E_SDG-goals-icons-individual-rgb-06.png"
              alt="SDG 6"
              width="60"
              className="mb-2"
            />
            <strong>SDG 6</strong> – Clean Water and Sanitation
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="alert alert-warning d-flex flex-column align-items-center">
            <img
              src="https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/08/E_SDG-goals-icons-individual-rgb-12.png"
              alt="SDG 12"
              width="60"
              className="mb-2"
            />
            <strong>SDG 12</strong> – Responsible Consumption
          </div>
        </div>

      </div>

    </div>
  );
}
