
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

import Clientes from './pages/Clientes';
import Coches from './pages/Coches';
import Revisiones from './pages/Revisiones';
import Consultas from './components/Consultas';

import './App.css';

function Inicio() {
    return (
        <section className="pagina-inicio">
            <h2>Bienvenido al Concesionario</h2>
            <p>Administra tus clientes, vehículos y revisiones desde un solo lugar.</p>

            <div className="tarjetas-inicio">
                <div className="tarjeta-inicio">
                    <h3>Clientes</h3>
                    <p>Gestiona la información de tus clientes.</p>
                </div>

                <div className="tarjeta-inicio">
                    <h3>Coches</h3>
                    <p>Administra los vehículos registrados.</p>
                </div>

                <div className="tarjeta-inicio">
                    <h3>Revisiones</h3>
                    <p>Controla el mantenimiento de los coches.</p>
                </div>

                <div className="tarjeta-inicio">
                    <h3>Consultas</h3>
                    <p>Consulta la información del concesionario.</p>
                </div>
            </div>
        </section>
    );
}

function App() {
    return (
        <BrowserRouter>
            <div className="aplicacion">

                <aside className="menu-lateral">
                    <div className="marca">
                        <h1>CONCESIONARIO</h1>
                        <span>Panel administrativo</span>
                    </div>

                    <nav className="navegacion">
                        <p className="titulo-menu">MENÚ PRINCIPAL</p>

                        <NavLink to="/" end>Inicio</NavLink>
                        <NavLink to="/clientes">Clientes</NavLink>
                        <NavLink to="/coches">Coches</NavLink>
                        <NavLink to="/revisiones">Revisiones</NavLink>
                        <NavLink to="/consultas">Consultas</NavLink>
                    </nav>

                    <div className="pie-menu">
                        Sistema de gestión
                    </div>
                </aside>

                <main className="contenido-principal">
                    <header className="encabezado">
                        <h2>Panel de administración</h2>
                        <span>Gestión de concesionario</span>
                    </header>

                    <div className="contenido-pagina">
                        <Routes>
                            <Route path="/" element={<Inicio />} />
                            <Route path="/clientes" element={<Clientes />} />
                            <Route path="/coches" element={<Coches />} />
                            <Route path="/revisiones" element={<Revisiones />} />
                            <Route path="/consultas" element={<Consultas />} />
                        </Routes>
                    </div>
                </main>

            </div>
        </BrowserRouter>
    );
}

export default App;
