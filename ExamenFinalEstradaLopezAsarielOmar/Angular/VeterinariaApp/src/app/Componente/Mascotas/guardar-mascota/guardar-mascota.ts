import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { MascotaService } from '../../../Services/mascota-service';
import { ClienteService } from '../../../Services/cliente-service';
import { ResponsableService } from '../../../Services/responsable-service';
import { VeterinariaService } from '../../../Services/veterinaria-service';
import { Cliente } from '../../../Entidades/Cliente';
import { ResponsableResponse } from '../../../Entidades/Responsable';
import { Veterinaria } from '../../../Entidades/Veterinaria';
import { MascotaRequest } from '../../../Entidades/Mascota';

@Component({
  selector: 'app-guardar-mascota',
  imports: [FormsModule, CommonModule],
  templateUrl: './guardar-mascota.html',
  styleUrls: []
})
export class GuardarMascota implements OnInit {
  constructor(
    private router: Router, 
    private service: MascotaService,
    private clienteService: ClienteService,
    private responsableService: ResponsableService,
    private veterinariaService: VeterinariaService
  ) { }

  //Inicializo mi objeto para que me cargue esos datos por defecto
  mascota: MascotaRequest = {
    nombre: '',
    raza: '',
    edad: 0,
    razonCita: '',
    clienteId: 0,
    responsableId: 0,
    veterinariaId: 0
  };
  
  //Aqui llamo a mis entidades 
  clientes: Cliente[] = [];
  responsables: ResponsableResponse[] = [];
  veterinarias: Veterinaria[] = [];

  //Cargo la informacion que deseo mostrar
  ngOnInit(): void {
    this.cargarClientes();
    this.cargarResponsables();
    this.cargarVeterinarias();
  }

  //Aqui cargo los datos de mi Cliente, Responsable y Veterinaria
  cargarClientes() {
    this.clienteService.listar().subscribe(data => {
      this.clientes = data;
    });
  }

  cargarResponsables() {
    this.responsableService.listar().subscribe(data => {
      this.responsables = data;
    });
  }

  cargarVeterinarias() {
    this.veterinariaService.listar().subscribe(data => {
      this.veterinarias = data;
    });
  }

  //Valido todos mis campos, si esta se cumple devuelve un true, si no, devuelve un false;
  validarCampos(): boolean {
    const nombreRegex = /^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ ]+$/;
    
    //Validaciones
    if (!this.mascota.nombre || this.mascota.nombre.trim() === '') {
      Swal.fire('Campo requerido', 'El nombre de la mascota es obligatorio', 'warning');
      return false;
    }
    if (this.mascota.nombre.length > 15) {
      Swal.fire('Error de validación', 'El nombre de la mascota solo puede contener 15 caracteres', 'warning');
      return false;
    }
    if (!nombreRegex.test(this.mascota.nombre)) {
      Swal.fire('Error de validación', 'El nombre de la mascota solo puede contener caracteres alfabéticos', 'warning');
      return false;
    }

    if (!this.mascota.raza || this.mascota.raza.trim() === '') {
      Swal.fire('Campo requerido', 'La raza es obligatoria', 'warning');
      return false;
    }
    if (this.mascota.raza.length > 15) {
      Swal.fire('Error de validación', 'La raza solo puede contener 15 caracteres', 'warning');
      return false;
    }
    if (!nombreRegex.test(this.mascota.raza)) {
      Swal.fire('Error de validación', 'La raza solo puede contener caracteres alfabéticos', 'warning');
      return false;
    }

    if (!this.mascota.edad || this.mascota.edad <= 0) {
      Swal.fire('Campo requerido', 'La edad es obligatoria y debe ser mayor a 0', 'warning');
      return false;
    }

    if (!this.mascota.razonCita || this.mascota.razonCita.trim() === '') {
      Swal.fire('Campo requerido', 'La razón de la cita es obligatoria', 'warning');
      return false;
    }
    if (this.mascota.razonCita.length > 100) {
      Swal.fire('Error de validación', 'La razón de la cita solo puede contener 100 caracteres', 'warning');
      return false;
    }
    if (!nombreRegex.test(this.mascota.razonCita)) {
      Swal.fire('Error de validación', 'La razón de la cita solo puede contener caracteres alfabéticos', 'warning');
      return false;
    }

    if (!this.mascota.clienteId || this.mascota.clienteId === 0) {
      Swal.fire('Campo requerido', 'Debe seleccionar un cliente', 'warning');
      return false;
    }

    if (!this.mascota.responsableId || this.mascota.responsableId === 0) {
      Swal.fire('Campo requerido', 'Debe seleccionar un responsable', 'warning');
      return false;
    }

    if (!this.mascota.veterinariaId || this.mascota.veterinariaId === 0) {
      Swal.fire('Campo requerido', 'Debe seleccionar una veterinaria', 'warning');
      return false;
    }

    return true;
  }

  //Aqui guardo a mi Mascota cuando mis validaciones sean correctas
  guardarMascota() {
    if (!this.validarCampos()) {
      return;
    }

    //Aqui subsribo a mi mascota
    this.service.guardar(this.mascota).subscribe({
      next: (data) => {
        Swal.fire({
          icon: "success",
          title: "Guardado",
          text: 'Mascota creada correctamente',
          showConfirmButton: false,
          timer: 2600
        });
        this.router.navigate(['mascotas/listar']);
      },
      error: (error) => {
        console.error('Error:', error);
        let mensajeError = 'No se pudo guardar la mascota';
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