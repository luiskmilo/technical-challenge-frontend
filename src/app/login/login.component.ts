// Componente de inicio de sesión: formulario con validaciones y soporte SSO
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  loginForm: FormGroup;
  errorMessage: string | null = null;
  loading = false;
  currentLang: string = 'ES';
  showPassword = false;

  onLangChange(event: Event): void {
    this.currentLang = (event.target as HTMLSelectElement).value;
  }

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    // Configuración del formulario con validaciones
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  // Envía credenciales al backend
  //{ "email": "admin@test.com", "password": "admin123" }
  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.errorMessage = null;
    this.loading = true;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.loading = false;
        // Aquí se manejaría el token recibido
        console.log('Login exitoso', res);
        alert("Login exitoso 🎉");
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.message;
        alert("Error al iniciar sesión ❌");
      }
    });
  }

  // Inicia sesión mediante SSO
  onSsoLogin(): void {
    this.errorMessage = null;
    this.loading = true;

    this.authService.ssoLogin().subscribe({
      next: (res) => {
        this.loading = false;
        // Redirige al usuario a la URL proporcionada por el backend
        console.log('Login exitoso', res);
        alert("Login exitoso 🎉");
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.message;
        alert("Error al iniciar sesión ❌");
      }
    });
  }
}
