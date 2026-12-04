# Sprint Retrospective Final — Proyecto Pawify

## 1. Información general

| Campo                          | Valor                                                                                                                       |
| :----------------------------- | :-------------------------------------------------------------------------------------------------------------------------- |
| **Proyecto**                   | Pawify — e-commerce de productos para mascotas                                                                              |
| **Reunión**                    | Retrospectiva final del proyecto (post Sprint 5)                                                                            |
| **Duración**                   | 1 hora                                                                                                                      |
| **Fecha**                      | Diciembre 2026                                                                                                              |
| **Facilitador (Scrum Master)** | Brayan Alquizar Flores                                                                                                      |
| **Product Owner**              | Gerardo Ladera                                                                                                              |
| **Scrum Team**                 | Sofia Sarmiento, Franz Chipana, Joar Aranda                                                                                     |
| **Objetivo**                   | Reflexionar sobre todo el proyecto, celebrar logros, identificar mejoras y cerrar el ciclo de desarrollo de forma ordenada. |

## 2. Propósito de la retrospectiva final

Esta retrospectiva marca el cierre del proyecto Pawify bajo el marco Scrum. Su objetivo no es solo evaluar el último sprint, sino revisar el recorrido completo del producto: desde la planificación y el backlog hasta la entrega del incremento final, incluyendo el panel de administración, el catálogo, el carrito, el checkout, el chatbot de recomendaciones y las pruebas de calidad.

## 3. ¿Qué salió bien? (Keep doing)

- **Trabajo en equipo y comunicación:** El Scrum Team se mantuvo autoorganizado y colaborativo a lo largo de todos los sprints. Las dailies permitieron detectar impedimentos a tiempo.
- **Cumplimiento de los sprints:** Se entregaron los incrementos comprometidos en cada iteración, incluyendo las funcionalidades finales del Sprint 5.
- **Funcionalidad de agregar administrador:** La opción en el panel de admin para crear nuevos administradores se implementó y validó según los criterios de aceptación.
- **Chatbot de recomendaciones:** La experiencia de compra del comprador mejoró notablemente con el asistente de chatbot, y el enlace directo al detalle del producto fue muy bien recibido.
- **Pruebas de calidad:** Las pruebas integrales del sistema y las pruebas de aceptación de usuario (UAT) permitieron encontrar y corregir bugs antes del lanzamiento, elevando la estabilidad del producto.
- **Documentación del producto:** Se mantuvieron actualizados los documentos de Historias de Usuario, Product Backlog y diseño técnico, lo que facilitó la trazabilidad del trabajo.

## 4. ¿Qué no salió bien? (Improve / Stop doing)

- **Estimaciones iniciales:** Algunas historias de usuario se estimaron con menor esfuerzo del que finalmente requirieron, generando presión al final de ciertos sprints.
- **Gestión de impedimentos:** En algunas ocasiones los impedimentos técnicos no se comunicaron con la anticipación deseada al Scrum Master, lo que retrasó su resolución.
- **Pruebas automatizadas:** La cobertura de pruebas unitarias y de integración automatizadas fue limitada; gran parte de la validación fue manual.
- **Entorno de preproducción:** Hubo dificultades puntuales para replicar el entorno productivo en pruebas, lo que dificultó reproducir algunos bugs de los usuarios.

## 5. ¿Qué podemos empezar a hacer? (Start doing)

- Incluir una sesión de refinamiento y estimación más rigurosa al inicio de cada sprint (planning poker o similar).
- Definir un "Definition of Done" más estricto que incluya pruebas automatizadas básicas antes de marcar una historia como terminada.
- Reportar impedimentos tan pronto como surjan, no esperar a la daily o al final del sprint.
- Establecer un entorno de preproducción estable desde los primeros sprints para pruebas de integración más realistas.
- Automatizar al menos los flujos críticos (login, checkout, creación de administrador) para reducir el esfuerzo de regresión en futuras versiones.

## 6. Lecciones aprendidas del proyecto

1. **Validar con el usuario temprano:** Las pruebas de aceptación de usuario revelaron ajustes importantes en la experiencia de compra; hacerlo antes del cierre del proyecto redujo el costo de cambio.
2. **El chatbot aporta valor real:** La recomendación de productos vinculada al detalle del producto fue una de las funcionalidades más valoradas por los compradores.
3. **Administración de accesos:** Permitir que un administrador agregue otros administradores simplificó la gobernanza del panel de control sin depender de scripts de base de datos.
4. **Calidad como responsabilidad del equipo:** Las pruebas integrales y de aceptación funcionaron mejor cuando todo el equipo participó, no solo un rol de QA.
5. **Documentación viva:** Mantener actualizados el Product Backlog y las Historias de Usuario ayudó al equipo a mantenerse alineado con la visión del Product Owner.

## 7. Acciones de mejora para proyectos futuros

| Acción                                               | Responsable                             | Prioridad |
| :--------------------------------------------------- | :-------------------------------------- | :-------- |
| Definir Definition of Done con pruebas automatizadas | Scrum Team                              | Alta      |
| Refinamiento y estimación rigurosa en el planning    | Product Owner + Scrum Team              | Alta      |
| Reportar impedimentos inmediatamente al Scrum Master | Todo el equipo                          | Alta      |
| Entorno de preproducción estable desde el Sprint 1   | Scrum Team (Gerardo Paz)                | Media     |
| Automatizar flujos críticos de regresión             | Scrum Team (Deyvi Gomez, Monica Chambi) | Media     |

## 8. Cierre del proyecto

Pawify ha completado su ciclo de desarrollo bajo Scrum. El producto entrega:

- Panel de administración con gestión de productos, categorías, marcas, pedidos, reclamos y creación de administradores.
- App móvil para compradores con registro, login, catálogo, filtros, carrito, checkout, historial de pedidos y perfil.
- Chatbot de recomendación de productos vinculado al detalle del producto.
- Sistema validado mediante pruebas integrales del sistema y pruebas de aceptación de usuario, con bugs corregidos.

El Scrum Team agradece al Product Owner y a los stakeholders por su confianza y colaboración durante todo el proyecto.

---

_Documento elaborado en la retrospectiva final del proyecto Pawify. Scrum Master: Brayan Alquizar Flores._
