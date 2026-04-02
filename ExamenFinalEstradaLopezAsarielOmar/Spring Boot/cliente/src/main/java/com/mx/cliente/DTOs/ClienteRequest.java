package com.mx.cliente.DTOs;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
@ToString
public class ClienteRequest {

    @NotBlank(message = "El nombre es obligatorio")
    @Size(min = 1, max = 50, message = "El nombre solo puede contener 50 caracteres alfabeticos")
    @Pattern(regexp = "^[a-zA-zñÑáéíóúÁÉÍÓÚüÜ ]+$", message = "El nombre solo puede contener caracteres alfabeticos y espacios")
    private String nombre;

    @NotBlank(message = "La direccion es obligatoria")
    @Size(min = 1, max = 100, message = "La direccion solo puede contener 100 caracteres")
    @Pattern(regexp = "^[a-zA-zñÑáéíóúÁÉÍÓÚüÜ0-9. ]+$", message = "La direccion solo puede contener caracteres alfabeticos, numericos y espacios")
    private String direccion;

    @NotBlank(message = "El contacto es obligatorio")
    @Pattern(regexp = "^[0-9]{10}$", message = "El contacto solo puede contener caracteres numericos")
    private String contacto;

}
