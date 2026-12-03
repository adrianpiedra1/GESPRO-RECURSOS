import ResourceCard from "./ResourceCard";

function ResourceGrid({ recursos, onSelectResource }) {
  if (recursos.length === 0) {
    return (
      <div className="alert alert-warning text-center my-4" role="alert">
        <i className="bi bi-search me-2"></i>
        No se encontraron recursos que coincidan con tu búsqueda.
      </div>
    );
  }

  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      {recursos.map((recurso) => (
        <ResourceCard
          key={recurso.id}
          recurso={recurso}
          onSelectResource={onSelectResource}
        />
      ))}
    </div>
  );
}

export default ResourceGrid;