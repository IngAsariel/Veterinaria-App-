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
public class ClienteDTO {

    private Integer idCliente;
    private String nombre;
    private String direccion;
    private String contacto;
}
