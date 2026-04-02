import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { VeterinariaService } from '../../../Services/veterinaria-service';
import { Veterinaria } from '../../../Entidades/Veterinaria';

@Component({
  selector: 'app-listar-veterinarias',
  imports: [],
  templateUrl: './listar-veterinarias.html',
  styleUrls: []
})
export class ListarVeterinarias implements OnInit {

  constructor(private router: Router, private service: VeterinariaService, private ChangeDetector: ChangeDetectorRef) { }

  veterinaria: Veterinaria = new Veterinaria();
  veterinarias !: Veterinaria[];

  ngOnInit(): void {
    this.listarVeterinarias();
  }

  listarVeterinarias() {
    this.service.listar().subscribe(data => {
      this.veterinarias = data;
      this.ChangeDetector.detectChanges();
    })
  }

  editarButtom(veterinaria: Veterinaria) {
    localStorage.setItem('veterinaria', JSON.stringify(veterinaria));
    this.router.navigate(['veterinarias/editar', veterinaria.idVeterinaria]);
  }

  eliminarButtom(veterinaria: Veterinaria) {
    Swal.fire({
      title: "¿Estás seguro de eliminar la veterinaria ID: " + veterinaria.idVeterinaria + "?",
      text: "¡No podrás revertir esto!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.eliminar(veterinaria.idVeterinaria).subscribe(data => {
          Swal.fire({
            title: "Eliminado!",
            text: "Veterinaria eliminada correctamente",
            icon: "success"
          });
          this.listarVeterinarias();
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