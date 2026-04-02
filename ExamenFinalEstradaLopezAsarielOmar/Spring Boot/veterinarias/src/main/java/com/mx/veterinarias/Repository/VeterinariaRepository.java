package com.mx.veterinarias.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mx.veterinarias.Entidad.Veterinaria;

public interface VeterinariaRepository extends JpaRepository<Veterinaria, Integer>{

    public boolean existsByNombreAndIdVeterinariaNot(String nombre, Integer idVeterinaria);

    public boolean existsByDireccionAndIdVeterinariaNot(String direccion, Integer idVeterinaria);

    public boolean existsByNombre(String nombre);

    public boolean existsByDireccion(String direccion);
}
