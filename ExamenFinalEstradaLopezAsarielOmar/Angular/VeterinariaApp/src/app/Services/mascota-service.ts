import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MascotaRequest, MascotaResponse } from '../Entidades/Mascota';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MascotaService {
  private url = 'http://localhost:9000/API/Mascotas';

  constructor(private http: HttpClient) { }

  listar(): Observable<MascotaResponse[]> {
    return this.http.get<MascotaResponse[]>(`${this.url}/listar`);
  }

  guardar(data: MascotaRequest): Observable<any> {
    return this.http.post(`${this.url}/guardar`, data);
  }

  editar(id: number, data: MascotaRequest): Observable<any> {
    return this.http.put(`${this.url}/${id}`, data);
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
