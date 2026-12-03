package com.duoc.pasteleria.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.duoc.pasteleria.models.entities.Usuario;
import com.duoc.pasteleria.services.UsuarioService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

// Solo lectura y solo ADMIN (ver SecurityConfig). La contraseña no se envía: en Usuario está marcada WRITE_ONLY.
@RestController
@RequestMapping("/web/usuarios")
@RequiredArgsConstructor
@Tag(name = "Usuarios", description = "Usuarios registrados (solo ADMIN)")
@SecurityRequirement(name = "bearerAuth")
public class UsuarioController {

    private final UsuarioService usuarioService;

    @GetMapping
    public List<Usuario> listar() {
        return usuarioService.listar();
    }
}
