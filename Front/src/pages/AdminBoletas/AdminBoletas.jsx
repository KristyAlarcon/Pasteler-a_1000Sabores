import { useEffect, useState } from "react";
import { Table, Button, Form } from "react-bootstrap";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Formulario from "../../components/Formulario/formulario";
import App_alert from "../../components/alert/alert";
// Se reutilizan los estilos de la página Admin
import styles from "../Admin/admin.module.css";
import { obtenerProductos } from "../../api/productosApi";
import { obtenerDetalles, agregarDetalle, actualizarDetalle, eliminarDetalle } from "../../api/detalleBoletaApi";

const opcionesTamano = [
    { valor: "", texto: "Sin tamaño" },
    { valor: "pequeña", texto: "Pequeña" },
    { valor: "mediana", texto: "Mediana" },
    { valor: "grande", texto: "Grande" }
];

function crearCampos(opcionesProducto){
    const camposEdicion = [
        { id: "cantidad", label: "Cantidad", col: "col-12 col-md-6", type: "number" },
        { id: "tamano", label: "Tamaño", col: "col-12 col-md-6", type: "select", opciones: opcionesTamano },
        { id: "mensaje", label: "Mensaje (opcional)" }
    ];
    const camposCrear = [
        { id: "boletaId", label: "N° de boleta", col: "col-12 col-md-4", type: "number" },
        { id: "codigoProducto", label: "Producto", col: "col-12 col-md-8", type: "select", opciones: opcionesProducto },
        ...camposEdicion
    ];
    return { camposCrear, camposEdicion };
}

function formatearPrecio(numero){
    return numero.toLocaleString("es-CL");
}

// Vista protegida (solo ADMIN): CRUD de detalle_boleta contra /web/detalle-boletas
function AdminBoletas(){
    const [detalles, setDetalles] = useState([]);
    const [productos, setProductos] = useState([]);
    const [filtro, setFiltro] = useState("");

    // Detalle que se está editando (null = se está creando uno nuevo)
    const [detalleEditando, setDetalleEditando] = useState(null);
    const [claveFormulario, setClaveFormulario] = useState(0);

    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    // Carga inicial: líneas de boleta y productos (para el select)
    useEffect(function () {
        Promise.all([obtenerDetalles(), obtenerProductos()])
            .then(function ([listaDetalles, listaProductos]) {
                setDetalles(listaDetalles);
                setProductos(listaProductos);
            })
            .catch(function (err) {
                setError("No se pudo cargar el detalle de boletas: " + err.message);
            });
    }, []);

    // GET /web/detalle-boletas (con ?boletaId= si hay filtro)
    async function recargar(boletaId = filtro){
        setDetalles(await obtenerDetalles(boletaId.trim()));
    }

    async function filtrar(evento){
        evento.preventDefault();
        try {
            await recargar();
            setError("");
        } catch (err) {
            setError("No se pudo filtrar: " + err.message);
        }
    }

    async function quitarFiltro(){
        setFiltro("");
        try {
            await recargar("");
            setError("");
        } catch (err) {
            setError("No se pudo cargar: " + err.message);
        }
    }

    function validar(valores, alerta){
        if (!detalleEditando) {
            if (!(Number(valores.boletaId) > 0)) {
                alerta("Debes indicar el número de la boleta.");
                return false;
            }
        }
        const cantidad = Number(valores.cantidad);
        if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 100) {
            alerta("La cantidad debe ser un número entero entre 1 y 100.");
            return false;
        }
        if (valores.mensaje.trim().length > 100) {
            alerta("El mensaje debe tener máximo 100 caracteres.");
            return false;
        }
        return true;
    }

    // POST /web/detalle-boletas (agregar línea) o PUT /web/detalle-boletas/{id} (editar). Requiere ADMIN
    async function guardar(valores, alerta){
        if (validar(valores, alerta) == false) {
            return;
        }

        const datos = {
            cantidad: Number(valores.cantidad),
            tamano: valores.tamano === "" ? null : valores.tamano,
            mensaje: valores.mensaje.trim() === "" ? null : valores.mensaje.trim()
        };

        try {
            if (detalleEditando) {
                await actualizarDetalle(detalleEditando.id, datos);
                setMensaje("Se actualizó el detalle " + detalleEditando.id + ". El total de la boleta se recalculó.");
            } else {
                const creado = await agregarDetalle({
                    boletaId: Number(valores.boletaId),
                    codigoProducto: valores.codigoProducto,
                    ...datos
                });
                setMensaje("Se agregó el detalle " + creado.id + " a la boleta " + creado.boletaId + ".");
            }
            setError("");
            await recargar();
            terminarEdicion();
        } catch (err) {
            // Ej: "No existe la boleta 99." (404) o "Error 403" si no es ADMIN
            alerta(err.message);
        }
    }

    function editar(detalle){
        setDetalleEditando(detalle);
        setMensaje("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function terminarEdicion(){
        setDetalleEditando(null);
        setClaveFormulario(claveFormulario + 1);
    }

    // DELETE /web/detalle-boletas/{id}. Requiere ADMIN
    async function eliminar(detalle){
        if (!window.confirm("¿Eliminar el detalle " + detalle.id + " (" + detalle.nombreProducto + ") de la boleta " + detalle.boletaId + "?")) {
            return;
        }
        try {
            await eliminarDetalle(detalle.id);
            setMensaje("Se eliminó el detalle " + detalle.id + ".");
            setError("");
            await recargar();
            if (detalleEditando && detalleEditando.id === detalle.id) {
                terminarEdicion();
            }
        } catch (err) {
            setError("No se pudo eliminar el detalle: " + err.message);
        }
    }

    // Valores con los que se abre el formulario al editar
    const valoresIniciales = detalleEditando
        ? {
            cantidad: String(detalleEditando.cantidad),
            tamano: detalleEditando.tamano || "",
            mensaje: detalleEditando.mensaje || ""
        }
        : {};

    const opcionesProducto = productos.map((p) => ({ valor: p.codigo, texto: p.codigo + " · " + p.nombre }));
    const { camposCrear, camposEdicion } = crearCampos(opcionesProducto);

    return(
        <>
            <Navbar/>

            <section>
                <div className="container">
                    <h1 className={styles.titulo}>Detalle de boletas</h1>
                    <p className="texto-secundario">Agrega, modifica o elimina las líneas de una boleta. Cada cambio recalcula el total de esa boleta.</p>

                    <App_alert
                        mostrarAlert={mensaje !== ""}
                        cerrarAlert={() => setMensaje("")}
                        variant="success"
                        msgAlert={mensaje}
                    />
                    <App_alert
                        mostrarAlert={error !== ""}
                        cerrarAlert={() => setError("")}
                        variant="danger"
                        msgAlert={error}
                    />

                    <div className="row g-4">
                        <div className="col-12 col-lg-5">
                            {productos.length > 0 && (
                                <Formulario
                                    key={detalleEditando ? "detalle-" + detalleEditando.id : "nuevo-" + claveFormulario}
                                    className={"card card-body " + styles.formulario}
                                    titulo={detalleEditando
                                        ? "Editar detalle " + detalleEditando.id + " (" + detalleEditando.nombreProducto + ")"
                                        : "Nuevo detalle"}
                                    campos={detalleEditando ? camposEdicion : camposCrear}
                                    valoresIniciales={valoresIniciales}
                                    textoBoton={detalleEditando ? "Guardar cambios" : "Agregar detalle"}
                                    onGuardar={guardar}
                                    pie={detalleEditando && (
                                        <Button variant="link" className={styles.cancelar} onClick={terminarEdicion}>
                                            Cancelar edición
                                        </Button>
                                    )}
                                />
                            )}
                        </div>

                        <div className="col-12 col-lg-7">
                            <Form className="d-flex gap-2 mb-3" onSubmit={filtrar}>
                                <Form.Control
                                    type="number"
                                    min="1"
                                    placeholder="Filtrar por N° de boleta"
                                    value={filtro}
                                    onChange={(e) => setFiltro(e.target.value)}
                                />
                                <Button type="submit" variant="outline-primary">Filtrar</Button>
                                <Button type="button" variant="link" className={styles.cancelar + " w-auto mt-0"} onClick={quitarFiltro}>Ver todas</Button>
                            </Form>

                            <div className={"card " + styles.tablaCard}>
                                <Table responsive hover className="mb-0 align-middle">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Boleta</th>
                                            <th>Producto</th>
                                            <th className="text-end">Cant.</th>
                                            <th className="text-end d-none d-md-table-cell">P. unit.</th>
                                            <th className="text-end">Subtotal</th>
                                            <th className="text-end">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {detalles.map((detalle) => (
                                            <tr key={detalle.id}>
                                                <td>{detalle.id}</td>
                                                <td>#{detalle.boletaId}</td>
                                                <td>
                                                    {detalle.nombreProducto}
                                                    {detalle.tamano && <div className="texto-secundario">{detalle.tamano}</div>}
                                                </td>
                                                <td className="text-end">{detalle.cantidad}</td>
                                                <td className="text-end d-none d-md-table-cell">${formatearPrecio(detalle.precioUnitario)}</td>
                                                <td className="text-end">${formatearPrecio(detalle.subtotal)}</td>
                                                <td>
                                                    <div className="d-flex flex-column flex-md-row justify-content-end gap-2">
                                                        <Button size="sm" variant="outline-primary" onClick={() => editar(detalle)}>Editar</Button>
                                                        <Button size="sm" variant="outline-danger" onClick={() => eliminar(detalle)}>Eliminar</Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </div>
                            <p className="texto-secundario mt-2">{detalles.length} línea(s) de boleta.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer/>
        </>
    );
}

export default AdminBoletas;
