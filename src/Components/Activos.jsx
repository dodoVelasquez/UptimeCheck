const Activos = () => {
    return (
        <>
            <div className="row mb-4">
                <div className="col-md-12">
                    <div className="card border-primary">
                        <div className="card-header bg-primary text-white">
                            <h4>Panel de Control</h4>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-3">
                                    <div className="card text-white bg-success mb-3">
                                        <div className="card-header">Servidores Activos</div>
                                        <div className="card-body">
                                            <h5 className="card-title">5/6</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-white bg-danger mb-3">
                                        <div className="card-header">Servidores Caídos</div>
                                        <div className="card-body">
                                            <h5 className="card-title">1/6</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-white bg-info mb-3">
                                        <div className="card-header">Tiempo Respuesta</div>
                                        <div className="card-body">
                                            <h5 className="card-title">245ms</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card text-white bg-warning mb-3">
                                        <div className="card-header">Alertas</div>
                                        <div className="card-body">
                                            <h5 className="card-title">2</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
};

export default Activos;