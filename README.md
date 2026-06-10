# Technical Challenge Frontend

Aplicación frontend de inicio de sesión con Angular, consumo de API REST y soporte SSO.

## Tecnologías utilizadas

| Tecnología | Versión |
|---|---|
| Angular | ~16.2.12 |
| Angular Material | ~16.2.12 |
| TypeScript | ~5.1.3 |
| Angular CLI | ~16.2.12 |

## Librería HTTP

Se utiliza `HttpClientModule` de `@angular/common/http` para realizar las peticiones POST al backend.

## Endpoints consumidos

| Método | Endpoint | Descripción |
|--------|---|---|
| POST   | `http://localhost:8080/api/auth/login` | Inicio de sesión con email y contraseña |
| GET    | `http://localhost:8080/api/auth/sso` | Inicio de sesión mediante SSO |

### Ejemplo de payload - Login

```json
{
  "email": "admin@test.com",
  "password": "admin123"
}
```
## Comandos para ejecutar la aplicación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
ng serve
```

La aplicación se abrirá en `http://localhost:4200`.
