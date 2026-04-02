package com.mx.responsables.DTOs;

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
public class ResponsableResponse {

    private Integer idResponsable;
    private String nombre;
    private String contacto;
    private VeterinariaDTO veterinaria;
}
