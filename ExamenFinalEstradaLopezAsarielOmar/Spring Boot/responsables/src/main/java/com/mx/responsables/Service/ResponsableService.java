package com.mx.responsables.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mx.responsables.DTOs.ResponsableRequest;
import com.mx.responsables.DTOs.ResponsableResponse;
import com.mx.responsables.DTOs.ResponsableSinObjeto;
import com.mx.responsables.DTOs.VeterinariaDTO;
import com.mx.responsables.Entity.Responsable;
import com.mx.responsables.Exception.BusinessException;
import com.mx.responsables.FeignConfig.VeterinariaFeignConfig;
import com.mx.responsables.Repository.ResponsableRepository;

import jakarta.transaction.Transactional;

@Service
public class ResponsableService {

    @Autowired
    private ResponsableRepository repository;

    //------------Metodo para convertir una clase a DTO con Objetos Completos---------------
    public ResponsableResponse mapToResponse(Responsable responsable, VeterinariaDTO veterinaria){
        return ResponsableResponse.builder()
            .idResponsable(responsable.getIdResponsable())
            .nombre(responsable.getNombre())
            .contacto(responsable.getContacto())
            .veterinaria(veterinaria)
            .build();
    }

    //------------Metodo para convertir una clase a DTO sin Objetos Completos---------------
    public ResponsableSinObjeto mapToResponseSin(Responsable responsable){
        return ResponsableSinObjeto.builder()
            .idResponsable(responsable.getIdResponsable())
            .nombre(responsable.getNombre())
            .contacto(responsable.getContacto())
            .veterinariaId(responsable.getVeterinariaId())
            .build();
    }

    //------------------------METODOS CRUD----------------------------
    @Transactional
    public ResponsableResponse createResponsable(ResponsableRequest request){
        VeterinariaDTO veterinaria = veterinariaF.getVeterinaria(request.getVeterinariaId());
        if(veterinaria == null){
            throw new BusinessException("La veterinaria no se encontro");
        }
        if(repository.existsByNombre(request.getNombre())){
            throw new BusinessException("El nombre que desea agregar ya esta registrado");
        }
        Responsable responsable = new Responsable();
        responsable.setNombre(request.getNombre());
        responsable.setContacto(request.getContacto());
        responsable.setVeterinariaId(request.getVeterinariaId());

        Responsable guardar = repository.save(responsable);
        return mapToResponse(guardar, veterinaria);
    }

    @Transactional
    public List<ResponsableResponse> readResponsable(){
        return repository.findAll()
            .stream()
            .map(responsable -> {
            VeterinariaDTO veterinaria = veterinariaF.getVeterinaria(responsable.getVeterinariaId());
            return mapToResponse(responsable, veterinaria);
            })
            .collect(Collectors.toList());
    }

    @Transactional
    public ResponsableResponse updateResponsable(Integer idResponsable, ResponsableRequest request){
        Responsable encontrado = repository.findById(idResponsable)
            .orElseThrow(() -> new BusinessException("El Responsable que desea editar no existe"));

        VeterinariaDTO veterinaria = veterinariaF.getVeterinaria(request.getVeterinariaId());
        if(veterinaria == null){
            throw new BusinessException("La veterinaria no se encontro");
        }
        if(repository.existsByNombreAndIdResponsableNot(request.getNombre(), idResponsable)){
            throw new BusinessException("El nombre al que desea cambiar ya se encuentra registrado");
        }
        encontrado.setNombre(request.getNombre());
        encontrado.setContacto(request.getContacto());
        encontrado.setVeterinariaId(request.getVeterinariaId());

        Responsable guardar = repository.save(encontrado);
        return mapToResponse(guardar, veterinaria);
    }

    @Transactional
    public void deleteResponsable(Integer idResponsable){
        if(!repository.existsById(idResponsable)){
            throw new BusinessException("El responsable que desea eliminar no existe");
        }
        repository.deleteById(idResponsable);
    }

    //---------------------METODO PERSONALIZADO-------------------------
    @Transactional
    public ResponsableSinObjeto findResponsable(Integer idResponsable){
        Responsable encontrado = repository.findById(idResponsable)
            .orElseThrow(() -> new BusinessException("El Responsable no se ecnontro por el ID:" +idResponsable));
        return mapToResponseSin(encontrado);
    }

    //--------------------PETICIONES HTTP FOREIGN-----------------------
    @Autowired
    private VeterinariaFeignConfig veterinariaF;
}
