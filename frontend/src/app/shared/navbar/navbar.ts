
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  private router = inject(Router);

  cerrarSesion(): void {
    // Eliminar el token JWT del administrador
    sessionStorage.removeItem('menoss_admin_token');

    // Redirigir al inicio de sesión
    this.router.navigateByUrl('/login');
  }
}
