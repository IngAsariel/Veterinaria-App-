package com.mx.cliente.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mx.cliente.Entity.Cliente;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, Integer>{

    public Boolean existsByNombre(String nombre);

    public Boolean existsByNombreAndIdClienteNot(String nombre, Integer idCliente);
}
