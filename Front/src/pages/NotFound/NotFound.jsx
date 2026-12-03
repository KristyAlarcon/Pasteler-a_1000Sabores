import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

// Cualquier dirección que no exista (404)
function NotFound(){
    return(
        <>
            <Navbar/>

            <section>
                <div className="container text-center">
                    <i className="material-icons" style={{ fontSize: "72px", color: "#8b4513" }}>cake</i>
                    <h1>Página no encontrada</h1>
                    <p className="texto-secundario">La dirección que buscas no existe o fue movida.</p>
                    <Link to="/Catalogo" className="btn btn-primary">Ir al catálogo</Link>
                </div>
            </section>

            <Footer/>
        </>
    );
}

export default NotFound;
