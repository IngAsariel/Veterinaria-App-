import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ResponsableResponse } from '../Entidades/Responsable';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ResponsableService {
  private url = 'http://localhost:9000/API/Responsable';

  constructor(private http: HttpClient) { }

  listar(): Observable<ResponsableResponse[]> {
    return this.http.get<ResponsableResponse[]>(`${this.url}/listar`);
  }

  buscar(id: number): Observable<any> {
    return this.http.get(`${this.url}/${id}`);
  }

  guardar(data: any): Observable<any> {
    return this.http.post(`${this.url}/guardar`, data);
  }

  editar(id: number, data: any): Observable<any> {
    return this.http.put(`${this.url}/${id}`, data);
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}
