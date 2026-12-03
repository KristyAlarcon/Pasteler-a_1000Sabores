package com.duoc.pasteleria.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.duoc.pasteleria.models.entities.DetalleBoleta;

@Repository
public interface DetalleBoletaRepository extends JpaRepository<DetalleBoleta, Long> {

    List<DetalleBoleta> findByBoletaId(Long boletaId);

    // detalles de las boletas de un usuario (por su correo), la boleta mas nueva primero
    List<DetalleBoleta> findByBoletaUsuarioCorreoOrderByBoletaIdDescIdAsc(String correo);
}
