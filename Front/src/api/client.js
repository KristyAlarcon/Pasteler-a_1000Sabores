import { cerrarSesion, getToken } from "../auth/auth";

// URL base del backend (ej: http://localhost:8080), definida en Front/.env
const API_URL = import.meta.env.VITE_API_URL;

// Función única para todas las peticiones HTTP: agrega el JWT y maneja errores
export async function request(endpoint, method = "GET", body) {
    const token = getToken();

    const headers = {
        "Content-Type": "application/json",
    };

    // Si hay sesión iniciada, el token viaja en la cabecera Authorization
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const respuesta = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
    });

    // Token vencido (el backend responde 401): cerrar sesión y volver al login
    if (respuesta.status === 401 && token) {
        cerrarSesion();
        window.location.href = "/Login";
        return;
    }

    if (!respuesta.ok) {
        // El backend responde { "mensaje": "..." } en los errores
        let mensaje = `Error ${respuesta.status}`;
        try {
            const datos = await respuesta.json();
            if (datos.mensaje) mensaje = datos.mensaje;
        } catch {
            // Si la respuesta no es JSON, se usa el mensaje genérico
        }
        throw new Error(mensaje);
    }

    // 204 No Content no trae cuerpo
    return respuesta.status === 204 ? null : respuesta.json();
}
