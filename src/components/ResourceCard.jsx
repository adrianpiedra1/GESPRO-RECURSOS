const IMAGEN_POR_DEFECTO =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='320' viewBox='0 0 600 320'><rect width='600' height='320' fill='%230d6efd'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='26' font-weight='bold'>Recurso Educativo GESPRO</text></svg>";

function ResourceCard({ recurso, onSelectResource }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm border-0">
        <img
          src={recurso.imagenPortada || IMAGEN_POR_DEFECTO}
          className="card-img-top"
          alt={recurso.titulo}
          style={{ height: "170px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <div className="mb-2 d-flex flex-wrap gap-1">
            <span className="badge bg-primary-subtle text-primary border border-primary-subtle">
              {recurso.area}
            </span>
            <span className="badge bg-secondary-subtle text-secondary border border-secondary-subtle">
              {recurso.tipo}
            </span>
          </div>
          <h5 className="card-title fs-6 fw-bold text-dark">{recurso.titulo}</h5>
          <p className="card-text text-muted small flex-grow-1">
            {recurso.descripcion}
          </p>
          <div className="d-flex justify-content-between align-items-center pt-2 border-top mt-2">
            <small className="text-muted">
              <i className="bi bi-mortarboard me-1"></i>
              {recurso.nivel}
            </small>
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => onSelectResource(recurso)}
            >
              Ver detalles
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResourceCard;