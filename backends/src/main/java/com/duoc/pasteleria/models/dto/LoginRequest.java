package com.duoc.pasteleria.models.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {

    @NotBlank(message = "El correo no debe de estar vacío.")
    private String correo;

    @NotBlank(message = "La contraseña no debe de estar vacía.")
    private String password;
}
