import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { ResponsableService } from '../../../Services/responsable-service';
import { VeterinariaService } from '../../../Services/veterinaria-service';
import { Responsable } from '../../../Entidades/Responsable';
import { Veterinaria } from '../../../Entidades/Veterinaria';

@Component({
  selector: 'app-editar-responsable',
  imports: [FormsModule, CommonModule],
  templateUrl: './editar-responsable.html',
  styleUrls: []
})
export class EditarResponsable implements OnInit {
  constructor(private router: Router, private service: ResponsableService, private veterinariaService: VeterinariaService, private ChangeDetector: ChangeDetectorRef) { }

  responsable: Responsable = new Responsable();
  veterinarias: Veterinaria[] = [];

  //Cargo los datos que voy a obtener
  ngOnInit(): void {
    this.cargarVeterinarias();
    this.buscarResponsable();
  }

  //Cargo los datos de mi veterinaria
  cargarVeterinarias() {
    this.veterinariaService.listar().subscribe(data => {
      this.veterinarias = data;
    });
  }

  //Busco el Responsable actual, si lo encuentra carga la informacion temporal que ya tengo en mi Listar
  buscarResponsable() {
    const responsableString = localStorage.getItem('responsable');
    //Si existen datos guardados convierto mi objeto a JSON
    if (responsableString) {
      const temp = JSON.parse(responsableString);
      this.responsable.idResponsable = temp.idResponsable;
      this.responsable.nombre = temp.nombre;
      this.responsable.contacto = temp.contacto;
      this.responsable.veterinariaId = temp.veterinaria?.idVeterinaria;
    }
    //Aqui realizo una peticion a mi backend para recibir mis datos actualizados
    this.service.buscar(this.responsable.idResponsable).subscribe(data => {
      //Aqui remplazo el objeto con los datos actualizados
      this.responsable = data;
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

  editarResponsable() {
    if (!this.validarCampos()) {
      return;
    }

    this.service.editar(this.responsable.idResponsable, this.responsable).subscribe({
      next: (data) => {
        Swal.fire({
          icon: "success",
          title: "Editado",
          text: 'Responsable actualizado correctamente',
          showConfirmButton: false,
          timer: 2600
        });
        this.router.navigate(['responsables/listar']);
      },
      error: (error) => {
        console.error('Error:', error);
        let mensajeError = 'No se pudo editar el responsable';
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
