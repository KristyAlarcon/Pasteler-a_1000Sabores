package com.duoc.pasteleria.models.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

// Cuerpo de PUT /web/detalle-boletas/{id}. La boleta y el producto no se cambian.
@Data
public class DetalleBoletaUpdateRequest {

    @NotNull(message = "La cantidad no debe de estar vacía.")
    @Min(value = 1, message = "La cantidad debe ser al menos 1.")
    @Max(value = 100, message = "La cantidad debe ser máximo 100.")
    private Integer cantidad;

    @Size(max = 20, message = "El tamaño debe tener máximo 20 caracteres.")
    private String tamano;

    @Size(max = 100, message = "El mensaje debe tener máximo 100 caracteres.")
    private String mensaje;
}
