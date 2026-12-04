# Sprint Review — Sprint 5 (Pawify)

## 1. Información general

| Campo                     | Valor                                          |
| :------------------------ | :--------------------------------------------- |
| **Proyecto**              | Pawify — e-commerce de productos para mascotas |
| **Sprint**                | Sprint 5 (último sprint del proyecto)          |
| **Duración**              | 2 semanas                                      |
| **Fecha de revisión**     | Diciembre 2026                                 |
| **Product Owner**         | Gerardo Ladera                                 |
| **Scrum Master**          | Brayan Alquizar Flores                         |
| **Scrum Team**            | Sofia Sarmiento, Franz Chipana, Joar Aranda    |
| **Estado del incremento** | Listo para revisión y entrega al Product Owner |

## 2. Objetivo del Sprint

Cerrar el desarrollo del producto con las funcionalidades finales de administración y experiencia de comprador, validar la calidad del sistema mediante pruebas integrales y de aceptación de usuario, y corregir los bugs detectados antes del lanzamiento.

## 3. Elementos entregados en el Sprint

A continuación se detalla el trabajo realizado durante el Sprint 5:

| #   | Elemento entregado                                                      | Descripción                                                                                                                                                                                          | Estado        |
| :-- | :---------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------ |
| 1   | **Opción en admin para agregar admin**                                  | Nueva funcionalidad en el panel de administración que permite a un administrador existente crear cuentas de administrador adicionales, con validación de duplicados y mensaje de confirmación/error. | ✅ Completado |
| 2   | **Recomendación de productos a través de un chatbot para el comprador** | Implementación de un chatbot en la app del comprador que sugiere productos según la consulta o necesidad del dueño de la mascota.                                                                    | ✅ Completado |
| 3   | **Enlace de la recomendación del chatbot con el detalle del producto**  | Los productos recomendados por el chatbot son clickeables y navegan a la pantalla de detalle del producto seleccionado.                                                                              | ✅ Completado |
| 4   | **Pruebas integrales del sistema**                                      | Ejecución de pruebas de extremo a extremo que cubren los flujos críticos: registro/login, catálogo, carrito, checkout, administración de productos/pedidos y chatbot.                                | ✅ Completado |
| 5   | **Pruebas de aceptación de usuario y corrección de bugs**               | Validación de las Historias de Usuario con usuarios reales y corrección de los defectos encontrados durante dichas pruebas.                                                                          | ✅ Completado |

## 4. Demo presentada al Product Owner

Durante la reunión de revisión se demostró lo siguiente:

1. **Creación de administrador desde el panel de admin**
   - Acceso como administrador existente.
   - Apertura del formulario "Agregar administrador".
   - Registro exitoso de un nuevo administrador con datos válidos.
   - Mensaje de error cuando el usuario ya existe.

2. **Recomendación de productos mediante chatbot**
   - El comprador inicia una conversación con el chatbot desde la app móvil.
   - El chatbot interpreta la necesidad (ej. "comida para perro adulto") y devuelve una lista de productos recomendados.

3. **Navegación desde el chatbot al detalle del producto**
   - Cada producto recomendado muestra un botón/enlace "Ver detalle".
   - Al seleccionarlo, la aplicación abre la pantalla de detalle de ese producto con precio, descripción, imágenes y opción de agregar al carrito.

4. **Pruebas integrales del sistema**
   - Recorrido completo de los flujos críticos del e-commerce sin interrupciones.
   - Validación de integración frontend ↔ backend ↔ base de datos.

5. **Pruebas de aceptación de usuario (UAT) y corrección de bugs**
   - Muestra de los criterios de aceptación validados por usuarios.
   - Listado de bugs encontrados y corregidos antes del cierre del sprint.

## 5. Resultados y métricas

- **Historias de Usuario planificadas para el Sprint 5:** 5
- **Historias de Usuario completadas y aceptadas:** 5 (100 %)
- **Bugs reportados en UAT:** corregidos y verificados antes del cierre del sprint
- **Cobertura de pruebas integrales:** flujos críticos del sistema (100 % de los escenarios principales)

## 6. Retroalimentación de stakeholders

- El Product Owner validó que la opción de agregar administradores cumple con la necesidad de gestión de accesos del panel de admin.
- Los usuarios compradores valoraron positivamente el chatbot como asistente de compra y la posibilidad de ir directo al detalle del producto recomendado.
- Se confirmó que las pruebas integrales y de aceptación redujeron significativamente los defectos en entorno de preproducción.

## 7. Product Backlog actualizado

Al finalizar el Sprint 5, el Product Backlog se encuentra vacío de pendientes críticos: todas las Historias de Usuario prioritarias del proyecto han sido desarrolladas, validadas y aceptadas. Cualquier mejora futura (ej. notificaciones push, pagos con más medios, análisis de ventas) se registrará como nuevo backlog para versiones posteriores.

## 8. Conclusión

El Sprint 5 se cerró con éxito. Se entregó el incremento final de Pawify, pasando las pruebas integrales del sistema y las pruebas de aceptación de usuario, con los bugs corregidos y listo para su lanzamiento al entorno productivo.

---

_Documento elaborado por el Scrum Team de Pawify. Formato: revisión de sprint alineada con Scrum._
