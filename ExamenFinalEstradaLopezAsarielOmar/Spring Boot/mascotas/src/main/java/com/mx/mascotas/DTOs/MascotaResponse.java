package com.mx.mascotas.DTOs;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@ToString
public class MascotaResponse {

    private Integer idMascota;
    private String nombre;
    private String raza;
    private Integer edad;
    private String razonCita;
    private ClienteDTO cliente;
    private ResponsableDTO responsable;
    private VeterinariaDTO veterinaria;
}
