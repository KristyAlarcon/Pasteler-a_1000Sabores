package com.duoc.pasteleria.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.duoc.pasteleria.models.dto.AuthResponse;
import com.duoc.pasteleria.models.dto.LoginRequest;
import com.duoc.pasteleria.services.AuthService;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/web/auth")
@RequiredArgsConstructor
@Tag(name = "Autenticación", description = "Inicio de sesión del administrador")
public class AuthController {

    private final AuthService authService;

        @PostMapping("/registro")
    public ResponseEntity<Map<String, String>> registrar(@RequestBody LoginRequest request){
        if (!authService.registrar(request)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("mensaje", "El usuario ya existe"));
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("mensaje", "Usuario registrado"));
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest solicitud) {
        AuthResponse respuesta = authService.login(solicitud);
        if (respuesta == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Usuario o contraseña incorrectos.");
        }
        return respuesta;
    }
}
