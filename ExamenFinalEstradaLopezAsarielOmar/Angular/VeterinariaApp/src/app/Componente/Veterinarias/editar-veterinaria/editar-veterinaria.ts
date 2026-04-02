import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { VeterinariaService } from '../../../Services/veterinaria-service';
import { Veterinaria } from '../../../Entidades/Veterinaria';

@Component({
  selector: 'app-editar-veterinaria',
  imports: [FormsModule],
  templateUrl: './editar-veterinaria.html',
  styleUrls: []
})
export class EditarVeterinaria implements OnInit {
  constructor(private router: Router, private service: VeterinariaService, private ChangeDetector: ChangeDetectorRef) { }

  veterinaria: Veterinaria = new Veterinaria();

  ngOnInit(): void {
    this.buscarVeterinaria();
  }

  buscarVeterinaria() {
    const veterinariaString = localStorage.getItem('veterinaria');
    if (veterinariaString) {
      this.veterinaria = JSON.parse(veterinariaString);
    }
    this.service.buscar(this.veterinaria.idVeterinaria).subscribe(data => {
      this.veterinaria = data;
      this.ChangeDetector.detectChanges();
      Swal.fire({
        icon: "success",
        title: "Editar",
        text: 'Información cargada',
        showConfirmButton: false,
        timer: 2600
      });
    })
  }

  validarCampos(): boolean {
    const nombreRegex = /^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ ]+$/;
    if (!this.veterinaria.nombre || this.veterinaria.nombre.trim() === '') {
      Swal.fire('Campo requerido', 'El nombre es obligatorio', 'warning');
      return false;
    }
    if (this.veterinaria.nombre.length > 50) {
      Swal.fire('Error de validación', 'El nombre solo puede contener 50 caracteres', 'warning');
      return false;
    }
    if (!nombreRegex.test(this.veterinaria.nombre)) {
      Swal.fire('Error de validación', 'El nombre solo puede contener caracteres alfabéticos y espacios', 'warning');
      return false;
    }

    const direccionRegex = /^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ0-9. ]+$/;
    if (!this.veterinaria.direccion || this.veterinaria.direccion.trim() === '') {
      Swal.fire('Campo requerido', 'La dirección es obligatoria', 'warning');
      return false;
    }
    if (this.veterinaria.direccion.length > 100) {
      Swal.fire('Error de validación', 'La dirección solo puede contener 100 caracteres', 'warning');
      return false;
    }
    if (!direccionRegex.test(this.veterinaria.direccion)) {
      Swal.fire('Error de validación', 'La dirección solo puede contener caracteres alfabéticos, numéricos, puntos y espacios', 'warning');
      return false;
    }

    const telefonoRegex = /^[0-9]{10}$/;
    if (!this.veterinaria.telefono || this.veterinaria.telefono.trim() === '') {
      Swal.fire('Campo requerido', 'El teléfono es obligatorio', 'warning');
      return false;
    }
    if (!telefonoRegex.test(this.veterinaria.telefono)) {
      Swal.fire('Error de validación', 'El teléfono debe contener exactamente 10 dígitos numéricos', 'warning');
      return false;
    }

    return true;
  }

  editarVeterinaria() {
    if (!this.validarCampos()) {
      return;
    }

    this.service.editar(this.veterinaria.idVeterinaria, this.veterinaria).subscribe({
      next: (data) => {
        Swal.fire({
          icon: "success",
          title: "Editado",
          text: 'Veterinaria actualizada correctamente',
          showConfirmButton: false,
          timer: 2600
        });
        this.router.navigate(['veterinarias/listar']);
      },
      error: (error) => {
        console.error('Error:', error);
        let mensajeError = 'No se pudo editar la veterinaria';
        if (error.error && typeof error.error === 'string') {
          mensajeError = error.error;
        } else if (error.error && error.error.message) {
          mensajeError = error.error.message;
        } else if (error.status === 400) {
          mensajeError = 'Datos inválidos. Verifica la información.';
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