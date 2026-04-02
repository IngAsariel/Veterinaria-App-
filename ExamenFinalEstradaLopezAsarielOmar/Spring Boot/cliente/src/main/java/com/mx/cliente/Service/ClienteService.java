package com.mx.cliente.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mx.cliente.DTOs.ClienteRequest;
import com.mx.cliente.DTOs.ClienteResponse;
import com.mx.cliente.Entity.Cliente;
import com.mx.cliente.Exception.BusinessException;
import com.mx.cliente.Repository.ClienteRepository;

import jakarta.transaction.Transactional;

@Service
public class ClienteService {

    @Autowired
    private ClienteRepository repository;

    //--------Metodo para convertir una entidad a un DTO----------
    @Transactional
    public ClienteResponse mapToResponse(Cliente cliente){
        return ClienteResponse.builder()
            .idCliente(cliente.getIdCliente())
            .nombre(cliente.getNombre())
            .direccion(cliente.getDireccion())
            .contacto(cliente.getContacto())
            .build();
    }

    //---------------------METODOS CRUD---------------------------
    @Transactional
    public ClienteResponse createCliente(ClienteRequest request){
        if(repository.existsByNombre(request.getNombre())){
            throw new BusinessException("El nombre que desea agregar ya existe");
        }
        Cliente cliente = new Cliente();
        cliente.setNombre(request.getNombre());
        cliente.setDireccion(request.getDireccion());
        cliente.setContacto(request.getContacto());

        Cliente guardado = repository.save(cliente);
        return mapToResponse(guardado);
    }

    @Transactional
    public List<ClienteResponse> readCliente(){
        return repository.findAll()
            .stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }

    @Transactional
    public ClienteResponse updateCliente(Integer idCliente, ClienteRequest request){
        Cliente encontrado = repository.findById(idCliente)
            .orElseThrow(() -> new BusinessException("El cliente que desea editar no se encontro por el ID: " + idCliente));
        if(repository.existsByNombreAndIdClienteNot(request.getNombre(), idCliente)){
            throw new BusinessException("El nombre al que desea cambiar ya esta registrado");
        }
        encontrado.setNombre(request.getNombre());
        encontrado.setDireccion(request.getDireccion());
        encontrado.setContacto(request.getContacto());

        Cliente actualizar = repository.save(encontrado);
        return mapToResponse(actualizar);
    }

    @Transactional
    public void delete(Integer idCliente){
        if (!repository.existsById(idCliente)) {
            throw new BusinessException("El cliente que desea eliminar por el ID: " +idCliente+ " no existe");
        }
        repository.deleteById(idCliente);
    }

    //---------------METODO PERSONALIZADO---------------
    @Transactional
    public ClienteResponse findCliente(Integer idCliente){
        Cliente encontrado = repository.findById(idCliente)
            .orElseThrow(() -> new BusinessException("No hay ningun cliente registrado con el ID: " +idCliente));
        return mapToResponse(encontrado);
    }
}
