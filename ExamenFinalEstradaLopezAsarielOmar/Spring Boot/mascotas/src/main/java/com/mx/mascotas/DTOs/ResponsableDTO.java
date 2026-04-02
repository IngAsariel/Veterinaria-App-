package com.mx.mascotas.DTOs;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
public class ResponsableDTO {

    private Integer idResponsable;
    private String nombre;
    private String contacto;
    private Integer veterinariaId;
}
