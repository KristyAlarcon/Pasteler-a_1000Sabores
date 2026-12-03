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
