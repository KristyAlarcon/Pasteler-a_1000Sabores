import { request } from "./client";

// GET /web/categorias (público) -> [{ id, nombre }]
export const obtenerCategorias = () => request("/web/categorias");
