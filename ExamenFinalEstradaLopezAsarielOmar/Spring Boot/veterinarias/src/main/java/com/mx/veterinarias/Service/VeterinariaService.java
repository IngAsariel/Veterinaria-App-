package com.mx.veterinarias.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mx.veterinarias.DTOs.VeterinariaRequest;
import com.mx.veterinarias.DTOs.VeterinariaResponse;
import com.mx.veterinarias.Entidad.Veterinaria;
import com.mx.veterinarias.Exception.BusinessException;
import com.mx.veterinarias.Repository.VeterinariaRepository;

import jakarta.transaction.Transactional;

@Service
public class VeterinariaService {

    @Autowired
    private VeterinariaRepository repository;

    //------------Metodo para convertir una entidad a un DTO------------------
    public VeterinariaResponse mapToResponse(Veterinaria veterinaria){
       
        return VeterinariaResponse.builder()
            .idVeterinaria(veterinaria.getIdVeterinaria())
            .nombre(veterinaria.getNombre())
            .direccion(veterinaria.getDireccion())
            .telefono(veterinaria.getTelefono())
            .build();
    }

    //---------------------------Metodos CRUD-----------------------------------
    @Transactional
    public VeterinariaResponse createVeterinaria(VeterinariaRequest request){
        if(repository.existsByNombre(request.getNombre())){
            throw new BusinessException("El nombre de la veterinaria que desea agregar ya existe");
        }
        if(repository.existsByDireccion(request.getDireccion())){
            throw new BusinessException("La direccion ya esta registrada en una de las veterinarias");
        }
        Veterinaria veterinaria = new Veterinaria();
        veterinaria.setNombre(request.getNombre());
        veterinaria.setDireccion(request.getDireccion());
        veterinaria.setTelefono(request.getTelefono());

        Veterinaria create = repository.save(veterinaria);
        return mapToResponse(create);
    }

    @Transactional
    public List<VeterinariaResponse> readVeterinarias(){
        return repository.findAll()
            .stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }

    @Transactional
    public VeterinariaResponse updateVeterinaria(Integer idVeterinaria, VeterinariaRequest request){
        Veterinaria encontrado = repository.findById(idVeterinaria)
            .orElseThrow(() -> new BusinessException("La veterinaria a editar no existe"));
        
        if(repository.existsByNombreAndIdVeterinariaNot(request.getNombre(), idVeterinaria)){
            throw new BusinessException("El nombre al que desea cambiar ya se encuentra registrada");
        }
        if(repository.existsByDireccionAndIdVeterinariaNot(request.getDireccion(), idVeterinaria)){
            throw new BusinessException("La direccion a la que desea cambiar ya se encuentra registrada");
        }
        encontrado.setNombre(request.getNombre());
        encontrado.setDireccion(request.getDireccion());
        encontrado.setTelefono(request.getTelefono());

        Veterinaria editado = repository.save(encontrado);
        return mapToResponse(editado);
    }

    @Transactional
    public void deleteVeterinaria(Integer idVeterinaria){
        if(!repository.existsById(idVeterinaria)){
            throw new BusinessException("La veterinaria a eliminar no existe por el ID: " +idVeterinaria);
        }
        repository.deleteById(idVeterinaria);
    }

    //--------------------------METODO PERSONALIZADO----------------------------
    @Transactional
    public VeterinariaResponse findId(Integer idVeterinaria){
        Veterinaria encontrado = repository.findById(idVeterinaria)
            .orElseThrow(() -> new BusinessException("El veterinario no se encontro por el ID: " +idVeterinaria));
        return mapToResponse(encontrado);
    }
}
