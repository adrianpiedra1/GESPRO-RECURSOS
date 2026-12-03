function Navbar({ onOpenUpload }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center" href="#inicio">
          <i className="bi bi-collection-play-fill me-2 fs-4"></i>
          <span>Repositorio GESPRO</span>
        </a>
        <button
          className="btn btn-light text-primary fw-semibold"
          onClick={onOpenUpload}
        >
          <i className="bi bi-plus-circle-fill me-2"></i>
          Cargar Recurso
        </button>
      </div>
    </nav>
  );
}

export default Navbar;