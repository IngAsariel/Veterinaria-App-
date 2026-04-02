package com.mx.responsables.FeignConfig;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.mx.responsables.DTOs.VeterinariaDTO;

@FeignClient(name = "veterinarias", url = "http://localhost:8021/API/Veterinaria")
public interface VeterinariaFeignConfig {

    @GetMapping("/{idVeterinaria}")
    public VeterinariaDTO getVeterinaria(@PathVariable Integer idVeterinaria);
}
