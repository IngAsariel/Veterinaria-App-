package com.mx.veterinarias.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mx.veterinarias.DTOs.VeterinariaRequest;
import com.mx.veterinarias.DTOs.VeterinariaResponse;
import com.mx.veterinarias.Service.VeterinariaService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;


@RestController
@RequestMapping("/API/Veterinaria")
@CrossOrigin
public class VeterinariaController {

    @Autowired
    private VeterinariaService service;

    @PostMapping("/guardar")
    public ResponseEntity<?> guardar(@Valid @RequestBody VeterinariaRequest request) {
       
        VeterinariaResponse response = service.createVeterinaria(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/listar")
    public ResponseEntity<List<VeterinariaResponse>> listar() {
        List<VeterinariaResponse> responses = service.readVeterinarias();
        if(responses.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(responses);
    }

    @PutMapping("/{idVeterinaria}")
    public ResponseEntity<?> editar(@PathVariable Integer idVeterinaria, @Valid @RequestBody VeterinariaRequest request) {
        VeterinariaResponse response = service.updateVeterinaria(idVeterinaria, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{idVeterinaria}")
    public ResponseEntity<?> eliminar(@PathVariable Integer idVeterinaria){
        service.deleteVeterinaria(idVeterinaria);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }

    @GetMapping("/{idVeterinaria}")
    public ResponseEntity<?> buscarId(@PathVariable Integer idVeterinaria) {
        VeterinariaResponse response = service.findId(idVeterinaria);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }
    
}
