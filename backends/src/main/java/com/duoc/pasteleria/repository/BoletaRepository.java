package com.duoc.pasteleria.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.duoc.pasteleria.models.entities.Boleta;

@Repository
public interface BoletaRepository extends JpaRepository<Boleta, Long> {
}
