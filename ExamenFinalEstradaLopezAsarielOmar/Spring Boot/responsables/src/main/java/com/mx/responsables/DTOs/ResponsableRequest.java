package com.mx.responsables.DTOs;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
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
public class ResponsableRequest {

    @NotBlank(message = "El nombre es obligatorio")
    @Size(min = 1, max = 50, message = "El nombre solo puede contener 50 caracteres alfabeticos")
    @Pattern(regexp = "^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ ]+$", message = "El nombre solo puede puede contener caracteres alfabeticos y espacios")
    private String nombre;

    @NotBlank(message = "El contacto es obligatorio")
    @Size(min = 1, max = 10, message = "El contacto solo puede contener 10 digitos")
    @Pattern(regexp = "^[0-9]{10}$", message = "El contacto solo puede contener caracteres numericos")
    private String contacto;

    @NotNull(message = "El Id de la veterinaria es obligatoria")
    private Integer veterinariaId;
}
