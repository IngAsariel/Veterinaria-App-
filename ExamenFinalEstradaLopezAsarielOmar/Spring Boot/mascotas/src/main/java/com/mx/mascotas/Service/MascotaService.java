package com.mx.mascotas.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.mx.mascotas.DTOs.ClienteDTO;
import com.mx.mascotas.DTOs.MascotaRequest;
import com.mx.mascotas.DTOs.MascotaResponse;
import com.mx.mascotas.DTOs.ResponsableDTO;
import com.mx.mascotas.DTOs.VeterinariaDTO;
import com.mx.mascotas.Entity.Mascota;
import com.mx.mascotas.Exception.BusinessException;
import com.mx.mascotas.Repository.MascotaRepository;

@Service
public class MascotaService {

    @Autowired
    private MascotaRepository repository;

    //---------Metodo para convertir una clase a un DTO---------------
    public MascotaResponse mapToResponse(Mascota mascota, ClienteDTO cliente, ResponsableDTO responsable, VeterinariaDTO veterinaria){
        return MascotaResponse.builder()
            .idMascota(mascota.getIdMascota())
            .nombre(mascota.getNombre())
            .raza(mascota.getRaza())
            .edad(mascota.getEdad())
            .razonCita(mascota.getRazonCita())
            .cliente(cliente)
            .responsable(responsable)
            .veterinaria(veterinaria)
            .build();
    }

    //-----------------------METODOS CRUD-----------------------------
    public MascotaResponse createMascota(MascotaRequest request){
        ClienteDTO cliente = restTemplate.getForObject("http://localhost:8020/API/Cliente/"+request.getClienteId(), ClienteDTO.class);
        if(cliente == null){
            throw new BusinessException("El cliente no se encontro");
        }

        ResponsableDTO responsable = restTemplate.getForObject("http://localhost:8022/API/Responsable/"+request.getResponsableId(), ResponsableDTO.class);
        if(responsable == null){
            throw new BusinessException("El responsable no se encontro");
        }

        VeterinariaDTO veterinaria = restTemplate.getForObject("http://localhost:8021/API/Veterinaria/"+request.getVeterinariaId(), VeterinariaDTO.class);
        if(veterinaria == null){
            throw new BusinessException("La veterinaria no se encontro");
        }

        Mascota mascota = new Mascota();
        mascota.setNombre(request.getNombre());
        mascota.setRaza(request.getRaza());
        mascota.setEdad(request.getEdad());
        mascota.setRazonCita(request.getRazonCita());
        mascota.setClienteId(request.getClienteId());
        mascota.setResponsableId(request.getResponsableId());
        mascota.setVeterinariaId(request.getVeterinariaId());

        Mascota guardar = repository.save(mascota);
        return mapToResponse(guardar, cliente, responsable, veterinaria);
    }

    public List<MascotaResponse> read(){
        return repository.findAll()
            .stream()
            .map(mascota -> {
            ClienteDTO cliente = restTemplate.getForObject(
                "http://localhost:8020/API/Cliente/" + mascota.getClienteId(),
                ClienteDTO.class
            );
            ResponsableDTO responsable = restTemplate.getForObject(
                "http://localhost:8022/API/Responsable/" + mascota.getResponsableId(),
                ResponsableDTO.class
            );
            VeterinariaDTO veterinaria = restTemplate.getForObject(
                "http://localhost:8021/API/Veterinaria/" + mascota.getVeterinariaId(),
                VeterinariaDTO.class
            );
            return mapToResponse(mascota, cliente, responsable, veterinaria);
            })
            .collect(Collectors.toList());
    }

    public MascotaResponse updateMascota(Integer idMascota, MascotaRequest request){
        ClienteDTO cliente = restTemplate.getForObject("http://localhost:8020/API/Cliente/"+request.getClienteId(), ClienteDTO.class);
        
        Mascota encontrado = repository.findById(idMascota)
            .orElseThrow(() -> new BusinessException("La mascota que desea editar no exisate"));
            
        if(cliente == null){
            throw new BusinessException("El cliente no se encontro");
        }

        ResponsableDTO responsable = restTemplate.getForObject("http://localhost:8022/API/Responsable/"+request.getResponsableId(), ResponsableDTO.class);
        if(responsable == null){
            throw new BusinessException("El responsable no se encontro");
        }

        VeterinariaDTO veterinaria = restTemplate.getForObject("http://localhost:8021/API/Veterinaria/"+request.getVeterinariaId(), VeterinariaDTO.class);
        if(veterinaria == null){
            throw new BusinessException("La veterinaria no se encontro");
        }

        encontrado.setNombre(request.getNombre());
        encontrado.setRaza(request.getRaza());
        encontrado.setEdad(request.getEdad());
        encontrado.setRazonCita(request.getRazonCita());
        encontrado.setClienteId(request.getClienteId());
        encontrado.setResponsableId(request.getResponsableId());
        encontrado.setVeterinariaId(request.getVeterinariaId());

        Mascota editado = repository.save(encontrado);
        return mapToResponse(editado, cliente, responsable, veterinaria);

    }

    public void deleteMascota(Integer idMascota){
        if(!repository.existsById(idMascota)){
            throw new BusinessException("La mascota que desea eliminar no existe");
        }
        repository.deleteById(idMascota);
    }

    //---------------------PETICIONES HTTP-----------------------------
    @Autowired
    private RestTemplate restTemplate;

}
