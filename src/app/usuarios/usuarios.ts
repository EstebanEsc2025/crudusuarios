import { Component, OnInit } from '@angular/core';
import { UsuariosService } from '../services/usuarios.service';
import { Usuario } from '../models/usuario.models';

@Component({
  selector: 'app-usuarios',
  standalone: false,
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})

export class Usuarios implements OnInit {

  usuarios: Usuario[] = [];
  usuarioActual: Usuario = { nombre: '', correo: '' };

  editando = false;
  idEditando: string | null = null;

  constructor(private usuariosService: UsuariosService) { }

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuariosService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
      },
      error: (err) => {
        console.error('Error al obtener usuarios', err);
      }
    });
  }

  onSubmit(): void {
    if (!this.editando) {
      this.usuariosService.crearUsuario(this.usuarioActual).subscribe({
        next: () => {
          this.resetFormulario();
          this.cargarUsuarios();
        },
        error: (err) => console.error('Error al crear usuario', err)
      });
    } else if (this.idEditando) {
      this.usuariosService.actualizarUsuario(this.idEditando, this.usuarioActual).subscribe({
        next: () => {
          this.resetFormulario();
          this.editando = false;
          this.idEditando = null;
          this.cargarUsuarios();
        },
        error: (err) => console.error('Error al actualizar usuario', err)
      });
    }
  }

  editarUsuario(usuario: Usuario): void {
    this.editando = true;
    this.idEditando = usuario._id || null;
    this.usuarioActual = {
      _id: usuario._id,
      nombre: usuario.nombre,
      correo: usuario.correo
    };
  }

  eliminarUsuario(usuario: Usuario): void {
    if (!usuario._id) return;

    const confirmar = window.confirm(`¿Eliminar a ${usuario.nombre}?`);
    if (!confirmar) return;

    this.usuariosService.eliminarUsuario(usuario._id).subscribe({
      next: () => this.cargarUsuarios(),
      error: (err) => console.error('Error al eliminar usuario', err)
    });
  }

  cancelarEdicion(): void {
    this.editando = false;
    this.idEditando = null;
    this.resetFormulario();
  }

  resetFormulario(): void {
    this.usuarioActual = { nombre: '', correo: '' };
  }
}
