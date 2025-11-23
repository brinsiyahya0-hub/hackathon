export default function Layout({ children }) {
  return (
    <div
      className="container"
      style={{
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      {children}
    </div>
  );
}
