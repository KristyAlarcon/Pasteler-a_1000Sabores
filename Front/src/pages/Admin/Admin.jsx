import { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Formulario from "../../components/Formulario/formulario";
import App_alert from "../../components/alert/alert";
import styles from "./admin.module.css";
import { obtenerProductos, agregarProducto, actualizarProducto, eliminarProducto } from "../../api/productosApi";
import { obtenerCategorias } from "../../api/categoriaApi";

const opcionesTipo = [
    { valor: "", texto: "Sin forma (no se elige tamaño)" },
    { valor: "cuadrada", texto: "Cuadrada" },
    { valor: "circular", texto: "Circular" },
    { valor: "individual", texto: "Individual" }
];

const opcionesIcono = [
    { valor: "cake", texto: "Torta" },
    { valor: "icecream", texto: "Postre" },
    { valor: "bakery_dining", texto: "Pastelería" },
    { valor: "eco", texto: "Sin azúcar" },
    { valor: "grain", texto: "Sin gluten" },
    { valor: "spa", texto: "Vegano" },
    { valor: "celebration", texto: "Especial" }
];

// Campos del formulario. Las opciones de categoría vienen del backend (se arman al cargar)
function crearCampos(opcionesCategoria){
    const campoCodigo = { id: "codigo", label: "Código", col: "col-12 col-md-4", placeholder: "Ej: TC003" };
    const camposProducto = [
        { id: "nombre", label: "Nombre", col: "col-12 col-md-8" },
        { id: "categoria", label: "Categoría", col: "col-12 col-md-6", type: "select", opciones: opcionesCategoria },
        { id: "tipo", label: "Forma", col: "col-12 col-md-6", type: "select", opciones: opcionesTipo },
        { id: "precio", label: "Precio", col: "col-12 col-md-6", type: "number" },
        { id: "icono", label: "Ícono", col: "col-12 col-md-6", type: "select", opciones: opcionesIcono },
        { id: "descripcion", label: "Descripción" }
    ];

    // Al editar no se pide el código, así que el nombre ocupa todo el ancho
    const camposEdicion = camposProducto.map((campo) =>
        campo.id === "nombre" ? { ...campo, col: "col-12" } : campo
    );

    return { camposCrear: [campoCodigo, ...camposProducto], camposEdicion };
}

function formatearPrecio(numero){
    return numero.toLocaleString("es-CL");
}

function Admin(){
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);

    // Producto que se está editando (null = se está creando uno nuevo)
    const [productoEditando, setProductoEditando] = useState(null);
    // Cambiar esta clave vuelve a crear el formulario vacío
    const [claveFormulario, setClaveFormulario] = useState(0);

    // Mensaje de éxito y de error de la página
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    // Carga inicial: productos y categorías desde el backend
    useEffect(function () {
        Promise.all([obtenerProductos(), obtenerCategorias()])
            .then(function ([listaProductos, listaCategorias]) {
                setProductos(listaProductos);
                setCategorias(listaCategorias);
            })
            .catch(function (err) {
                setError("No se pudo cargar el catálogo: " + err.message);
            });
    }, []);

    async function recargarProductos(){
        setProductos(await obtenerProductos());
    }

    function validar(valores, alerta){
        if (!productoEditando) {
            if (valores.codigo.trim().length == 0) {
                alerta("El código no debe de estar vacío.");
                return false;
            }
            if (productos.some((p) => p.codigo === valores.codigo.trim().toUpperCase())) {
                alerta("Ya existe un producto con ese código.");
                return false;
            }
        }
        if (valores.nombre.trim().length == 0) {
            alerta("El nombre no debe de estar vacío.");
            return false;
        }
        if (Number(valores.precio) <= 0) {
            alerta("El precio debe ser mayor a 0.");
            return false;
        }
        if (valores.descripcion.trim().length == 0) {
            alerta("La descripción no debe de estar vacía.");
            return false;
        }
        return true;
    }

    // POST /web/productos (crear) o PUT /web/productos/{codigo} (editar). Requiere token ADMIN
    async function guardar(valores, alerta){
        if (validar(valores, alerta) == false) {
            return;
        }

        // El backend espera la categoría como objeto { id }
        const datos = {
            nombre: valores.nombre.trim(),
            categoria: { id: Number(valores.categoria) },
            tipo: valores.tipo === "" ? null : valores.tipo,
            precio: Number(valores.precio),
            icono: valores.icono,
            descripcion: valores.descripcion.trim()
        };

        try {
            if (productoEditando) {
                await actualizarProducto(productoEditando.codigo, datos);
                setMensaje("Se actualizó el producto " + datos.nombre + ".");
            } else {
                const codigo = valores.codigo.trim().toUpperCase();
                await agregarProducto({ codigo: codigo, ...datos });
                setMensaje("Se agregó el producto " + datos.nombre + ".");
            }
            setError("");
            await recargarProductos();
            terminarEdicion();
        } catch (err) {
            // Ej: "Ya existe un producto con ese código." (409) o "Error 403" si el usuario no es ADMIN
            alerta(err.message);
        }
    }

    function editar(producto){
        setProductoEditando(producto);
        setMensaje("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function terminarEdicion(){
        setProductoEditando(null);
        setClaveFormulario(claveFormulario + 1);
    }

    // DELETE /web/productos/{codigo}. Requiere token ADMIN
    async function eliminar(producto){
        if (!window.confirm("¿Eliminar el producto " + producto.nombre + "?")) {
            return;
        }
        try {
            await eliminarProducto(producto.codigo);
            setMensaje("Se eliminó el producto " + producto.nombre + ".");
            setError("");
            await recargarProductos();
            if (productoEditando && productoEditando.codigo === producto.codigo) {
                terminarEdicion();
            }
        } catch (err) {
            setError("No se pudo eliminar el producto: " + err.message);
        }
    }

    // Valores con los que se abre el formulario al editar (el select usa el id de la categoría como texto)
    const valoresIniciales = productoEditando
        ? {
            codigo: productoEditando.codigo,
            nombre: productoEditando.nombre,
            categoria: String(productoEditando.categoria.id),
            tipo: productoEditando.tipo || "",
            precio: String(productoEditando.precio),
            icono: productoEditando.icono || "cake",
            descripcion: productoEditando.descripcion
        }
        : {};

    const opcionesCategoria = categorias.map((categoria) => ({ valor: String(categoria.id), texto: categoria.nombre }));
    const { camposCrear, camposEdicion } = crearCampos(opcionesCategoria);

    return(
        <>
            <Navbar/>

            <section>
                <div className="container">
                    <h1 className={styles.titulo}>Administrar catálogo</h1>
                    <p className="texto-secundario">Agrega, modifica o elimina los productos que se muestran en el catálogo.</p>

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
                            {categorias.length > 0 && (
                                <Formulario
                                    key={productoEditando ? productoEditando.codigo : "nuevo-" + claveFormulario}
                                    className={"card card-body " + styles.formulario}
                                    titulo={productoEditando ? "Editar producto " + productoEditando.codigo : "Nuevo producto"}
                                    campos={productoEditando ? camposEdicion : camposCrear}
                                    valoresIniciales={valoresIniciales}
                                    textoBoton={productoEditando ? "Guardar cambios" : "Agregar producto"}
                                    onGuardar={guardar}
                                    pie={productoEditando && (
                                        <Button variant="link" className={styles.cancelar} onClick={terminarEdicion}>
                                            Cancelar edición
                                        </Button>
                                    )}
                                />
                            )}
                        </div>

                        <div className="col-12 col-lg-7">
                            <div className={"card " + styles.tablaCard}>
                                <Table responsive hover className="mb-0 align-middle">
                                    <thead>
                                        <tr>
                                            <th>Código</th>
                                            <th>Nombre</th>
                                            <th className="d-none d-md-table-cell">Categoría</th>
                                            <th className="text-end">Precio</th>
                                            <th className="text-end">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {productos.map((producto) => (
                                            <tr key={producto.codigo}>
                                                <td>{producto.codigo}</td>
                                                <td>{producto.nombre}</td>
                                                <td className="texto-secundario d-none d-md-table-cell">{producto.categoria.nombre}</td>
                                                <td className="text-end">${formatearPrecio(producto.precio)}</td>
                                                <td>
                                                    {/* En celular los botones quedan uno sobre otro */}
                                                    <div className="d-flex flex-column flex-md-row justify-content-end gap-2">
                                                        <Button size="sm" variant="outline-primary" onClick={() => editar(producto)}>Editar</Button>
                                                        <Button size="sm" variant="outline-danger" onClick={() => eliminar(producto)}>Eliminar</Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </div>
                            <p className="texto-secundario mt-2">{productos.length} producto(s) en el catálogo.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer/>
        </>
    );
}

export default Admin;
