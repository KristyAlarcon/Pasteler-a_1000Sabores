const KEY = "token_productos";
const KEY_SESION = "sesion";

export const getToken = () => localStorage.getItem(KEY);

// Datos del usuario que guardó el login (nombre, correo, rol, descuento...) o null
export const getSesion = () => {
    try {
        return JSON.parse(localStorage.getItem(KEY_SESION));
    } catch {
        return null;
    }
};

// Guarda el token y los datos del usuario que devuelve el backend al iniciar sesión
export const guardarSesion = (respuesta) => {
    localStorage.setItem(KEY, respuesta.token);
    localStorage.setItem(KEY_SESION, JSON.stringify(respuesta));
};

export const cerrarSesion = () => {
    localStorage.removeItem(KEY);
    localStorage.removeItem(KEY_SESION);
};

// Lee el payload (la parte del medio) del JWT. Devuelve null si el token no se puede leer.
// Ojo: esto NO valida la firma; eso lo hace el backend en cada petición.
const leerPayload = (token = getToken()) => {
    try {
        const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        return JSON.parse(atob(payload));
    } catch {
        return null;
    }
};

// Campo "exp" del token (segundos desde 1970), o null
export const getExpiracion = (token = getToken()) => {
    const payload = leerPayload(token);
    return payload && payload.exp ? payload.exp : null;
};

// true si hay token y datos de sesión, y el token todavía no vence. Si no, limpia la sesión guardada.
export const estaLogueado = () => {
    const token = getToken();
    if (token === null) return false;

    const exp = getExpiracion(token);
    if (exp === null || exp * 1000 <= Date.now() || getSesion() === null) {
        cerrarSesion();
        return false;
    }
    return true;
};

// true si hay sesión vigente y el rol está en la lista (ej: ["ADMIN"]).
// El rol se lee del JWT (el mismo que valida el backend) y no de localStorage.sesion, que el usuario puede editar a mano.
export const tieneRol = (roles) => {
    if (!estaLogueado()) return false;
    const payload = leerPayload();
    return !!payload && roles.includes(payload.rol);
};
