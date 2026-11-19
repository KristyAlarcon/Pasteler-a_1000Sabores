package com.duoc.pasteleria.models.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "producto")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Producto {

    @Id
    @Size(max = 10, message = "El código debe tener máximo 10 caracteres.")
    @Column(length = 10)
    private String codigo;

    @NotBlank(message = "El nombre no debe de estar vacío.")
    @Size(max = 100, message = "El nombre debe tener máximo 100 caracteres.")
    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(length = 20)
    private String tipo;

    @NotNull(message = "El precio no debe de estar vacío.")
    @Positive(message = "El precio debe ser mayor a 0.")
    @Column(nullable = false)
    private Integer precio;

    @NotBlank(message = "La descripción no debe de estar vacía.")
    @Size(max = 500, message = "La descripción debe tener máximo 500 caracteres.")
    @Column(nullable = false, length = 500)
    private String descripcion;

    @Column(length = 30)
    private String icono;

    @NotNull(message = "Debes elegir una categoría.")
    @ManyToOne(optional = false)
    @JoinColumn(name = "categoria_id", nullable = false)
    private Categoria categoria;
}
