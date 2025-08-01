const Monitorizados = () => {

    return (
        <div className="row">
            <div className="col-md-12">
                <div className="card border-primary">
                    <div className="card-header bg-primary text-white">
                        <h4>Servidores Monitorizados</h4>
                    </div>
                    <div className="card-body">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>IP</th>
                                    <th>Puerto</th>
                                    <th>Estado</th>
                                    <th>Tiempo Respuesta</th>
                                    <th>Última Verificación</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody id="servers-list">
                                <tr>
                                    <td>Servidor Web</td>
                                    <td>192.168.1.100</td>
                                    <td>80</td>
                                    <td><span className="badge bg-success">Activo</span></td>
                                    <td>132ms</td>
                                    <td>Hace 3 min</td>
                                    <td><button className="btn btn-sm btn-danger">Eliminar</button></td>
                                </tr>
                                <tr>
                                    <td>Base de Datos</td>
                                    <td>192.168.1.101</td>
                                    <td>3306</td>
                                    <td><span className="badge bg-danger">Caído</span></td>
                                    <td>-</td>
                                    <td>Hace 2 min</td>
                                    <td><button className="btn btn-sm btn-danger">Eliminar</button></td>
                                </tr>
                                <tr>
                                    <td>API REST</td>
                                    <td>192.168.1.102</td>
                                    <td>8080</td>
                                    <td><span className="badge bg-success">Activo</span></td>
                                    <td>245ms</td>
                                    <td>Hace 1 min</td>
                                    <td><button className="btn btn-sm btn-danger">Eliminar</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );

};

export default Monitorizados;