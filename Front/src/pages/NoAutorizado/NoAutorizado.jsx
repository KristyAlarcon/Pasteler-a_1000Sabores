import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

// Se muestra cuando el usuario tiene sesión pero su rol no puede entrar a la página (403)
function NoAutorizado(){
    return(
        <>
            <Navbar/>

            <section>
                <div className="container text-center">
                    <i className="material-icons" style={{ fontSize: "72px", color: "#8b4513" }}>lock</i>
                    <h1>Acceso restringido</h1>
                    <p className="texto-secundario">No tienes permisos para ver esta página.</p>
                    <Link to="/" className="btn btn-primary">Volver al inicio</Link>
                </div>
            </section>

            <Footer/>
        </>
    );
}

export default NoAutorizado;
