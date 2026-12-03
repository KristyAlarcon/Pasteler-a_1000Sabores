import { request } from "./client";

// GET /web/usuarios (requiere token de ADMIN)
// -> [{ idUsuario, nombre, apellido, run, fechaNacimiento, correo, codigoPromocional, esEstudianteDuoc, descuento, rol }]
// La contraseña nunca viaja en la respuesta.
export const obtenerUsuarios = () => request("/web/usuarios");
