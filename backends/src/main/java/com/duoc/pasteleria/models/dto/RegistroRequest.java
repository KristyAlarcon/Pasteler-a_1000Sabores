package com.duoc.pasteleria.models.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegistroRequest {

    @NotBlank(message = "El nombre no debe de estar vacío.")
    @Size(max = 50, message = "El nombre debe tener máximo 50 caracteres.")
    private String nombre;

    @NotBlank(message = "El apellido no debe de estar vacío.")
    @Size(max = 100, message = "El apellido debe tener máximo 100 caracteres.")
    private String apellido;

    @NotBlank(message = "El RUN no debe de estar vacío.")
    @Size(max = 12, message = "El RUN debe tener máximo 12 caracteres.")
    private String run;

    @NotNull(message = "La fecha de nacimiento no debe de estar vacía.")
    @Past(message = "La fecha de nacimiento debe ser anterior a hoy.")
    private LocalDate fechaNacimiento;

    @NotBlank(message = "El correo no debe de estar vacío.")
    @Email(message = "Ingrese un correo con formato válido (ejemplo@dominio.com).")
    private String correo;

    @NotBlank(message = "La contraseña no debe de estar vacía.")
    @Size(min = 4, max = 10, message = "La contraseña debe tener entre 4 y 10 caracteres.")
    private String password;

    private String codigoPromocional;
}
