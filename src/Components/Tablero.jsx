import { useState, useEffect } from "react"
import monitores from "../assets/monitores.json"

// Estados 
// 🟢 Success: Activo (API responde correctamente)
// 🔴 Danger: Caído (API no responde o error de red)
// 🟡 Warning: Error (API responde pero con error HTTP)
// ⚫ Secondary: Pendiente (aún no verificado)

const Tablero = () => {
    // Estado para almacenar el estado actual de los monitores
    const [estadoMonitores, setEstadoMonitores] = useState({});
    const [tiempoRespuesta, setTiempoRespuesta] = useState({});
    const [ultimaVerificacion, setUltimaVerificacion] = useState({});

    //verificar el estado API
    const verificarAPI = async (monitor) => {
        
        const inicio = Date.now();

        try {
            const response = await fetch(monitor.direccion, {
                // Timeout de 10 segundos
                signal: AbortSignal.timeout(10000)
            });

            const tiempo = Date.now() - inicio;
            const estado = response.ok ? 'Activo' : 'Error';
            
            return {
                id: monitor.id,
                estado,
                tiempoRespuesta: tiempo,
                ultimaVerificacion: new Date().toLocaleTimeString('es-ES'),
                error: null
            };
        } catch (error) {
            const tiempo = Date.now() - inicio;
            return {
                id: monitor.id,
                estado: 'Caído',
                tiempoRespuesta: null,
                ultimaVerificacion: new Date().toLocaleTimeString('es-ES'),
                error: error.message
            };
        }
    };

    //Verificar todos los monitores
    const verificarMonitores = async () => {
        const resultados = await Promise.allSettled(
            monitores.map(monitor => verificarAPI(monitor))
        );

        const nuevosEstados = {};
        const nuevosTiempos = {};
        const nuevasVerificaciones = {};

        resultados.forEach((resultado, index) => {
            if (resultado.status === 'fulfilled') {
                const monitor = resultado.value;
                nuevosEstados[monitor.id] = monitor.estado;
                nuevosTiempos[monitor.id] = monitor.tiempoRespuesta;
                nuevasVerificaciones[monitor.id] = monitor.ultimaVerificacion;
            } else {
                // Si falla la verificación, marcar como caído
                const monitor = monitores[index];
                nuevosEstados[monitor.id] = 'Caído';
                nuevosTiempos[monitor.id] = null;
                nuevasVerificaciones[monitor.id] = new Date().toLocaleTimeString('es-ES');
            }
        });

        setEstadoMonitores(nuevosEstados);
        setTiempoRespuesta(nuevosTiempos);
        setUltimaVerificacion(nuevasVerificaciones);
    };

    // Configurar los intervalos de monitoreo
    useEffect(() => {

        verificarMonitores();

        // Intervalos para cada monitor segun latido
        const intervalos = monitores.map(monitor => {
            const segundos = parseInt(monitor.latido) * 1000; // Convertir a milisegundos
            return setInterval(() => {
                verificarAPI(monitor).then(resultado => {
                    setEstadoMonitores(prev => ({
                        ...prev,
                        [resultado.id]: resultado.estado
                    }));
                    setTiempoRespuesta(prev => ({
                        ...prev,
                        [resultado.id]: resultado.tiempoRespuesta
                    }));
                    setUltimaVerificacion(prev => ({
                        ...prev,
                        [resultado.id]: resultado.ultimaVerificacion
                    }));
                });
            }, segundos);
        });

        // Cleanup: limpiar todos los intervalos al desmontar el componente
        return () => {
            intervalos.forEach(intervalo => clearInterval(intervalo));
        };
    }, []); // Solo se ejecuta una vez al montar el componente

    // Obtener estado actual del monitor
    const obtenerEstadoMonitor = (id) => {
        return estadoMonitores[id] || 'Pendiente';
    };

    // Tempo de respuesta del monitor
    const obtenerTiempoRespuesta = (id) => {
        const tiempo = tiempoRespuesta[id];
        return tiempo ? `${tiempo}ms` : '-';
    };

    // Utima verificación del monitor
    const obtenerUltimaVerificacion = (id) => {
        return ultimaVerificacion[id] || 'Nunca';
    };

    // Badge por estado
    const obtenerClaseBadge = (estado) => {
        switch (estado) {
            case 'Activo':
                return 'bg-success';
            case 'Caido':
                return 'bg-danger';
            case 'Error':
                return 'bg-warning';
            case 'Pendiente':
                return 'bg-secondary';
            default:
                return 'bg-secondary';
        }
    };

    return (
        <div className="row my-2">
            <div className="col-md-12">
                <div className="card border-primary">
                    <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                        <h4>Servidores Monitorizados</h4>
                        <button className="btn btn-light btn-sm" onClick={verificarMonitores}> 🔄 Verificar Ahora </button>
                    </div>
                    <div className="card-body">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Dirección</th>
                                    <th>Tiempo Respuesta</th>
                                    <th>Última Verificación</th>
                                    <th>Estado</th>
                                    <th>Latido</th>
                                </tr>
                            </thead>
                            <tbody>
                                {monitores.map(item => (
                                    <tr key={item.id}>
                                        <td className="fw-bold">{item.nombre}</td>
                                        <td className="text-muted"><small>{item.direccion}</small></td>
                                        <td className="text-center">{obtenerTiempoRespuesta(item.id)}</td>
                                        <td className="text-center"><small>{obtenerUltimaVerificacion(item.id)}</small></td>
                                        <td className="text-center">
                                            <span className={`badge ${obtenerClaseBadge(obtenerEstadoMonitor(item.id))}`}>
                                                {obtenerEstadoMonitor(item.id)}
                                            </span>
                                        </td>
                                        <td className="text-center">
                                            <span className="badge bg-info">
                                                {item.latido}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tablero;