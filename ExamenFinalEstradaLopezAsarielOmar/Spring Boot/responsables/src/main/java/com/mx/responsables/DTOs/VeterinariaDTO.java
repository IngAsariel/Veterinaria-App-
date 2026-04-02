package com.mx.responsables.DTOs;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@ToString
public class VeterinariaDTO {

    private Integer idVeterinaria;
    private String nombre;
    private String direccion;
    private String telefono;
}
