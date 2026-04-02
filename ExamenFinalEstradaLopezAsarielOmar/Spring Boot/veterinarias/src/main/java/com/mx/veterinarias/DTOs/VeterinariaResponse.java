package com.mx.veterinarias.DTOs;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Setter
@Getter
@ToString
public class VeterinariaResponse {

    private Integer idVeterinaria;
    private String nombre;
    private String direccion;
    private String telefono;

}
