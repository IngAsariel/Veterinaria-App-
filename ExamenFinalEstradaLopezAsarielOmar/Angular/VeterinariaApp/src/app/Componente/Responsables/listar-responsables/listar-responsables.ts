import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { ResponsableService } from '../../../Services/responsable-service';
import { ResponsableResponse } from '../../../Entidades/Responsable';

@Component({
  selector: 'app-listar-responsables',
  imports: [CommonModule],
  templateUrl: './listar-responsables.html',
  styleUrls: []
})
export class ListarResponsables implements OnInit {

  constructor(private router: Router, private service: ResponsableService, private ChangeDetector: ChangeDetectorRef) { }

  responsables !: ResponsableResponse[];

  ngOnInit(): void {
    this.listarResponsables();
  }

  listarResponsables() {
    this.service.listar().subscribe(data => {
      this.responsables = data;
      this.ChangeDetector.detectChanges();
    })
  }

  editarButtom(responsable: ResponsableResponse) {
    localStorage.setItem('responsable', JSON.stringify(responsable));
    this.router.navigate(['responsables/editar', responsable.idResponsable]);
  }

  eliminarButtom(responsable: ResponsableResponse) {
    Swal.fire({
      title: "¿Estás seguro de eliminar el responsable ID: " + responsable.idResponsable + "?",
      text: "¡No podrás revertir esto!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminar(responsable.idResponsable).subscribe(data => {
          Swal.fire({
            title: "Eliminado!",
            text: "Responsable eliminado correctamente",
            icon: "success"
          });
          this.listarResponsables();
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
