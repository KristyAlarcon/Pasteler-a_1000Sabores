package com.duoc.pasteleria.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.duoc.pasteleria.models.dto.DetalleBoletaRequest;
import com.duoc.pasteleria.models.dto.DetalleBoletaResponse;
import com.duoc.pasteleria.models.dto.DetalleBoletaUpdateRequest;
import com.duoc.pasteleria.services.DetalleBoletaService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

// CRUD completo de detalle_boleta. Solo ADMIN, salvo GET /mis-detalles que puede usar cualquier usuario con sesion (ver SecurityConfig)
@RestController
@RequestMapping("/web/detalle-boletas")
@RequiredArgsConstructor
@Tag(name = "Detalle de boletas", description = "CRUD de las líneas de una boleta (solo ADMIN)")
@SecurityRequirement(name = "bearerAuth")
public class DetalleBoletaController {

    private final DetalleBoletaService detalleService;

    @GetMapping("/mis-detalles")
    @Operation(summary = "Mis detalles de boleta", description = "Cualquier usuario con sesión. Devuelve solo los detalles de sus propias compras.")
    public List<DetalleBoletaResponse> misDetalles(Authentication autenticacion) {
        return detalleService.listarMisDetalles(autenticacion.getName());
    }

    @GetMapping
    public List<DetalleBoletaResponse> listar(@RequestParam(required = false) Long boletaId) {
        return detalleService.listar(boletaId);
    }

    @GetMapping("/{id}")
    public DetalleBoletaResponse buscar(@PathVariable Long id) {
        return detalleService.buscar(id);
    }

    @PostMapping
    public ResponseEntity<DetalleBoletaResponse> crear(@Valid @RequestBody DetalleBoletaRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(detalleService.crear(request));
    }

    @PutMapping("/{id}")
    public DetalleBoletaResponse actualizar(@PathVariable Long id, @Valid @RequestBody DetalleBoletaUpdateRequest request) {
        return detalleService.actualizar(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        detalleService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
}
