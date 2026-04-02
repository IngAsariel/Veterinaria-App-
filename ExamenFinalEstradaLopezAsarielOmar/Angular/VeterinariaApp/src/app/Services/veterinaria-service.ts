// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';
// import { Veterinaria } from '../Entidades/Veterinaria';

// @Injectable({
//   providedIn: 'root',
// })
// export class VeterinariaService {
//   private url = 'http://localhost:8021/API/Veterinaria';

//   constructor(private http: HttpClient) { }

//   listar(): Observable<Veterinaria[]> {
//     return this.http.get<Veterinaria[]>(`${this.url}/listar`);
//   }

//   buscar(id: number): Observable<Veterinaria> {
//     return this.http.get<Veterinaria>(`${this.url}/${id}`);
//   }

//   guardar(data: any): Observable<any> {
//     return this.http.post(`${this.url}/guardar`, data);
//   }

//   editar(id: number, data: any): Observable<any> {
//     return this.http.put(`${this.url}/${id}`, data);
//   }

//   eliminar(id: number): Observable<any> {
//     return this.http.delete(`${this.url}/${id}`);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Veterinaria } from '../Entidades/Veterinaria';

@Injectable({
  providedIn: 'root'
})
export class VeterinariaService {
  private url = 'http://localhost:9000/API/Veterinaria';

  constructor(private http: HttpClient) { 
    console.log('🔧 Servicio VeterinariaService inicializado');
    console.log('📡 URL del backend:', this.url);
  }

  listar(): Observable<Veterinaria[]> {
    console.log('📡 Haciendo petición GET a:', `${this.url}/listar`);
    return this.http.get<Veterinaria[]>(`${this.url}/listar`);
  }

  buscar(id: number): Observable<Veterinaria> {
    console.log('📡 Haciendo petición GET a:', `${this.url}/${id}`);
    return this.http.get<Veterinaria>(`${this.url}/${id}`);
  }

  guardar(data: any): Observable<any> {
    console.log('📡 Haciendo petición POST a:', `${this.url}/guardar`, data);
    return this.http.post(`${this.url}/guardar`, data);
  }

  editar(id: number, data: any): Observable<any> {
    console.log('📡 Haciendo petición PUT a:', `${this.url}/${id}`, data);
    return this.http.put(`${this.url}/${id}`, data);
  }

  eliminar(id: number): Observable<any> {
    console.log('📡 Haciendo petición DELETE a:', `${this.url}/${id}`);
    return this.http.delete(`${this.url}/${id}`);
  }
}
