import { Navigate, useLocation } from "react-router-dom";
import { estaLogueado, tieneRol } from "../../auth/auth";

// Envuelve una página para que solo la vea quien tiene sesión vigente (y, si se pasa "roles", el rol correcto).
//   <RutaProtegida><Perfil/></RutaProtegida>                      -> cualquier usuario con sesión
//   <RutaProtegida roles={["ADMIN"]}><Admin/></RutaProtegida>     -> solo administradores
// Es una restricción de la interfaz: la seguridad real la aplica el backend con el JWT y los roles.
function RutaProtegida({ roles, children }){
    const ubicacion = useLocation();

    // Sin sesión (o token vencido): al login, recordando a qué página quería entrar
    if (!estaLogueado()) {
        return <Navigate to="/Login" replace state={{ desde: ubicacion.pathname }} />;
    }

    // Con sesión pero sin el rol necesario
    if (roles && !tieneRol(roles)) {
        return <Navigate to="/NoAutorizado" replace />;
    }

    return children;
}

export default RutaProtegida;
