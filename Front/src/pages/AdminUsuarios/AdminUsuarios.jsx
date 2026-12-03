import { useEffect, useState } from "react";
import { Table, Badge, Form } from "react-bootstrap";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import App_alert from "../../components/alert/alert";
// Se reutilizan los estilos de la página Admin
import styles from "../Admin/admin.module.css";
import { obtenerUsuarios } from "../../api/usuarioApi";

function formatearFecha(texto){
    // "1970-05-10" -> 10-05-1970 (sin pasar por Date para evitar el desfase de zona horaria)
    const [anio, mes, dia] = texto.split("-");
    return `${dia}-${mes}-${anio}`;
}

// Vista protegida (solo ADMIN): usuarios registrados en la página (solo lectura)
function AdminUsuarios(){
    const [usuarios, setUsuarios] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [error, setError] = useState("");

    // GET /web/usuarios. Requiere token ADMIN
    useEffect(function () {
        obtenerUsuarios()
            .then(setUsuarios)
            .catch((err) => setError("No se pudo cargar la lista de usuarios: " + err.message));
    }, []);

    // El buscador filtra en el navegador por nombre, apellido, correo o RUN
    const texto = busqueda.trim().toLowerCase();
    const visibles = usuarios.filter((u) =>
        (u.nombre + " " + u.apellido + " " + u.correo + " " + u.run).toLowerCase().includes(texto)
    );

    return(
        <>
            <Navbar/>

            <section>
                <div className="container">
                    <h1 className={styles.titulo}>Usuarios registrados</h1>
                    <p className="texto-secundario">Personas que tienen una cuenta en la página.</p>

                    <App_alert
                        mostrarAlert={error !== ""}
                        cerrarAlert={() => setError("")}
                        variant="danger"
                        msgAlert={error}
                    />

                    <Form.Control
                        className="mb-3"
                        type="search"
                        placeholder="Buscar por nombre, correo o RUN"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                    />

                    <div className={"card " + styles.tablaCard}>
                        <Table responsive hover className="mb-0 align-middle">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Correo</th>
                                    <th className="d-none d-md-table-cell">RUN</th>
                                    <th className="d-none d-lg-table-cell">Nacimiento</th>
                                    <th>Rol</th>
                                    <th className="text-end">Descuento</th>
                                </tr>
                            </thead>
                            <tbody>
                                {visibles.map((u) => (
                                    <tr key={u.idUsuario}>
                                        <td>{u.idUsuario}</td>
                                        <td>
                                            {u.nombre} {u.apellido}
                                            {u.esEstudianteDuoc && <Badge bg="success" className="ms-2">Duoc</Badge>}
                                        </td>
                                        <td>{u.correo}</td>
                                        <td className="d-none d-md-table-cell">{u.run}</td>
                                        <td className="d-none d-lg-table-cell">{formatearFecha(u.fechaNacimiento)}</td>
                                        <td><Badge bg={u.rol === "ADMIN" ? "danger" : "secondary"}>{u.rol}</Badge></td>
                                        <td className="text-end">{u.descuento}%</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>
                    <p className="texto-secundario mt-2">
                        {visibles.length} de {usuarios.length} usuario(s).
                    </p>
                </div>
            </section>

            <Footer/>
        </>
    );
}

export default AdminUsuarios;
