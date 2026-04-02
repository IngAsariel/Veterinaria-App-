import { Routes } from '@angular/router';
import { ListarVeterinarias } from './Componente/Veterinarias/listar-veterinarias/listar-veterinarias';
import { GuardarVeterinaria } from './Componente/Veterinarias/guardar-veterinaria/guardar-veterinaria';
import { EditarVeterinaria } from './Componente/Veterinarias/editar-veterinaria/editar-veterinaria';
import { ListarClientes } from './Componente/Clientes/listar-clientes/listar-clientes';
import { GuardarCliente } from './Componente/Clientes/guardar-cliente/guardar-cliente';
import { EditarCliente } from './Componente/Clientes/editar-cliente/editar-cliente';
import { ListarResponsables } from './Componente/Responsables/listar-responsables/listar-responsables';
import { GuardarResponsable } from './Componente/Responsables/guardar-responsable/guardar-responsable';
import { EditarResponsable } from './Componente/Responsables/editar-responsable/editar-responsable';
import { ListarMascotas } from './Componente/Mascotas/listar-mascotas/listar-mascotas';
import { GuardarMascota } from './Componente/Mascotas/guardar-mascota/guardar-mascota';
import { EditarMascota } from './Componente/Mascotas/editar-mascota/editar-mascota';

export const routes: Routes = [
    { path: '', redirectTo: 'veterinarias/listar', pathMatch: 'full' },
  
  // Veterinarias
  { path: 'veterinarias/listar', component: ListarVeterinarias },
  { path: 'veterinarias/guardar', component: GuardarVeterinaria },
  { path: 'veterinarias/editar/:id', component: EditarVeterinaria },
  
  // Clientes
  { path: 'clientes/listar', component: ListarClientes },
  { path: 'clientes/guardar', component: GuardarCliente },
  { path: 'clientes/editar/:id', component: EditarCliente },
  
  // Responsables
  { path: 'responsables/listar', component: ListarResponsables },
  { path: 'responsables/guardar', component: GuardarResponsable },
  { path: 'responsables/editar/:id', component: EditarResponsable },
  
  // Mascotas
  { path: 'mascotas/listar', component: ListarMascotas },
  { path: 'mascotas/guardar', component: GuardarMascota },
  { path: 'mascotas/editar/:id', component: EditarMascota }
];
