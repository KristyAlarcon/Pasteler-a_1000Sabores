package com.duoc.pasteleria.services;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.duoc.pasteleria.models.dto.DetalleBoletaRequest;
import com.duoc.pasteleria.models.dto.DetalleBoletaResponse;
import com.duoc.pasteleria.models.dto.DetalleBoletaUpdateRequest;
import com.duoc.pasteleria.models.entities.Boleta;
import com.duoc.pasteleria.models.entities.DetalleBoleta;
import com.duoc.pasteleria.models.entities.Producto;
import com.duoc.pasteleria.repository.DetalleBoletaRepository;

import lombok.RequiredArgsConstructor;

// CRUD de detalle_boleta. Cada cambio recalcula los totales de la boleta a la que pertenece.
@Service
@RequiredArgsConstructor
public class DetalleBoletaService {

    private final DetalleBoletaRepository detalleRepository;
    private final BoletaService boletaService;
    private final ProductoService productoService;

    // READ (lista). Con boletaId filtra las lineas de una boleta
    @Transactional(readOnly = true)
    public List<DetalleBoletaResponse> listar(Long boletaId) {
        List<DetalleBoleta> detalles = boletaId == null
                ? detalleRepository.findAll()
                : detalleRepository.findByBoletaId(boletaId);
        return detalles.stream().map(DetalleBoletaResponse::desde).toList();
    }

    // READ (cliente): solo los detalles de las boletas del usuario con sesion
    @Transactional(readOnly = true)
    public List<DetalleBoletaResponse> listarMisDetalles(String correo) {
        return detalleRepository.findByBoletaUsuarioCorreoOrderByBoletaIdDescIdAsc(correo)
                .stream().map(DetalleBoletaResponse::desde).toList();
    }

    // READ (uno)
    @Transactional(readOnly = true)
    public DetalleBoletaResponse buscar(Long id) {
        return DetalleBoletaResponse.desde(buscarEntidad(id));
    }

    // CREATE: agrega una linea a una boleta existente
    @Transactional
    public DetalleBoletaResponse crear(DetalleBoletaRequest request) {
        Boleta boleta = boletaService.buscarPorId(request.getBoletaId());
        Producto producto = productoService.buscarPorCodigo(request.getCodigoProducto());

        DetalleBoleta detalle = boletaService.crearDetalle(boleta, producto,
                request.getCantidad(), request.getTamano(), request.getMensaje());
        // se guarda primero el detalle (queda con id) y luego se agrega a la boleta
        detalleRepository.save(detalle);
        boleta.getDetalles().add(detalle);
        // la boleta ya esta gestionada por la transaccion: sus nuevos totales se guardan solos al terminar
        boletaService.recalcularTotales(boleta);
        return DetalleBoletaResponse.desde(detalle);
    }

    // UPDATE: cambia cantidad, tamano y mensaje
    @Transactional
    public DetalleBoletaResponse actualizar(Long id, DetalleBoletaUpdateRequest request) {
        DetalleBoleta detalle = buscarEntidad(id);
        boletaService.aplicarDatos(detalle, request.getCantidad(), request.getTamano(), request.getMensaje());
        boletaService.recalcularTotales(detalle.getBoleta());
        return DetalleBoletaResponse.desde(detalle);
    }

    // DELETE: quita la linea y recalcula la boleta
    @Transactional
    public void eliminar(Long id) {
        DetalleBoleta detalle = buscarEntidad(id);
        Boleta boleta = detalle.getBoleta();
        boleta.getDetalles().remove(detalle);
        // orphanRemoval borra el detalle de la base al quitarlo de la lista
        boletaService.recalcularTotales(boleta);
    }

    private DetalleBoleta buscarEntidad(Long id) {
        return detalleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe el detalle de boleta " + id + "."));
    }
}
