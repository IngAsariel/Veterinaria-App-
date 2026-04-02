package com.mx.veterinarias.DTOs;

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
@Setter
@Getter
@ToString
public class VeterinariaRequest {

    @NotBlank(message = "El nombre es obligatorio")
    @Size(min = 1, max = 50, message = "El nombre solo puede contener 50 caracteres alfabeticos")
    @Pattern(regexp = "^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ ]+$", message = "El nombre solo puede contener caracteres alfabeticos y espacios")
    private String nombre;

    @NotBlank(message = "La direccion es obligatoria")
    @Size(min = 1, max = 100, message = "La direccion solo puede contener 100 caracteres")
    @Pattern(regexp = "^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ0-9. ]+$", message = "La direccion solo puede contener caracteres alfabeticos, numericos y espacios")
    private String direccion;

    @NotBlank(message = "El teléfono es obligatorio")
    @Pattern(regexp = "^[0-9]{10}$", message = "El telefono solo puede contener caracteres numericos")
    private String telefono;    
}
