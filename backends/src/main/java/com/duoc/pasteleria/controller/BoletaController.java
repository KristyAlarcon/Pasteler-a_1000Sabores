package com.duoc.pasteleria.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.duoc.pasteleria.models.dto.BoletaRequest;
import com.duoc.pasteleria.models.dto.BoletaResponse;
import com.duoc.pasteleria.services.BoletaService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

// Boleta solo tiene POST (no se lista, edita ni borra desde la API)
@RestController
@RequestMapping("/web/boletas")
@RequiredArgsConstructor
@Tag(name = "Boletas", description = "Confirmación de compra (genera la boleta con sus detalles)")
public class BoletaController {

    private final BoletaService boletaService;

    @PostMapping
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Crear boleta", description = "Requiere sesión iniciada. Los precios, el descuento y el total los calcula el servidor.")
    public ResponseEntity<BoletaResponse> crear(@Valid @RequestBody BoletaRequest request, Authentication autenticacion) {
        // el JwtFilter deja el correo del token como nombre de la autenticacion
        BoletaResponse boleta = boletaService.crear(autenticacion.getName(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(boleta);
    }
}
