import React from 'react'

export const Content = () => {
    return (
        <div className="container my-4">
            <div className="row">

                {/* productos */}
                <div className="col-md-8">
                    <h4 className="mb-3">Productos</h4>

                    <div className="row">

                        <div className="col-md-4 mb-3">
                            <div className="card shadow-sm">
                                <img
                                    src="https://exitocol.vtexassets.com/arquivos/ids/4766464/audifono-diadema-gamer-microfono-luz-led-videojuego-g9000-azul.jpg?v=637394311327270000"
                                    className="card-img-top"
                                    alt="Audífonos"
                                    style={{ height: "180px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h6>Audífonos Gamer</h6>
                                    <p className="text-success fw-bold">$120.000</p>

                                    <div>
                                        <button className="btn btn-sm btn-outline-primary me-2">
                                            Editar
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger">
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 mb-3">
                            <div className="card shadow-sm">
                                <img
                                    src="https://m.media-amazon.com/images/I/71kr3WAj1FL._AC_SL1500_.jpg"
                                    className="card-img-top"
                                    alt="Teclado"
                                    style={{ height: "180px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h6>Teclado Mecánico</h6>
                                    <p className="text-warning fw-bold">$250.000</p>

                                    <div>
                                        <button className="btn btn-sm btn-outline-primary me-2">
                                            Editar
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger">
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 mb-3">
                            <div className="card shadow-sm">
                                <img
                                    src="https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_SL1500_.jpg"
                                    className="card-img-top"
                                    alt="Mouse"
                                    style={{ height: "180px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h6>Mouse Inalámbrico</h6>
                                    <p className="text-primary fw-bold">$80.000</p>

                                    <div>
                                        <button className="btn btn-sm btn-outline-primary me-2">
                                            Editar
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger">
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="row">

                        <div className="col-md-4 mb-3">
                            <div className="card shadow-sm">
                                <img
                                    src="https://m.media-amazon.com/images/I/81QpkIctqPL._AC_SL1500_.jpg"
                                    className="card-img-top"
                                    alt="Monitor"
                                    style={{ height: "180px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h6>Monitor 24"</h6>
                                    <p className="text-success fw-bold">$900.000</p>

                                    <div>
                                        <button className="btn btn-sm btn-outline-primary me-2">
                                            Editar
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger">
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 mb-3">
                            <div className="card shadow-sm">
                                <img
                                    src="https://hiraoka.com.pe/media/mageplaza/blog/post/t/i/tipos_de_c_mara_web_y_cu_l_elegir.jpg"
                                    className="card-img-top"
                                    alt="Cámara"
                                    style={{ height: "180px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h6>Cámara Web</h6>
                                    <p className="text-danger fw-bold">$150.000</p>

                                    <div>
                                        <button className="btn btn-sm btn-outline-primary me-2">
                                            Editar
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger">
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 mb-3">
                            <div className="card shadow-sm">
                                <img
                                    src="https://mx-media.hptiendaenlinea.com/magefan_blog/Qu_es_una_unidad_de_estado_s_lido_SSD_.png"
                                    className="card-img-top"
                                    alt="SSD"
                                    style={{ height: "180px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h6>SSD 1TB</h6>
                                    <p className="text-dark fw-bold">$400.000</p>

                                    <div>
                                        <button className="btn btn-sm btn-outline-primary me-2">
                                            Editar
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger">
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>

                {/* formulario */}
                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            Agregar Producto
                        </div>
                        <div className="card-body">

                            <div className="mb-3">
                                <label className="form-label">Nombre</label>
                                <input type="text" className="form-control" />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Precio</label>
                                <input type="number" className="form-control" />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Stock</label>
                                <input type="number" className="form-control" />
                            </div>

                            <button className="btn btn-success w-100">
                                Agregar
                            </button>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}