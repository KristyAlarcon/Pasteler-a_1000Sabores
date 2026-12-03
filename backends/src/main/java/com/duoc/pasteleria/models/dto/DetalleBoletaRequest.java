package com.duoc.pasteleria.models.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

// Cuerpo de POST /web/detalle-boletas (agregar una linea a una boleta existente)
@Data
public class DetalleBoletaRequest {

    @NotNull(message = "Debes indicar la boleta.")
    private Long boletaId;

    @NotBlank(message = "El código del producto no debe de estar vacío.")
    private String codigoProducto;

    @NotNull(message = "La cantidad no debe de estar vacía.")
    @Min(value = 1, message = "La cantidad debe ser al menos 1.")
    @Max(value = 100, message = "La cantidad debe ser máximo 100.")
    private Integer cantidad;

    @Size(max = 20, message = "El tamaño debe tener máximo 20 caracteres.")
    private String tamano;

    @Size(max = 100, message = "El mensaje debe tener máximo 100 caracteres.")
    private String mensaje;
}
