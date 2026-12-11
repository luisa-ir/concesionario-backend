
import { useEffect, useState } from 'react';
import api from '../services/api';

function Clientes() {
    const [clientes, setClientes] = useState([]);
    const [cedula, setCedula] = useState('');
    const [direccion, setDireccion] = useState('');
    const [telefono, setTelefono] = useState('');
    const [editando, setEditando] = useState(null);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    // Consultar clientes
    const cargarClientes = async () => {
        try {
            const respuesta = await api.get('/clientes');
            setClientes(respuesta.data);
            setError('');
        } catch (err) {
            setError('No se pudieron cargar los clientes.');
            console.error(err);
        }
    };

    useEffect(() => {
        cargarClientes();
    }, []);

    // Limpiar formulario
    const limpiarFormulario = () => {
        setCedula('');
        setDireccion('');
        setTelefono('');
        setEditando(null);
    };

    // Registrar o actualizar cliente
    const guardarCliente = async (e) => {
        e.preventDefault();
        setMensaje('');
        setError('');

        const datos = {
            cedula,
            direccion,
            telefono
        };

        try {
            if (editando) {
                await api.put(`/clientes/${editando}`, datos);
                setMensaje('Cliente actualizado correctamente.');
            } else {
                await api.post('/clientes', datos);
                setMensaje('Cliente registrado correctamente.');
            }

            limpiarFormulario();
            cargarClientes();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'No se pudo guardar el cliente.'
            );
            console.error(err);
        }
    };

    // Preparar edición
    const editarCliente = (cliente) => {
        setCedula(cliente.cedula);
        setDireccion(cliente.direccion);
        setTelefono(cliente.telefono);
        setEditando(cliente.id);
        setMensaje('');
        setError('');
    };

    // Eliminar cliente
    const eliminarCliente = async (id) => {
        const confirmar = window.confirm(
            '¿Estás seguro de eliminar este cliente?'
        );

        if (!confirmar) return;

        try {
            await api.delete(`/clientes/${id}`);
            setMensaje('Cliente eliminado correctamente.');
            cargarClientes();
        } catch (err) {
            setError('No se pudo eliminar el cliente.');
            console.error(err);
        }
    };

    return (
        <div>
            <h2>Gestión de clientes</h2>

            <h3>{editando ? 'Editar cliente' : 'Registrar cliente'}</h3>

            <form onSubmit={guardarCliente}>
                <div>
                    <label>Cédula:</label>
                    <input
                        type="text"
                        value={cedula}
                        onChange={(e) => setCedula(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Dirección:</label>
                    <input
                        type="text"
                        value={direccion}
                        onChange={(e) => setDireccion(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Teléfono:</label>
                    <input
                        type="text"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">
                    {editando ? 'Actualizar cliente' : 'Registrar cliente'}
                </button>

                {editando && (
                    <button type="button" onClick={limpiarFormulario}>
                        Cancelar
                    </button>
                )}
            </form>

            {mensaje && <p>{mensaje}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <hr />

            <h3>Lista de clientes</h3>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Cédula</th>
                        <th>Dirección</th>
                        <th>Teléfono</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {clientes.map((cliente) => (
                        <tr key={cliente.id}>
                            <td>{cliente.id}</td>
                            <td>{cliente.cedula}</td>
                            <td>{cliente.direccion}</td>
                            <td>{cliente.telefono}</td>
                            <td>
                                <button
                                    onClick={() => editarCliente(cliente)}
                                >
                                    Editar
                                </button>

                                <button
                                    onClick={() => eliminarCliente(cliente.id)}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}

                    {clientes.length === 0 && (
                        <tr>
                            <td colSpan="5">No hay clientes registrados.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Clientes;
