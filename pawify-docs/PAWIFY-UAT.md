# Reporte de Pruebas Integrales, Integración y Aceptación (UAT) - Pawify

**Proyecto:** Pawify (E-commerce de productos para mascotas)  
**Sprint:** Sprint 5 – Culminación de Reclamos, Chatbot (HU21, HU22) y Cierre  
**Fecha de ejecución:** 04/12/2026  
**Entorno de pruebas:** Backend Spring Boot (Java 21) en Docker + Frontend React Native (Expo / TypeScript)  
**Alcance:** HU01 (Creación de Administrador), HU21 (Recomendaciones por Chatbot) y HU22 (Navegación desde el Chatbot al producto).

---

## 1. Resumen Ejecutivo

Se ejecutaron dos suites de pruebas automatizadas complementarias y la validación funcional en el emulador móvil:

- **Pruebas End-to-End (E2E) contra entorno real en Docker (`tests/e2e.test.mjs`):** 4/4 aprobadas (incluyendo autenticación JWT previa mediante `/auth/login`).
- **Pruebas de Integración de capa web en Spring Boot (`ChatbotAndAdminIntegrationTest.java`):** 4/4 aprobadas (JUnit 5 + MockMvc + Mockito).
- **Validación funcional UAT en App Móvil:** Flujo de consulta al chatbot y navegación al detalle del producto verificado correctamente.

---

## 2. Matriz de Pruebas Ejecutadas

### 2.1 Suite End-to-End (E2E) y Chatbot (`tests/e2e.test.mjs`)

| ID | Historia | Caso de Prueba | Endpoint | Resultado Esperado | Resultado Obtenido | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| E2E-01 | HU21 | Consulta válida de recomendación al chatbot con token JWT | `POST /assistant/recommendations` | `200 OK` con recomendaciones del catálogo | `200 OK` con respuesta JSON válida | ✅ Aprobado |
| E2E-02 | HU21 | Rechazo de consulta con mensaje vacío (`@NotBlank`) | `POST /assistant/recommendations` | `400 Bad Request` | `400 Bad Request` | ✅ Aprobado |
| E2E-03 | HU01 | Registro exitoso de nuevo administrador autenticado | `POST /auth/register/admin` | `201 Created` con DTO de respuesta | `201 Created` | ✅ Aprobado |
| E2E-04 | HU01 | Rechazo de registro de administrador con DNI inválido (< 8 dígitos) | `POST /auth/register/admin` | `400 Bad Request` | `400 Bad Request` | ✅ Aprobado |

### 2.2 Suite de Integración de Controladores en Backend (`ChatbotAndAdminIntegrationTest.java`)

| ID | Historia | Método de Prueba | Validación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| INT-01 | HU21 | `deberiaResponderRecomendacionesDelChatbot` | Invoca `CatalogAssistantService.recommend()` y retorna `200 OK` | ✅ Aprobado |
| INT-02 | HU21 | `deberiaRechazarMensajeVacioEnChatbot` | Valida restricción `@NotBlank` en `RecommendationRequest` (`400 Bad Request`) | ✅ Aprobado |
| INT-03 | HU01 | `deberiaRegistrarAdministradorCorrectamente` | Invoca `AuthService.registerAdmin()` y retorna `201 Created` | ✅ Aprobado |
| INT-04 | HU01 | `deberiaRechazarAdminConDniInvalido` | Valida patrón `@Pattern(regexp = "\\d{8}")` en `AdminRegisterRequestDTO` (`400 Bad Request`) | ✅ Aprobado |

### 2.3 Validación de Aceptación del Usuario (UAT - App Móvil)

| ID | Historia | Escenario Probado | Criterio de Aceptación | Estado |
| :--- | :--- | :--- | :--- | :--- |
| UAT-01 | HU21 | Usuario solicita recomendación de comida para perro en el chat | El asistente responde con productos existentes en el catálogo | ✅ Aprobado |
| UAT-02 | HU22 | Usuario selecciona un producto recomendado en el chat | La app navega correctamente a la pantalla de detalle del producto | ✅ Aprobado |
| UAT-03 | HU01 | Administrador crea una nueva cuenta de administrador | El usuario queda registrado y puede autenticarse en el sistema | ✅ Aprobado |

---

## 3. Bugs e Incidencias Detectadas y Resueltas

| ID | Módulo | Descripción del Error | Causa Raíz | Solución Aplicada | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- |
| BUG-01 | Chatbot / Docker | Error `404 Not Found` en `/assistant/recommendations` desde el emulador | Contenedor Docker ejecutaba una compilación anterior del backend sin el endpoint nuevo | Reconstrucción del contenedor con `docker compose up --build -d` | ✅ Resuelto |
| BUG-02 | Seguridad / E2E | Respuesta `401 Unauthorized` al invocar `/assistant/recommendations` y `/auth/register/admin` | Endpoints protegidos por Spring Security con autenticación JWT | Se incorporó flujo de login automático (`POST /auth/login`) y envío de header `Authorization: Bearer` en la suite E2E | ✅ Resuelto |
| BUG-03 | Registro Admin | Respuesta `400 Bad Request` al enviar payload de registro de administrador | Discrepancia en el formato de campos JSON esperados por el backend (`snake_case` vs `camelCase`) | Se ajustó el payload de pruebas a `first_name`, `last_name` y `dni_number` | ✅ Resuelto |

---

## 4. Comandos de Reproducción (Evidencia Técnica)

### Ejecución de Suite E2E (con Docker encendido)
```bash
node --test tests/e2e.test.mjs

```

### Ejecución de Pruebas de Integración en Backend (Spring Boot / Java 21)
```bash
cd pawify-back
.\mvnw.cmd test -Dtest=ChatbotAndAdminIntegrationTest
```

### Evidencia de Suite E2E (Node.js)
![Resultados E2E](../tests/evidencias/e2e-results.png)

### Evidencia de Pruebas de Integración (Spring Boot)
![Resultados Integración](../tests/evidencias/integration-results.png)

### Evidencia Funcional en Emulador (HU21 / HU22)
![Chatbot Pawify](../tests/evidencias/chatbot-app.png)

