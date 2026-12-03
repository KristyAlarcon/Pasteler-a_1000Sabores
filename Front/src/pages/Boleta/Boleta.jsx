import { Link, useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
// Se reutilizan los estilos de la boleta que ya existían en el carrito
import styles from "../Carrito/carrito.module.css";

function formatearPrecio(numero){
    return numero.toLocaleString("es-CL");
}

function formatearFecha(texto){
    // "2026-12-05" -> 05-12-2026 (sin pasar por Date para evitar el desfase de zona horaria)
    const [anio, mes, dia] = texto.slice(0, 10).split("-");
    return `${dia}-${mes}-${anio}`;
}

// La boleta llega desde el Carrito (navigate con state). Si se recarga la página se recupera de sessionStorage.
function obtenerBoleta(ubicacion){
    if (ubicacion.state && ubicacion.state.boleta) {
        return ubicacion.state.boleta;
    }
    try {
        return JSON.parse(sessionStorage.getItem("ultimaBoleta"));
    } catch {
        return null;
    }
}

// Vista protegida: comprobante de la compra que devolvió POST /web/boletas
function Boleta(){
    const ubicacion = useLocation();
    const boleta = obtenerBoleta(ubicacion);

    return(
        <>
            <Navbar/>

            <section id="vista-confirmacion">
                <div className="container">
                    {!boleta && (
                        <div className="empty-state text-center">
                            <i className="material-icons">receipt_long</i>
                            <p>No hay una boleta reciente para mostrar.</p>
                            <Link to="/Catalogo" className="btn btn-primary">Ir al catálogo</Link>
                        </div>
                    )}

                    {boleta && (
                        <>
                            <div className={"text-center " + styles.encabezadoConfirmacion}>
                                <i className={"material-icons " + styles.iconoConfirmado}>check_circle</i>
                                <h1 className={styles.tituloConfirmacion}>¡Pedido confirmado!</h1>
                                <p className="texto-secundario">Guarda tu número de boleta para hacer seguimiento.</p>
                            </div>

                            <div className="row">
                                <div className="col-12 col-md-7">
                                    <div className="card card-body">
                                        <h5 className={styles.sinMargenArriba}>Boleta #<span id="boleta-id">{boleta.id}</span></h5>
                                        <p className="texto-secundario" id="boleta-fecha">
                                            Emitida el {new Date(boleta.fecha).toLocaleDateString("es-CL")} · {boleta.correoCliente}
                                        </p>
                                        <div id="boleta-items">
                                            {boleta.detalles.map((detalle) => (
                                                <div className={styles.resumenLinea} key={detalle.id}>
                                                    <span>
                                                        {detalle.cantidad}x {detalle.nombreProducto}
                                                        {detalle.tamano && <small className="texto-secundario"> ({detalle.tamano})</small>}
                                                    </span>
                                                    <span>${formatearPrecio(detalle.subtotal)}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className={styles.dividerSuave}></div>
                                        <div className={styles.resumenLinea}><span>Subtotal</span><span id="boleta-subtotal">${formatearPrecio(boleta.subtotal)}</span></div>
                                        {boleta.porcentajeDescuento > 0 && (
                                            <div className={styles.resumenLinea + " " + styles.descuento} id="boleta-fila-descuento">
                                                <span>Descuento ({boleta.porcentajeDescuento}%)</span><span id="boleta-descuento">-${formatearPrecio(boleta.montoDescuento)}</span>
                                            </div>
                                        )}
                                        <div className={styles.resumenLinea}><span>Envío</span><span id="boleta-envio">${formatearPrecio(boleta.costoEnvio)}</span></div>
                                        <div className={styles.resumenLinea + " " + styles.total}><span>Total pagado</span><span id="boleta-total">${formatearPrecio(boleta.total)}</span></div>
                                    </div>
                                </div>

                                <div className="col-12 col-md-5">
                                    <div className="card card-body suave">
                                        <h6 className={styles.subtitulo}>Seguimiento del pedido</h6>
                                        <div className={styles.pasosSeguimiento}>
                                            <div className={styles.pasoSeguimiento + " " + styles.completo}><div className={styles.punto}><i className="material-icons tiny">check</i></div><span>Confirmado</span></div>
                                            <div className={styles.pasoSeguimiento + " " + styles.completo}><div className={styles.punto}><i className="material-icons tiny">check</i></div><span>Preparación</span></div>
                                            <div className={styles.pasoSeguimiento}><div className={styles.punto}>3</div><span>En camino</span></div>
                                            <div className={styles.pasoSeguimiento}><div className={styles.punto}>4</div><span>Entregado</span></div>
                                        </div>
                                        <p className={"texto-secundario " + styles.margenArriba}>
                                            Entrega estimada: <strong id="boleta-fecha-entrega">{formatearFecha(boleta.fechaEntrega)}</strong><br/>
                                            Dirección: <span id="boleta-direccion">{boleta.direccion}</span><br/>
                                            Pago: <span id="boleta-pago">{boleta.metodoPago}</span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className={"text-center " + styles.margenArriba}>
                                <Link to="/MisCompras" className="btn btn-lg btn-outline-primary me-2">Ver mis compras</Link>
                                <Link to="/Catalogo" className="btn btn-lg btn-primary">Seguir comprando</Link>
                            </div>
                        </>
                    )}
                </div>
            </section>

            <Footer/>
        </>
    );
}

export default Boleta;
