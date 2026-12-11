
import { useEffect, useState } from 'react';
import api from '../services/api';

function Revisiones() {
    const [revisiones, setRevisiones] = useState([]);
    const [coches, setCoches] = useState([]);

    const [codigo, setCodigo] = useState('');
    const [aceite, setAceite] = useState(false);
    const [filtro, setFiltro] = useState(false);
    const [frenos, setFrenos] = useState(false);
    const [cocheId, setCocheId] = useState('');

    const [editando, setEditando] = useState(null);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');

    const cargarDatos = async () => {
        try {
            const respuestaRevisiones = await api.get('/revisiones');
            const respuestaCoches = await api.get('/coches');

            setRevisiones(respuestaRevisiones.data);
            setCoches(respuestaCoches.data);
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
        setCodigo('');
        setAceite(false);
        setFiltro(false);
        setFrenos(false);
        setCocheId('');
        setEditando(null);
    };

    const guardarRevision = async (e) => {
        e.preventDefault();

        setMensaje('');
        setError('');

        const datos = {
            codigo,
            aceite,
            filtro,
            frenos,
            coche_id: cocheId
        };

        try {
            if (editando) {
                await api.put(`/revisiones/${editando}`, datos);
                setMensaje('Revisión actualizada correctamente.');
            } else {
                await api.post('/revisiones', datos);
                setMensaje('Revisión registrada correctamente.');
            }

            limpiarFormulario();
            await cargarDatos();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'No se pudo guardar la revisión.'
            );
            console.error(err.response?.data || err);
        }
    };

    const editarRevision = (revision) => {
        setCodigo(revision.codigo);
        setAceite(Boolean(revision.aceite));
        setFiltro(Boolean(revision.filtro));
        setFrenos(Boolean(revision.frenos));
        setCocheId(String(revision.coche_id));
        setEditando(revision.id);

        setMensaje('');
        setError('');
    };

    const eliminarRevision = async (id) => {
        const confirmar = window.confirm(
            '¿Estás seguro de eliminar esta revisión?'
        );

        if (!confirmar) return;

        try {
            await api.delete(`/revisiones/${id}`);

            setMensaje('Revisión eliminada correctamente.');

            if (editando === id) {
                limpiarFormulario();
            }

            await cargarDatos();

        } catch (err) {
            setError('No se pudo eliminar la revisión.');
            console.error(err);
        }
    };

    return (
        <div>
            <h2>Gestión de revisiones</h2>

            <h3>{editando ? 'Editar revisión' : 'Registrar revisión'}</h3>

            <form onSubmit={guardarRevision}>
                <div>
                    <label>Código de revisión:</label>
                    <input
                        type="text"
                        value={codigo}
                        onChange={(e) => setCodigo(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={aceite}
                            onChange={(e) => setAceite(e.target.checked)}
                        />
                        Aceite revisado
                    </label>
                </div>

                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={filtro}
                            onChange={(e) => setFiltro(e.target.checked)}
                        />
                        Filtro revisado
                    </label>
                </div>

                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={frenos}
                            onChange={(e) => setFrenos(e.target.checked)}
                        />
                        Frenos revisados
                    </label>
                </div>

                <div>
                    <label>Coche:</label>
                    <select
                        value={cocheId}
                        onChange={(e) => setCocheId(e.target.value)}
                        required
                    >
                        <option value="">Selecciona un coche</option>

                        {coches.map((coche) => (
                            <option key={coche.id} value={coche.id}>
                                {coche.marca} {coche.modelo}
                            </option>
                        ))}
                    </select>
                </div>

                <button type="submit">
                    {editando ? 'Actualizar revisión' : 'Registrar revisión'}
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

            <h3>Lista de revisiones</h3>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Código</th>
                        <th>Aceite</th>
                        <th>Filtro</th>
                        <th>Frenos</th>
                        <th>Coche</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {revisiones.map((revision) => (
                        <tr key={revision.id}>
                            <td>{revision.id}</td>
                            <td>{revision.codigo}</td>
                            <td>{revision.aceite ? 'Sí' : 'No'}</td>
                            <td>{revision.filtro ? 'Sí' : 'No'}</td>
                            <td>{revision.frenos ? 'Sí' : 'No'}</td>
                            <td>
                                {revision.coche
                                    ? `${revision.coche.marca} ${revision.coche.modelo}`
                                    : 'Sin coche'}
                            </td>
                            <td>
                                <button
                                    type="button"
                                    onClick={() => editarRevision(revision)}
                                >
                                    Editar
                                </button>

                                <button
                                    type="button"
                                    onClick={() => eliminarRevision(revision.id)}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}

                    {revisiones.length === 0 && (
                        <tr>
                            <td colSpan="7">
                                No hay revisiones registradas.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Revisiones;
