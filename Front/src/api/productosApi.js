import { request } from "./client";

// GET /web/productos (público). categoriaId es opcional para filtrar en el servidor
export const obtenerProductos = (categoriaId) =>
    request(categoriaId ? `/web/productos?categoriaId=${categoriaId}` : "/web/productos");

export const buscarProducto = (codigo) => request(`/web/productos/${codigo}`);

// Las siguientes requieren token de ADMIN
export const agregarProducto = (producto) => request("/web/productos", "POST", producto);
export const actualizarProducto = (codigo, producto) => request(`/web/productos/${codigo}`, "PUT", producto);
export const eliminarProducto = (codigo) => request(`/web/productos/${codigo}`, "DELETE");
