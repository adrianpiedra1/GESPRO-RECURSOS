import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
    <div className="container py-5">
      <div className="alert alert-primary d-flex align-items-center shadow-sm" role="alert">
        <i className="bi bi-check-circle-fill fs-4 me-3"></i>
        <div>
          <strong>Repositorio GESPRO configurado:</strong> Bootstrap 5.3 y Bootstrap Icons listos para desarrollar.
        </div>
      </div>
    </div>
  );
}

export default App;