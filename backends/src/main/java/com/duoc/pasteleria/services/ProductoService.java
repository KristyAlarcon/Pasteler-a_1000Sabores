package com.duoc.pasteleria.services;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.duoc.pasteleria.models.entities.Producto;
import com.duoc.pasteleria.repository.ProductoRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaService categoriaService;

    public List<Producto> listar(Long categoriaId) {
        if (categoriaId == null) {
            return productoRepository.findAll();
        }
        return productoRepository.findByCategoriaId(categoriaId);
    }

    public Producto buscarPorCodigo(String codigo) {
        return productoRepository.findById(codigo.trim().toUpperCase())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No existe el producto " + codigo + "."));
    }

    public Producto crear(Producto producto) {
        if (producto.getCodigo() == null || producto.getCodigo().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "El código no debe de estar vacío.");
        }
        producto.setCodigo(producto.getCodigo().trim().toUpperCase());
        if (productoRepository.existsById(producto.getCodigo())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe un producto con ese código.");
        }
        producto.setCategoria(categoriaService.buscarPorId(producto.getCategoria().getId()));
        return productoRepository.save(producto);
    }

    public Producto actualizar(String codigo, Producto datos) {
        Producto producto = buscarPorCodigo(codigo);
        producto.setNombre(datos.getNombre());
        producto.setTipo(datos.getTipo());
        producto.setPrecio(datos.getPrecio());
        producto.setDescripcion(datos.getDescripcion());
        producto.setIcono(datos.getIcono());
        producto.setCategoria(categoriaService.buscarPorId(datos.getCategoria().getId()));
        return productoRepository.save(producto);
    }

    public void eliminar(String codigo) {
        productoRepository.delete(buscarPorCodigo(codigo));
    }
}
