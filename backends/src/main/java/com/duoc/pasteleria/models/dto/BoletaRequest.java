package com.duoc.pasteleria.models.dto;

import java.time.LocalDate;
import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

// Cuerpo de POST /web/boletas. No incluye precios ni totales: los calcula el servidor.
@Data
public class BoletaRequest {

    @NotBlank(message = "La dirección no debe de estar vacía.")
    @Size(max = 300, message = "La dirección debe tener máximo 300 caracteres.")
    private String direccion;

    @NotNull(message = "Debes elegir una fecha de entrega.")
    @FutureOrPresent(message = "La fecha de entrega no puede ser anterior a hoy.")
    private LocalDate fechaEntrega;

    @NotBlank(message = "Debes elegir un método de pago.")
    @Pattern(regexp = "debito|credito|transferencia", message = "El método de pago debe ser debito, credito o transferencia.")
    private String metodoPago;

    @NotEmpty(message = "La boleta debe tener al menos un producto.")
    @Valid
    private List<ItemBoletaRequest> items;
}
