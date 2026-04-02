package com.mx.responsables.Entity;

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
@Table(name = "RESPONSABLES")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
public class Responsable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_RESPONSABLE", columnDefinition = "NUMBER")
    private Integer idResponsable;

    @Column(name = "NOMBRE", columnDefinition = "NVARCAHR2(50) NOT NULL")
    private String nombre;

    @Column(name = "CONTACTO", columnDefinition = "NVARCAHR2(10) NOT NULL")
    private String contacto;

    @Column(name = "VETERINARIA_ID", columnDefinition = "NUMBER")
    private Integer veterinariaId;

}
