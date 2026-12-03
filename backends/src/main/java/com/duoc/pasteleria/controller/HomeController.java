package com.duoc.pasteleria.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@Tag(name = "Inicio", description = "Información del microservicio")
public class HomeController {

    @GetMapping("/")
    public Map<String, Object> inicio() {
        return Map.of(
                "servicio", "Microservicio de productos - Pastelería Mil Sabores",
                "estado", "activo",
                "documentacion", "/doc/swagger-ui.html",
                "endpoints", List.of("/web/auth/registro", "/web/auth/login", "/web/productos", "/web/categorias",
                        "/web/boletas", "/web/detalle-boletas", "/web/usuarios"));
    }
}
