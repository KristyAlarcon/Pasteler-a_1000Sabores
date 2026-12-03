package com.duoc.pasteleria.services;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.duoc.pasteleria.models.dto.BoletaRequest;
import com.duoc.pasteleria.models.dto.BoletaResponse;
import com.duoc.pasteleria.models.dto.ItemBoletaRequest;
import com.duoc.pasteleria.models.entities.Boleta;
import com.duoc.pasteleria.models.entities.DetalleBoleta;
import com.duoc.pasteleria.models.entities.Producto;
import com.duoc.pasteleria.models.entities.Usuario;
import com.duoc.pasteleria.repository.BoletaRepository;
import com.duoc.pasteleria.repository.UsuarioRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BoletaService {

    public static final int COSTO_ENVIO = 3000;

    private final BoletaRepository boletaRepository;
    private final UsuarioRepository usuarioRepository;
    private final ProductoService productoService;

    // Crea la boleta y todos sus detalles en una sola transaccion.
    // Los precios salen de la base de datos y el descuento del usuario: el cliente no puede alterarlos.
    @Transactional
    public BoletaResponse crear(String correoUsuario, BoletaRequest request) {
        Usuario usuario = usuarioRepository.findByCorreo(correoUsuario)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "El usuario de la sesión ya no existe."));

        Boleta boleta = new Boleta();
        boleta.setUsuario(usuario);
        boleta.setFecha(LocalDateTime.now());
        boleta.setDireccion(request.getDireccion().trim());
        boleta.setFechaEntrega(request.getFechaEntrega());
        boleta.setMetodoPago(request.getMetodoPago());
        boleta.setPorcentajeDescuento(usuario.getDescuento());
        boleta.setCostoEnvio(COSTO_ENVIO);

        for (ItemBoletaRequest item : request.getItems()) {
            Producto producto = productoService.buscarPorCodigo(item.getCodigoProducto());
            boleta.getDetalles().add(crearDetalle(boleta, producto, item.getCantidad(), item.getTamano(), item.getMensaje()));
        }

        recalcularTotales(boleta);
        return BoletaResponse.desde(boletaRepository.save(boleta));
    }

    // Arma una linea de boleta (sin guardarla)
    public DetalleBoleta crearDetalle(Boleta boleta, Producto producto, int cantidad, String tamano, String mensaje) {
        DetalleBoleta detalle = new DetalleBoleta();
        detalle.setBoleta(boleta);
        detalle.setProducto(producto);
        detalle.setPrecioUnitario(producto.getPrecio());
        aplicarDatos(detalle, cantidad, tamano, mensaje);
        return detalle;
    }

    // Cambia cantidad/tamano/mensaje de una linea y recalcula su subtotal
    public void aplicarDatos(DetalleBoleta detalle, int cantidad, String tamano, String mensaje) {
        detalle.setCantidad(cantidad);
        detalle.setSubtotal(detalle.getPrecioUnitario() * cantidad);
        detalle.setTamano(limpiar(tamano));
        detalle.setMensaje(limpiar(mensaje));
    }

    // subtotal = suma de los detalles; total = subtotal - descuento + envio
    public void recalcularTotales(Boleta boleta) {
        int subtotal = 0;
        for (DetalleBoleta detalle : boleta.getDetalles()) {
            subtotal += detalle.getSubtotal();
        }
        // redondeo hacia arriba en .5, igual que Math.round del frontend
        int descuento = (int) (((long) subtotal * boleta.getPorcentajeDescuento() + 50) / 100);
        boleta.setSubtotal(subtotal);
        boleta.setMontoDescuento(descuento);
        boleta.setTotal(subtotal - descuento + boleta.getCostoEnvio());
    }

    public Boleta buscarPorId(Long id) {
        return boletaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe la boleta " + id + "."));
    }

    private String limpiar(String texto) {
        if (texto == null || texto.isBlank()) {
            return null;
        }
        return texto.trim();
    }
}
