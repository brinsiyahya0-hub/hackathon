export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5 rounded shadow-sm">
      <div className="container text-center">
        <h5 className="fw-bold mb-1">Gabès Eco Health</h5>
        <p className="mb-0">
          A platform raising awareness about environment, health, and water risks in Gabès.
        </p>
        <small className="text-secondary">
          © {new Date().getFullYear()} – Built for SDG 3, 6, and 12.
        </small>
      </div>
    </footer>
  );
}
