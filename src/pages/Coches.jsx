
import { useEffect, useState } from 'react';
import api from '../services/api';

function Coches() {
    const [coches, setCoches] = useState([]);
    const [clientes, setClientes] = useState([]);

    const [marca, setMarca] = useState('');
    const [modelo, setModelo] = useState('');
    const [color, setColor] = useState('');
    const [precio, setPrecio] = useState('');
    const [clienteId, setClienteId] = useState('');
    const [foto, setFoto] = useState(null);

    const [editando, setEditando] = useState(null);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    const cargarDatos = async () => {
        try {
            const respuestaCoches = await api.get('/coches');
            const respuestaClientes = await api.get('/clientes');

            setCoches(respuestaCoches.data);
            setClientes(respuestaClientes.data);
            setError('');
        } catch (err) {
            setError('No se pudieron cargar los datos.');
            console.error(err);
        }
    };

    useEffect(() => {
        cargarDatos();
    }, []);

    const limpiarFormulario = () => {
        setMarca('');
        setModelo('');
        setColor('');
        setPrecio('');
        setClienteId('');
        setFoto(null);
        setEditando(null);

        const formulario = document.getElementById('formulario-coche');

        if (formulario) {
            formulario.reset();
        }
    };

    const guardarCoche = async (e) => {
        e.preventDefault();

        setMensaje('');
        setError('');

        const datos = new FormData();

        datos.append('marca', marca);
        datos.append('modelo', modelo);
        datos.append('color', color);
        datos.append('precio', precio);
        datos.append('cliente_id', clienteId);

        if (foto) {
            datos.append('foto', foto);
        }

        try {
            if (editando) {
                datos.append('_method', 'PUT');

                await api.post(`/coches/${editando}`, datos);

                setMensaje('Coche actualizado correctamente.');
            } else {
                if (!foto) {
                    setError('Debes seleccionar una fotografía.');
                    return;
                }

                await api.post('/coches', datos);

                setMensaje('Coche registrado correctamente.');
            }

            limpiarFormulario();
            await cargarDatos();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'No se pudo guardar el coche.'
            );

            console.error(err.response?.data || err);
        }
    };

    const editarCoche = (coche) => {
        setEditando(coche.id);
        setMarca(coche.marca);
        setModelo(coche.modelo);
        setColor(coche.color);
        setPrecio(coche.precio);
        setClienteId(String(coche.cliente_id));
        setFoto(null);

        setMensaje('');
        setError('');

        window.scrollTo(0, 0);
    };

    const eliminarCoche = async (id) => {
        const confirmar = window.confirm(
            '¿Estás seguro de eliminar este coche y su fotografía?'
        );

        if (!confirmar) return;

        try {
            await api.delete(`/coches/${id}`);

            setMensaje('Coche eliminado correctamente.');

            if (editando === id) {
                limpiarFormulario();
            }

            await cargarDatos();

        } catch (err) {
            setError('No se pudo eliminar el coche.');
            console.error(err);
        }
    };

    return (
        <div>
            <h2>Gestión de coches</h2>

            <h3>{editando ? 'Editar coche' : 'Registrar coche'}</h3>

            <form id="formulario-coche" onSubmit={guardarCoche}>
                <div>
                    <label>Marca:</label>
                    <input
                        type="text"
                        value={marca}
                        onChange={(e) => setMarca(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Modelo:</label>
                    <input
                        type="text"
                        value={modelo}
                        onChange={(e) => setModelo(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Color:</label>
                    <input
                        type="text"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Precio:</label>
                    <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={precio}
                        onChange={(e) => setPrecio(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Cliente propietario:</label>
                    <select
                        value={clienteId}
                        onChange={(e) => setClienteId(e.target.value)}
                        required
                    >
                        <option value="">Selecciona un cliente</option>

                        {clientes.map((cliente) => (
                            <option key={cliente.id} value={cliente.id}>
                                {cliente.cedula}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label>
                        {editando
                            ? 'Nueva fotografía (opcional):'
                            : 'Fotografía:'}
                    </label>

                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => setFoto(e.target.files[0] || null)}
                        required={!editando}
                    />
                </div>

                <button type="submit">
                    {editando ? 'Actualizar coche' : 'Registrar coche'}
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

            <h3>Lista de coches</h3>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Fotografía</th>
                        <th>Marca</th>
                        <th>Modelo</th>
                        <th>Color</th>
                        <th>Precio</th>
                        <th>Cliente</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {coches.map((coche) => (
                        <tr key={coche.id}>
                            <td>{coche.id}</td>

                            <td>
                                {coche.foto && (
                                    <img
                                        src={coche.foto}
                                        alt={coche.modelo}
                                        width="100"
                                    />
                                )}
                            </td>

                            <td>{coche.marca}</td>
                            <td>{coche.modelo}</td>
                            <td>{coche.color}</td>
                            <td>{coche.precio}</td>
                            <td>{coche.cliente?.cedula || 'Sin cliente'}</td>

                            <td>
                                <button
                                    type="button"
                                    onClick={() => editarCoche(coche)}
                                >
                                    Editar
                                </button>

                                <button
                                    type="button"
                                    onClick={() => eliminarCoche(coche.id)}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}

                    {coches.length === 0 && (
                        <tr>
                            <td colSpan="8">
                                No hay coches registrados.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Coches;
