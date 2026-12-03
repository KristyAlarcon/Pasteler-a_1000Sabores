import { useNavigate, Link } from "react-router-dom";
import { Badge } from "react-bootstrap";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { cerrarSesion, getExpiracion, getSesion } from "../../auth/auth";

// Vista protegida: datos de la sesión iniciada (vienen del login, no se vuelven a pedir al backend)
function Perfil(){
    const navigate = useNavigate();
    const sesion = getSesion();
    const exp = getExpiracion();
    const venceA = exp ? new Date(exp * 1000).toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" }) : "—";

    function salir(){
        cerrarSesion();
        navigate("/");
    }

    return(
        <>
            <Navbar/>

            <section>
                <div className="container">
                    <h1>Mi perfil</h1>
                    <p className="texto-secundario">Datos de tu sesión actual.</p>

                    <div className="row g-4">
                        <div className="col-12 col-md-7">
                            <div className="card card-body">
                                <h5>{sesion.nombre}</h5>
                                <p className="texto-secundario mb-3">{sesion.correo}</p>

                                <p className="mb-2">
                                    Rol: <Badge bg={sesion.rol === "ADMIN" ? "danger" : "secondary"}>{sesion.rol}</Badge>
                                </p>
                                <p className="mb-2">
                                    Descuento: <strong>{sesion.descuento || 0}%</strong>
                                </p>
                                {sesion.esEstudianteDuoc && (
                                    <p className="mb-2"><Badge bg="success">Estudiante Duoc UC</Badge></p>
                                )}
                                <p className="texto-secundario mb-0">
                                    Tu sesión vence a las {venceA}. Después tendrás que iniciar sesión de nuevo.
                                </p>
                            </div>
                        </div>

                        <div className="col-12 col-md-5">
                            <div className="card card-body suave">
                                <h6>Acciones</h6>
                                <div className="d-grid gap-2">
                                    <Link to="/Catalogo" className="btn btn-primary">Ir al catálogo</Link>
                                    <Link to="/MisCompras" className="btn btn-outline-primary">Mis compras</Link>
                                    <Link to="/Carrito" className="btn btn-outline-primary">Ver mi carrito</Link>
                                    {sesion.rol === "ADMIN" && (
                                        <Link to="/AdminBoletas" className="btn btn-outline-primary">Administrar detalle de boletas</Link>
                                    )}
                                    <button type="button" className="btn btn-rosa" onClick={salir}>Cerrar sesión</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer/>
        </>
    );
}

export default Perfil;
