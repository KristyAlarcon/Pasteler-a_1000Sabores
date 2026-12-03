import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Formulario from "../../components/Formulario/formulario";
import { login } from "../../api/authApi";
import { guardarSesion } from "../../auth/auth";
import styles from "./login.module.css";

const camposLogin = [
    { id: "email", label: "Correo electrónico", type: "email" },
    { id: "password", label: "Contraseña", type: "password" }
];

function Login(){
    const navigate = useNavigate();
    const ubicacion = useLocation();
    // RutaProtegida manda aquí al usuario sin sesión y guarda a qué página quería entrar
    const destino = (ubicacion.state && ubicacion.state.desde) || "/";

    function validar(valores, alerta){
        const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (valores.email.trim().length == 0) {
            alerta("El correo no debe de estar vacío.");
            return false;
        }
        if (!formatoEmail.test(valores.email.trim())) {
            alerta("Ingrese un correo con formato válido (ejemplo@dominio.com).");
            return false;
        }
        if (valores.password.trim().length < 4 || valores.password.trim().length > 10) {
            alerta("La contraseña debe tener entre 4 y 10 caracteres.");
            return false;
        }
        return true;
    }

    // POST /web/auth/login: el backend valida la contraseña (BCrypt) y devuelve un JWT
    async function iniciarSesion(valores, alerta){
        if (validar(valores, alerta) == false) {
            return;
        }

        try {
            const respuesta = await login(valores.email.trim().toLowerCase(), valores.password);
            guardarSesion(respuesta);
            alerta("¡Bienvenido/a de nuevo, " + respuesta.nombre + "!", "success");

            setTimeout(function () {
                navigate(destino, { replace: true });
            }, 1000);
        } catch (error) {
            // Ej: "Correo o contraseña incorrectos." (401 desde el backend)
            alerta(error.message);
        }
    }

    return(
        <>
            <Navbar/>

            <section>
                <div className="container">
                    <div className={"text-center " + styles.encabezado}>
                        <h1 className={styles.titulo}>Inicia sesión</h1>
                        <p className="texto-secundario">Accede a tu cuenta para ver tus beneficios y pedidos.</p>
                    </div>

                    <Formulario
                        className="form-card"
                        campos={camposLogin}
                        textoBoton="Entrar"
                        onGuardar={iniciarSesion}
                        pie={
                            <p className={"text-center " + styles.pie}>
                                ¿Aún no tienes cuenta? <Link to="/Registro">Regístrate aquí</Link>
                            </p>
                        }
                    />
                </div>
            </section>

            <Footer/>
        </>
    );

}

export default Login
