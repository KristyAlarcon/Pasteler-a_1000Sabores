package com.duoc.pasteleria.models.dto;

import java.time.LocalDateTime;

import com.duoc.pasteleria.models.entities.DetalleBoleta;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DetalleBoletaResponse {
    private Long id;
    private Long boletaId;
    private LocalDateTime boletaFecha;
    private int boletaTotal;
    private String codigoProducto;
    private String nombreProducto;
    private int cantidad;
    private int precioUnitario;
    private int subtotal;
    private String tamano;
    private String mensaje;

    public static DetalleBoletaResponse desde(DetalleBoleta d) {
        return new DetalleBoletaResponse(d.getId(), d.getBoleta().getId(),
                d.getBoleta().getFecha(), d.getBoleta().getTotal(),
                d.getProducto().getCodigo(), d.getProducto().getNombre(),
                d.getCantidad(), d.getPrecioUnitario(), d.getSubtotal(),
                d.getTamano(), d.getMensaje());
    }
}
