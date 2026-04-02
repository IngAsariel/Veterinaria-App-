package com.mx.responsables.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mx.responsables.Entity.Responsable;

@Repository
public interface ResponsableRepository extends JpaRepository<Responsable, Integer>{

    public boolean existsByNombre(String nombre);

    public boolean existsByNombreAndIdResponsableNot(String nombre, Integer idResponsable);
}
