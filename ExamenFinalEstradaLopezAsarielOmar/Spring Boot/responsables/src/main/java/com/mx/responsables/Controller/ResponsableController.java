package com.mx.responsables.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mx.responsables.DTOs.ResponsableRequest;
import com.mx.responsables.DTOs.ResponsableResponse;
import com.mx.responsables.DTOs.ResponsableSinObjeto;
import com.mx.responsables.Service.ResponsableService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;


@RestController
@RequestMapping("/API/Responsable")
@CrossOrigin
public class ResponsableController {

    @Autowired
    private ResponsableService service;

    @PostMapping("/guardar")
    public ResponseEntity<?> guardarResponsable(@Valid @RequestBody ResponsableRequest request) {
        ResponsableResponse response = service.createResponsable(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/listar")
    public ResponseEntity<List<ResponsableResponse>> listarResponsables() {
        List<ResponsableResponse> responses = service.readResponsable();
        if(responses.isEmpty()){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(responses);
    }
    
    @PutMapping("/{idResponsable}")
    public ResponseEntity<?> actualizarResponsable(@PathVariable Integer idResponsable, @Valid @RequestBody ResponsableRequest request) {
        ResponsableResponse response = service.updateResponsable(idResponsable, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{idResponsable}")
    public ResponseEntity<?> eliminarResponsable(@PathVariable Integer idResponsable){
        service.deleteResponsable(idResponsable);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }

    @GetMapping("/{idResponsable}")
    public ResponseEntity<?> buscarId(@PathVariable Integer idResponsable) {
        ResponsableSinObjeto response = service.findResponsable(idResponsable);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }
    
}
