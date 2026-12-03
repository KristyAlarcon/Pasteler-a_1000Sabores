import { request } from "./client";

// CRUD de /web/detalle-boletas (todos requieren token de ADMIN)

// boletaId es opcional: filtra las líneas de una sola boleta
export const obtenerDetalles = (boletaId) =>
    request(boletaId ? `/web/detalle-boletas?boletaId=${boletaId}` : "/web/detalle-boletas");

export const buscarDetalle = (id) => request(`/web/detalle-boletas/${id}`);

// { boletaId, codigoProducto, cantidad, tamano, mensaje }
export const agregarDetalle = (detalle) => request("/web/detalle-boletas", "POST", detalle);

// { cantidad, tamano, mensaje }
export const actualizarDetalle = (id, detalle) => request(`/web/detalle-boletas/${id}`, "PUT", detalle);

export const eliminarDetalle = (id) => request(`/web/detalle-boletas/${id}`, "DELETE");

// GET /web/detalle-boletas/mis-detalles: lo puede usar cualquier usuario con sesión (no solo ADMIN).
// Devuelve únicamente los detalles de las boletas del usuario que hizo la petición.
export const obtenerMisDetalles = () => request("/web/detalle-boletas/mis-detalles");
