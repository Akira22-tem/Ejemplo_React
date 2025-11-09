import { useState } from 'react';
import { ProductList } from './pages/ProductList';
import { RegisterForm } from './pages/RegisterForm';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState<'products' | 'register'>(
    'products'
  );

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <h2 className="nav-title">🎯 Componentes Reutilizables</h2>
          <div className="nav-links">
            <button
              className={`nav-link ${
                currentPage === 'products' ? 'active' : ''
              }`}
              onClick={() => setCurrentPage('products')}
            >
              🛍️ Productos
            </button>
            <button
              className={`nav-link ${
                currentPage === 'register' ? 'active' : ''
              }`}
              onClick={() => setCurrentPage('register')}
            >
              📝 Registro
            </button>
          </div>
        </div>
      </nav>

      <main className="main-content">
        {currentPage === 'products' ? <ProductList /> : <RegisterForm />}
      </main>

      <footer className="footer">
        <p>✨ Demostración de Componentes Reutilizables - React + TypeScript</p>
        <p style={{ fontSize: '14px', color: '#a0aec0' }}>
          Modularidad • Independencia • Reemplazabilidad
        </p>
      </footer>
    </div>
  );
}

export default App;
