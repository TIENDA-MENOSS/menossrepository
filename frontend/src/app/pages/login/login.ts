
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

interface LoginResponse {
  token: string;
  tipo: string;
  expiraEn: number;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private http = inject(HttpClient);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  correo = '';
  password = '';
  error = '';
  cargando = false;

  iniciarSesion(): void {

    if (this.cargando) return;

    this.error = '';
    this.cargando = true;

    this.http.post<LoginResponse>('/api/auth/login', {
      correo: this.correo,
      password: this.password
    }).subscribe({

      next: (respuesta) => {

        if (!respuesta.token) {
          this.error = 'El servidor no devolvió un token.';
          this.cargando = false;
          this.cdr.detectChanges();
          return;
        }

        // Guardar el token JWT de la sesión
        sessionStorage.setItem(
          'menoss_admin_token',
          respuesta.token
        );

        this.password = '';
        this.cargando = false;

        this.cdr.detectChanges();

        // Redirigir al inicio
        this.router.navigateByUrl('/');
      },

      error: (err: HttpErrorResponse) => {

        if (err.status === 401) {
          this.error = 'Correo o contraseña incorrectos.';
        } else if (err.status === 403) {
          this.error = 'No tienes autorización para acceder.';
        } else {
          this.error = 'No se pudo completar el inicio de sesión.';
        }

        this.password = '';
        this.cargando = false;

        // Actualizar la interfaz
        this.cdr.detectChanges();
      }
    });
  }
}
