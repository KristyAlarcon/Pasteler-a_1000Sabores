import { request } from "./client";

export const obtenerProductos = () => request("/productos");
export const buscarProducto = (id) => request(`/productos/${id}`);
export const agregarProducto = (productos) => request("/productos","POST",productos);
export const eliminarProducto = (id) => request(`/productos/${id}`,"DELETE");
export const actualizarProducto = (id, productos) => request(`/productos/${id}`,"PUT",vehiculo);