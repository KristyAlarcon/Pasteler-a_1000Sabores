package com.duoc.pasteleria.models.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.duoc.pasteleria.models.entities.Boleta;

import lombok.AllArgsConstructor;
import lombok.Data;

// Respuesta de POST /web/boletas: la boleta ya calculada con sus detalles
@Data
@AllArgsConstructor
public class BoletaResponse {
    private Long id;
    private LocalDateTime fecha;
    private String correoCliente;
    private String direccion;
    private LocalDate fechaEntrega;
    private String metodoPago;
    private int subtotal;
    private int porcentajeDescuento;
    private int montoDescuento;
    private int costoEnvio;
    private int total;
    private List<DetalleBoletaResponse> detalles;

    public static BoletaResponse desde(Boleta b) {
        return new BoletaResponse(b.getId(), b.getFecha(), b.getUsuario().getCorreo(),
                b.getDireccion(), b.getFechaEntrega(), b.getMetodoPago(),
                b.getSubtotal(), b.getPorcentajeDescuento(), b.getMontoDescuento(),
                b.getCostoEnvio(), b.getTotal(),
                b.getDetalles().stream().map(DetalleBoletaResponse::desde).toList());
    }
}
