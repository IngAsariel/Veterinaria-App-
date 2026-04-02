package com.mx.mascotas.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mx.mascotas.DTOs.MascotaRequest;
import com.mx.mascotas.DTOs.MascotaResponse;
import com.mx.mascotas.Service.MascotaService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;




@RestController
@RequestMapping("/API/Mascotas")
@CrossOrigin
public class MascotaController {

    @Autowired
    private MascotaService service;

    @PostMapping("/guardar")
    public ResponseEntity<?> guardarMascota(@Valid @RequestBody MascotaRequest request) {
        MascotaResponse response = service.createMascota(request);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/listar")
    public ResponseEntity<List<MascotaResponse>> listarMascotas() {
        List<MascotaResponse> responses = service.read();
        if(responses.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(responses);
    }
    
    @PutMapping("/{idMascota}")
    public ResponseEntity<?> editarMascota(@PathVariable Integer idMascota, @Valid @RequestBody MascotaRequest request) {
        MascotaResponse response = service.updateMascota(idMascota, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{idMascota}")
    public ResponseEntity<?> eliminarMascota(@PathVariable Integer idMascota){
        service.deleteMascota(idMascota);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }
}
