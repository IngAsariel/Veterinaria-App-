package com.mx.mascotas.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mx.mascotas.Entity.Mascota;

@Repository
public interface MascotaRepository extends JpaRepository<Mascota, Integer>{

}
