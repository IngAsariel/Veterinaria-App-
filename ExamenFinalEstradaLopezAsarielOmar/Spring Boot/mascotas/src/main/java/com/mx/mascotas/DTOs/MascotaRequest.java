package com.mx.mascotas.DTOs;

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
public class MascotaRequest {

    @NotBlank(message = "El nombre es obligatorio")
    @Size(min = 1, max = 15, message = "El nombre de la mascota solo puede contener 15 caracteres")
    @Pattern(regexp = "^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ ]+$", message = "El nombre de la mascota solo puede contener caracteres alfabeticos")
    private String nombre;

    @NotBlank(message = "La raza es obligatorio")
    @Size(min = 1, max = 15, message = "La raza de la mascota solo puede contener 15 caracteres")
    @Pattern(regexp = "^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ ]+$", message = "La raza de la mascota solo puede contener caracteres alfabeticos")
    private String raza;

    @NotNull(message = "La edad es obligatoria")
    private Integer edad;

    @NotBlank(message = "La razon de la cita es obligatoria")
    @Size(min = 1, max = 100, message = "La razon de la cita solo puede contener 100 caracteres")
    @Pattern(regexp = "^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ ]+$", message = "La razon de la cita solo puede contener caracteres alfabeticos")
    private String razonCita;

    @NotNull(message = "El id del cliente es obligatorio")
    private Integer clienteId;
    
    @NotNull(message = "El id del responsable es obligatorio")
    private Integer responsableId;

    @NotNull(message = "El id de la veterinaria es obligatoria")
    private Integer veterinariaId;
}
