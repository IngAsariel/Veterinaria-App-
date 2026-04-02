package com.mx.mascotas.Entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "MASCOTAS")
@AllArgsConstructor
@NoArgsConstructor
@Setter
@Getter
@ToString
public class Mascota {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_MASCOTA", columnDefinition = "NUMBER")
    private Integer idMascota;

    @Column(name = "NOMBRE", columnDefinition = "NVARCHAR2(15) NOT NULL")
    private String nombre;

    @Column(name = "RAZA", columnDefinition = "NVARCHAR2(15) NOT NULL")
    private String raza;

    @Column(name = "EDAD", columnDefinition = "NUMBER")
    private Integer edad;

    @Column(name = "RAZON_CITA", columnDefinition = "NVARCHAR2(100) NOT NULL")
    private String razonCita;

    @Column(name = "CLIENTE_ID", columnDefinition = "NUMBER")
    private Integer clienteId;

    @Column(name = "RESPONSABLE_ID", columnDefinition = "NUMBER")
    private Integer responsableId;

    @Column(name = "VETERINARIA_ID", columnDefinition = "NUMBER")
    private Integer veterinariaId;
}
