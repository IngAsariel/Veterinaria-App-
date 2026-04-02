import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { MascotaResponse } from '../../../Entidades/Mascota';
import { MascotaService } from '../../../Services/mascota-service';

@Component({
  selector: 'app-listar-mascotas',
  imports: [CommonModule],
  templateUrl: './listar-mascotas.html',
  styleUrls: []
})
export class ListarMascotas implements OnInit {

  constructor(private router: Router, private service: MascotaService, private ChangeDetector: ChangeDetectorRef) { }

  mascotas !: MascotaResponse[];

  ngOnInit(): void {
    this.listarMascotas();
  }

  listarMascotas() {
    this.service.listar().subscribe(data => {
      this.mascotas = data;
      this.ChangeDetector.detectChanges();
    })
  }

  editarButtom(mascota: MascotaResponse) {
    localStorage.setItem('mascota', JSON.stringify(mascota));
    this.router.navigate(['mascotas/editar', mascota.idMascota]);
  }

  eliminarButtom(mascota: MascotaResponse) {
    Swal.fire({
      title: "¿Estás seguro de eliminar la mascota ID: " + mascota.idMascota + "?",
      text: "¡No podrás revertir esto!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminar(mascota.idMascota).subscribe(data => {
          Swal.fire({
            title: "Eliminado!",
            text: "Mascota eliminada correctamente",
            icon: "success"
          });
          this.listarMascotas();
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