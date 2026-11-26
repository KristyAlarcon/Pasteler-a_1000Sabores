package com.duoc.pasteleria.models.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String tipo;
    private long expiraEn;
    private String nombre;
    private String correo;
    private String rol;
    private boolean esEstudianteDuoc;
    private int descuento;
}
