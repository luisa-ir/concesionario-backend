
import { useEffect, useState } from 'react';
import api from '../services/api';

function Consultas() {
    const [clientes, setClientes] = useState([]);
    const [coches, setCoches] = useState([]);
    const [cocheSeleccionado, setCocheSeleccionado] = useState('');
    const [historial, setHistorial] = useState([]);
    const [tipoConsulta, setTipoConsulta] = useState('clientes');
    const [error, setError] = useState('');

    const cargarDatos = async () => {
        try {
            const respuestaClientes = await api.get('/clientes');
            const respuestaCoches = await api.get('/coches');

            setClientes(respuestaClientes.data);
            setCoches(respuestaCoches.data);
            setError('');
        } catch (err) {
            setError('No fue posible cargar la información.');
            console.error(err);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const consultarHistorial = async (id) => {
        setCocheSeleccionado(id);
        setHistorial([]);
        setError('');

        if (!id) return;

        try {
            const respuesta = await api.get(`/coches/${id}/revisiones`);
            setHistorial(respuesta.data);
        } catch (err) {
            setError('No fue posible consultar el historial.');
            console.error(err);
        }
    };

    return (
        <div>
            <h2>Consultas del concesionario</h2>

            <label>Selecciona una consulta:</label>

            <select
                value={tipoConsulta}
                onChange={(e) => setTipoConsulta(e.target.value)}
            >
                <option value="clientes">Clientes y sus coches</option>
                <option value="coches">Coches y propietarios</option>
                <option value="historial">Historial de revisiones</option>
            </select>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {tipoConsulta === 'clientes' && (
                <div>
                    <h3>Clientes y sus coches</h3>

                    {clientes.map((cliente) => (
                        <div key={cliente.id}>
                            <h4>Cliente: {cliente.cedula}</h4>
                            <p>Dirección: {cliente.direccion}</p>
                            <p>Teléfono: {cliente.telefono}</p>

                            <ul>
                                {(cliente.coches || []).map((coche) => (
                                    <li key={coche.id}>
                                        {coche.marca} {coche.modelo}
                                    </li>
                                ))}
                            </ul>
                            <hr />
                        </div>
                    ))}
                </div>
            )}

            {tipoConsulta === 'coches' && (
                <div>
                    <h3>Coches y propietarios</h3>

                    <table border="1" cellPadding="10">
                        <thead>
                            <tr>
                                <th>Fotografía</th>
                                <th>Marca</th>
                                <th>Modelo</th>
                                <th>Color</th>
                                <th>Precio</th>
                                <th>Propietario</th>
                            </tr>
                        </thead>

                        <tbody>
                            {coches.map((coche) => (
                                <tr key={coche.id}>
                                    <td>
                                        {coche.foto && (
                                            <img
                                                src={coche.foto}
                                                alt={coche.modelo}
                                                width="90"
                                            />
                                        )}
                                    </td>
                                    <td>{coche.marca}</td>
                                    <td>{coche.modelo}</td>
                                    <td>{coche.color}</td>
                                    <td>{coche.precio}</td>
                                    <td>
                                        {coche.cliente?.cedula || 'Sin propietario'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {tipoConsulta === 'historial' && (
                <div>
                    <h3>Historial de revisiones</h3>

                    <label>Selecciona un coche:</label>

                    <select
                        value={cocheSeleccionado}
                        onChange={(e) => consultarHistorial(e.target.value)}
                    >
                        <option value="">Selecciona un coche</option>

                        {coches.map((coche) => (
                            <option key={coche.id} value={coche.id}>
                                {coche.marca} {coche.modelo}
                            </option>
                        ))}
                    </select>

                    {historial.length > 0 && (
                        <table border="1" cellPadding="10">
                            <thead>
                                <tr>
                                    <th>Código</th>
                                    <th>Aceite</th>
                                    <th>Filtro</th>
                                    <th>Frenos</th>
                                </tr>
                            </thead>

                            <tbody>
                                {historial.map((revision) => (
                                    <tr key={revision.id}>
                                        <td>{revision.codigo}</td>
                                        <td>{revision.aceite ? 'Sí' : 'No'}</td>
                                        <td>{revision.filtro ? 'Sí' : 'No'}</td>
                                        <td>{revision.frenos ? 'Sí' : 'No'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}

                    {cocheSeleccionado && historial.length === 0 && (
                        <p>Este coche no tiene revisiones registradas.</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default Consultas;
