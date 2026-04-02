import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ClienteService } from '../../../Services/cliente-service';
import { Cliente } from '../../../Entidades/Cliente';

@Component({
  selector: 'app-listar-clientes',
  imports: [],
  templateUrl: './listar-clientes.html',
  styleUrls: []
})
export class ListarClientes implements OnInit {

  constructor(private router: Router, private service: ClienteService, private ChangeDetector: ChangeDetectorRef) { }

  cliente: Cliente = new Cliente();
  clientes !: Cliente[];

  ngOnInit(): void {
    this.listarClientes();
  }

  listarClientes() {
    this.service.listar().subscribe(data => {
      this.clientes = data;
      this.ChangeDetector.detectChanges();
    })
  }

  editarButtom(cliente: Cliente) {
    localStorage.setItem('cliente', JSON.stringify(cliente));
    this.router.navigate(['clientes/editar', cliente.idCliente]);
  }

  eliminarButtom(cliente: Cliente) {
    Swal.fire({
      title: "¿Estás seguro de eliminar el cliente ID: " + cliente.idCliente + "?",
      text: "¡No podrás revertir esto!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminar(cliente.idCliente).subscribe(data => {
          Swal.fire({
            title: "Eliminado!",
            text: "Cliente eliminado correctamente",
            icon: "success"
          });
          this.listarClientes();
          this.ChangeDetector.detectChanges();
        });
      } else if (result.dismiss) {
        Swal.fire({
          title: "Cancelado!",
          text: "La eliminación fue cancelada",
          icon: "info"
        });
      }
    });
  }
}
