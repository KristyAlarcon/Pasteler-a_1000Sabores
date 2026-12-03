package com.duoc.pasteleria.models.entities;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

// Tabla 1: boleta (cabecera de la compra). Un usuario tiene muchas boletas.
@Entity
@Table(name = "boleta")
@Getter
@Setter
@NoArgsConstructor
public class Boleta {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    @Column(nullable = false)
    private LocalDateTime fecha;

    @Column(nullable = false, length = 300)
    private String direccion;

    @Column(nullable = false)
    private LocalDate fechaEntrega;

    @Column(nullable = false, length = 20)
    private String metodoPago;

    @Column(nullable = false)
    private int subtotal;

    // porcentaje de descuento que tenia el usuario al momento de comprar (0-100)
    @Column(nullable = false)
    private int porcentajeDescuento;

    @Column(nullable = false)
    private int montoDescuento;

    @Column(nullable = false)
    private int costoEnvio;

    @Column(nullable = false)
    private int total;

    // Una boleta tiene muchos detalles; al borrar la boleta se borran sus detalles
    @OneToMany(mappedBy = "boleta", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<DetalleBoleta> detalles = new ArrayList<>();
}
