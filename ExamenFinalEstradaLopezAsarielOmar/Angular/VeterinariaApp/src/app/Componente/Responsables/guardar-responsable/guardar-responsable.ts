import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { Responsable } from '../../../Entidades/Responsable';
import { Veterinaria } from '../../../Entidades/Veterinaria';
import { ResponsableService } from '../../../Services/responsable-service';
import { VeterinariaService } from '../../../Services/veterinaria-service';

@Component({
  selector: 'app-guardar-responsable',
  imports: [FormsModule, CommonModule],
  templateUrl: './guardar-responsable.html',
  styleUrls: []
})
export class GuardarResponsable implements OnInit {
  constructor(private router: Router, private service: ResponsableService, private veterinariaService: VeterinariaService) { }

  responsable: Responsable = new Responsable();
  veterinarias: Veterinaria[] = [];

  ngOnInit(): void {
    this.cargarVeterinarias();
  }

  //Aqui obtengo la veterinaria por el Id que esta registrada
  cargarVeterinarias() {
    this.veterinariaService.listar().subscribe(data => {
      this.veterinarias = data;
    });
  }

  validarCampos(): boolean {
    const nombreRegex = /^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ ]+$/;
    if (!this.responsable.nombre || this.responsable.nombre.trim() === '') {
      Swal.fire('Campo requerido', 'El nombre es obligatorio', 'warning');
      return false;
    }
    if (this.responsable.nombre.length > 50) {
      Swal.fire('Error de validación', 'El nombre solo puede contener 50 caracteres', 'warning');
      return false;
    }
    if (!nombreRegex.test(this.responsable.nombre)) {
      Swal.fire('Error de validación', 'El nombre solo puede contener caracteres alfabéticos y espacios', 'warning');
      return false;
    }

    const contactoRegex = /^[0-9]{10}$/;
    if (!this.responsable.contacto || this.responsable.contacto.trim() === '') {
      Swal.fire('Campo requerido', 'El contacto es obligatorio', 'warning');
      return false;
    }
    if (!contactoRegex.test(this.responsable.contacto)) {
      Swal.fire('Error de validación', 'El contacto debe contener exactamente 10 dígitos numéricos', 'warning');
      return false;
    }

    if (!this.responsable.veterinariaId) {
      Swal.fire('Campo requerido', 'Debe seleccionar una veterinaria', 'warning');
      return false;
    }

    return true;
  }

  guardarResponsable() {
    if (!this.validarCampos()) {
      return;
    }

    this.service.guardar(this.responsable).subscribe({
      next: (data) => {
        Swal.fire({
          icon: "success",
          title: "Guardado",
          text: 'Responsable creado correctamente',
          showConfirmButton: false,
          timer: 2600
        });
        this.router.navigate(['responsables/listar']);
      },
      error: (error) => {
        console.error('Error:', error);
        let mensajeError = 'No se pudo guardar el responsable';
        if (error.error && typeof error.error === 'string') {
          mensajeError = error.error;
        } else if (error.error && error.error.message) {
          mensajeError = error.error.message;
        }
        Swal.fire({
          icon: "error",
          title: "Error",
          text: mensajeError,
          showConfirmButton: true
        });
      }
    });
  }
}
