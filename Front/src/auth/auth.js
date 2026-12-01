const KEY = "token_productos";
const KEY_SESION = "sesion";

export const getToken = () => localStorage.getItem(KEY);

// Guarda el token y los datos del usuario que devuelve el backend al iniciar sesión
export const guardarSesion = (respuesta) => {
    localStorage.setItem(KEY, respuesta.token);
    localStorage.setItem(KEY_SESION, JSON.stringify(respuesta));
};

export const cerrarSesion = () => {
    localStorage.removeItem(KEY);
    localStorage.removeItem(KEY_SESION);
};

export const estaLogueado = () => getToken() !== null;
