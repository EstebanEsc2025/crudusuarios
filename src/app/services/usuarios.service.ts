import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario.models';
import { environment } from '../../enviroments/enviroments';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  private baseUrl = `${environment.apiBaseUrl}/usuarios`; 
  constructor(private http: HttpClient) { }

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.baseUrl);
  }

  crearUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.baseUrl, usuario);
  }

  actualizarUsuario(id: string, usuario: Usuario): Observable<void> {
    const { _id, ...usuarioSinId } = usuario;
    return this.http.put<void>(`${this.baseUrl}/${id}`, usuarioSinId);
  }

  eliminarUsuario(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
