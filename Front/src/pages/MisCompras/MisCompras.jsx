import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import App_alert from "../../components/alert/alert";
import { obtenerMisDetalles } from "../../api/detalleBoletaApi";
// Se reutilizan los estilos de la boleta del carrito
import styles from "../Carrito/carrito.module.css";

function formatearPrecio(numero){
    return numero.toLocaleString("es-CL");
}

// El backend entrega una lista plana de detalles; aquí se agrupan por boleta (ya vienen ordenados, la más nueva primero)
function agruparPorBoleta(detalles){
    const grupos = [];
    detalles.forEach(function (detalle) {
        let grupo = grupos.find((g) => g.boletaId === detalle.boletaId);
        if (!grupo) {
            grupo = { boletaId: detalle.boletaId, fecha: detalle.boletaFecha, total: detalle.boletaTotal, detalles: [] };
            grupos.push(grupo);
        }
        grupo.detalles.push(detalle);
    });
    return grupos;
}

// Vista protegida (cualquier usuario con sesión): detalle de las boletas de sus compras
function MisCompras(){
    const [detalles, setDetalles] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(function () {
        obtenerMisDetalles()
            .then(setDetalles)
            .catch((err) => setError("No se pudieron cargar tus compras: " + err.message))
            .finally(() => setCargando(false));
    }, []);

    const boletas = agruparPorBoleta(detalles);

    return(
        <>
            <Navbar/>

            <section>
                <div className="container">
                    <h1>Mis compras</h1>
                    <p className="texto-secundario">Detalle de cada una de tus boletas.</p>

                    <App_alert
                        mostrarAlert={error !== ""}
                        cerrarAlert={() => setError("")}
                        variant="danger"
                        msgAlert={error}
                    />

                    {!cargando && !error && boletas.length === 0 && (
                        <div className="empty-state text-center">
                            <i className="material-icons">receipt_long</i>
                            <p>Aún no tienes compras.</p>
                            <Link to="/Catalogo" className="btn btn-primary">Ir al catálogo</Link>
                        </div>
                    )}

                    <div className="row g-4">
                        {boletas.map((boleta) => (
                            <div className="col-12 col-md-6" key={boleta.boletaId}>
                                <div className="card card-body">
                                    <h5 className={styles.sinMargenArriba}>Boleta #{boleta.boletaId}</h5>
                                    <p className="texto-secundario">Emitida el {new Date(boleta.fecha).toLocaleDateString("es-CL")}</p>

                                    {boleta.detalles.map((detalle) => (
                                        <div className={styles.resumenLinea} key={detalle.id}>
                                            <span>
                                                {detalle.cantidad}x {detalle.nombreProducto}
                                                {detalle.tamano && <small className="texto-secundario"> ({detalle.tamano})</small>}
                                                {detalle.mensaje && <small className="texto-secundario d-block">"{detalle.mensaje}"</small>}
                                            </span>
                                            <span>${formatearPrecio(detalle.subtotal)}</span>
                                        </div>
                                    ))}

                                    <div className={styles.dividerSuave}></div>
                                    <div className={styles.resumenLinea + " " + styles.total}>
                                        <span>Total (con descuento y envío)</span><span>${formatearPrecio(boleta.total)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer/>
        </>
    );
}

export default MisCompras;
