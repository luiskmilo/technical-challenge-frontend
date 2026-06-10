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
  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.errorMessage = null;
    this.loading = true;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.loading = false;
        // Aquí se manejaría el token recibido
        console.log('Login exitoso', res);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.message;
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
        window.location.href = res.redirectUrl;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.message;
      }
    });
  }
}
