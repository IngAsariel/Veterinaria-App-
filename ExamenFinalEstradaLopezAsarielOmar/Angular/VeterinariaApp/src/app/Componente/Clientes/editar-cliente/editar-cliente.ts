import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ClienteService } from '../../../Services/cliente-service';
import { Cliente } from '../../../Entidades/Cliente';

@Component({
  selector: 'app-editar-cliente',
  imports: [FormsModule],
  templateUrl: './editar-cliente.html',
  styleUrls: []
})
export class EditarCliente implements OnInit {
  constructor(private router: Router, private service: ClienteService, private ChangeDetector: ChangeDetectorRef) { }

  cliente: Cliente = new Cliente();

  ngOnInit(): void {
    this.buscarCliente();
  }

  buscarCliente() {
    const clienteString = localStorage.getItem('cliente');
    if (clienteString) {
      this.cliente = JSON.parse(clienteString);
    }
    this.service.buscar(this.cliente.idCliente).subscribe(data => {
      this.cliente = data;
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
    if (!this.cliente.nombre || this.cliente.nombre.trim() === '') {
      Swal.fire('Campo requerido', 'El nombre es obligatorio', 'warning');
      return false;
    }
    if (this.cliente.nombre.length > 50) {
      Swal.fire('Error de validación', 'El nombre solo puede contener 50 caracteres', 'warning');
      return false;
    }
    if (!nombreRegex.test(this.cliente.nombre)) {
      Swal.fire('Error de validación', 'El nombre solo puede contener caracteres alfabéticos y espacios', 'warning');
      return false;
    }

    const direccionRegex = /^[a-zA-ZñÑáéíóúÁÉÍÓÚüÜ0-9. ]+$/;
    if (!this.cliente.direccion || this.cliente.direccion.trim() === '') {
      Swal.fire('Campo requerido', 'La dirección es obligatoria', 'warning');
      return false;
    }
    if (this.cliente.direccion.length > 100) {
      Swal.fire('Error de validación', 'La dirección solo puede contener 100 caracteres', 'warning');
      return false;
    }
    if (!direccionRegex.test(this.cliente.direccion)) {
      Swal.fire('Error de validación', 'La dirección solo puede contener caracteres alfabéticos, numéricos, puntos y espacios', 'warning');
      return false;
    }

    const contactoRegex = /^[0-9]{10}$/;
    if (!this.cliente.contacto || this.cliente.contacto.trim() === '') {
      Swal.fire('Campo requerido', 'El contacto es obligatorio', 'warning');
      return false;
    }
    if (!contactoRegex.test(this.cliente.contacto)) {
      Swal.fire('Error de validación', 'El contacto debe contener exactamente 10 dígitos numéricos', 'warning');
      return false;
    }

    return true;
  }

  editarCliente() {
    if (!this.validarCampos()) {
      return;
    }

    this.service.editar(this.cliente.idCliente, this.cliente).subscribe({
      next: (data) => {
        Swal.fire({
          icon: "success",
          title: "Editado",
          text: 'Cliente actualizado correctamente',
          showConfirmButton: false,
          timer: 2600
        });
        this.router.navigate(['clientes/listar']);
      },
      error: (error) => {
        console.error('Error:', error);
        let mensajeError = 'No se pudo editar el cliente';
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