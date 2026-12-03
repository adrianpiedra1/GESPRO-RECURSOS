import { useState } from "react";
import recursosIniciales from "./data/recursosIniciales.json";
import Navbar from "./components/Navbar";
import ResourceGrid from "./components/ResourceGrid";

function App() {
  const [recursos] = useState(recursosIniciales);

  const handleOpenUpload = () => {
    alert("Próximo paso: Formulario para cargar un nuevo recurso.");
  };

  const handleSelectResource = (recurso) => {
    alert(`Seleccionaste: ${recurso.titulo}`);
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navbar onOpenUpload={handleOpenUpload} />

      <main className="container py-4 flex-grow-1">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="h3 fw-bold text-dark mb-1">Catálogo de Recursos Educativos</h1>
            <p className="text-muted mb-0">
              Materiales digitales desarrollados para el apoyo pedagógico - GESPRO
            </p>
          </div>
          <span className="badge bg-primary fs-6">
            {recursos.length} recursos
          </span>
        </div>

        <ResourceGrid
          recursos={recursos}
          onSelectResource={handleSelectResource}
        />
      </main>
    </div>
  );
}

export default App;