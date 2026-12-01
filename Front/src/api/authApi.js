import { request } from "./client";

// POST /web/auth/login -> { token, tipo, expiraEn, nombre, correo, rol, esEstudianteDuoc, descuento }
export const login = (correo, password) =>
    request("/web/auth/login", "POST", { correo, password });

// POST /web/auth/registro (201) -> misma respuesta que login
export const registro = (datos) =>
    request("/web/auth/registro", "POST", datos);
