import { request } from "./client";

// POST /web/boletas (requiere sesión). Se envía solo lo que eligió el cliente:
// { direccion, fechaEntrega: "AAAA-MM-DD", metodoPago, items: [{ codigoProducto, cantidad, tamano, mensaje }] }
// El backend calcula precios, descuento y total, y responde la boleta con sus detalles (201).
export const crearBoleta = (boleta) => request("/web/boletas", "POST", boleta);
