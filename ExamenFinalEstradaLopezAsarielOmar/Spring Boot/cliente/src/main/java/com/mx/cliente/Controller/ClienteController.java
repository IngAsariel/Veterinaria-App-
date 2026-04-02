package com.mx.cliente.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mx.cliente.DTOs.ClienteRequest;
import com.mx.cliente.DTOs.ClienteResponse;
import com.mx.cliente.Service.ClienteService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;


@RestController
@RequestMapping("/API/Cliente")
@CrossOrigin
public class ClienteController {

    @Autowired
    private ClienteService service;

    @PostMapping("/guardar")
    public ResponseEntity<?> guardarCliente(@Valid @RequestBody ClienteRequest request) {
        ClienteResponse response = service.createCliente(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/listar")
    public ResponseEntity<List<ClienteResponse>> listarCliente() {
        List<ClienteResponse> responses = service.readCliente();
        if (responses.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(responses);
    }
    
    @PutMapping("/{idCliente}")
    public ResponseEntity<?> editarCliente(@PathVariable Integer idCliente, @Valid @RequestBody ClienteRequest request) {
        ClienteResponse response = service.updateCliente(idCliente, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{idCliente}")
    public ResponseEntity<?> eliminarCliente(@PathVariable Integer idCliente){
        service.delete(idCliente);
        return ResponseEntity.status(HttpStatus.ACCEPTED).build();
    }

    @GetMapping("{idCliente}")
    public ResponseEntity<?> buscarId(@PathVariable Integer idCliente) {
        ClienteResponse response = service.findCliente(idCliente);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }
    
}
