import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { MascotaRequest } from '../../../Entidades/Mascota';
import { Cliente } from '../../../Entidades/Cliente';
import { ResponsableResponse } from '../../../Entidades/Responsable';
import { Veterinaria } from '../../../Entidades/Veterinaria';
import { MascotaService } from '../../../Services/mascota-service';
import { ClienteService } from '../../../Services/cliente-service';
import { ResponsableService } from '../../../Services/responsable-service';
import { VeterinariaService } from '../../../Services/veterinaria-service';

@Component({
  selector: 'app-editar-mascota',
  imports: [FormsModule, CommonModule],
  templateUrl: './editar-mascota.html',
  styleUrls: []
})
export class EditarMascota implements OnInit {
  constructor(
    private router: Router, 
    private service: MascotaService,
    private clienteService: ClienteService,
    private responsableService: ResponsableService,
    private veterinariaService: VeterinariaService,
    private ChangeDetector: ChangeDetectorRef
  ) { }

  mascota: MascotaRequest = {
    nombre: '',
    raza: '',
    edad: 0,
    razonCita: '',
    clienteId: 0,
    responsableId: 0,
    veterinariaId: 0
  };
  
  idMascota: number = 0;
  clientes: Cliente[] = [];
  responsables: ResponsableResponse[] = [];
  veterinarias: Veterinaria[] = [];

  ngOnInit(): void {
    this.cargarClientes();
    this.cargarResponsables();
    this.cargarVeterinarias();
    this.buscarMascota();
  }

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

  buscarMascota() {
    const mascotaString = localStorage.getItem('mascota');
    if (mascotaString) {
      const temp = JSON.parse(mascotaString);
      this.idMascota = temp.idMascota;
      this.mascota.nombre = temp.nombre;
      this.mascota.raza = temp.raza;
      this.mascota.edad = temp.edad;
      this.mascota.razonCita = temp.razonCita;
      this.mascota.clienteId = temp.cliente?.idCliente;
      this.mascota.responsableId = temp.responsable?.idResponsable;
      this.mascota.veterinariaId = temp.veterinaria?.idVeterinaria;
    }
    
    //Aqui obtengo a todas mis mascotas
    this.service.listar().subscribe(data => {
      //Aqui voy a obtener a la mascota por el ID
      const encontrado = data.find(m => m.idMascota === this.idMascota);
      //Si se encuentra inyectamos los datos encontrados a nuestro objeto mascota
      if (encontrado) {
        this.mascota = {
          nombre: encontrado.nombre,
          raza: encontrado.raza,
          edad: encontrado.edad,
          razonCita: encontrado.razonCita,
          clienteId: encontrado.cliente?.idCliente,
          responsableId: encontrado.responsable?.idResponsable,
          veterinariaId: encontrado.veterinaria?.idVeterinaria
        };
        this.ChangeDetector.detectChanges();
        Swal.fire({
          icon: "success",
          title: "Editar",
          text: 'Información cargada',
          showConfirmButton: false,
          timer: 2600
        });
      }
    });
  }

  validarCampos(): boolean {
    const nombreRegex = /^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ ]+$/;
    
    if (!this.mascota.nombre || this.mascota.nombre.trim() === '') {
      Swal.fire('Campo requerido', 'El nombre de la mascota es obligatorio', 'warning');
      return false;
    }
    if (this.mascota.nombre.length > 15) {
      Swal.fire('Error de validación', 'El nombre solo puede contener 15 caracteres', 'warning');
      return false;
    }
    if (!nombreRegex.test(this.mascota.nombre)) {
      Swal.fire('Error de validación', 'El nombre solo puede contener caracteres alfabéticos', 'warning');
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
      Swal.fire('Error de validación', 'La razón de cita solo puede contener 100 caracteres', 'warning');
      return false;
    }
    if (!nombreRegex.test(this.mascota.razonCita)) {
      Swal.fire('Error de validación', 'La razón de cita solo puede contener caracteres alfabéticos', 'warning');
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

  editarMascota() {
    if (!this.validarCampos()) {
      return;
    }

    this.service.editar(this.idMascota, this.mascota).subscribe({
      next: (data) => {
        Swal.fire({
          icon: "success",
          title: "Editado",
          text: 'Mascota actualizada correctamente',
          showConfirmButton: false,
          timer: 2600
        });
        this.router.navigate(['mascotas/listar']);
      },
      error: (error) => {
        console.error('Error:', error);
        let mensajeError = 'No se pudo editar la mascota';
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
