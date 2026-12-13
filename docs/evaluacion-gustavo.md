# Plan de gestión Scrum y cumplimiento DevOps de SIGOT

**Estado:** plan de trabajo. No implica que los componentes descritos estén implementados ni que una ceremonia ya haya ocurrido.

## 1. Criterios de evaluación de Desarrollo de Software II

| Criterio | Peso | Evidencia que debe conservar SIGOT |
|---|---:|---|
| Repositorio en GitHub | 5% | Repositorio, ramas, commits y PR revisables. |
| Imágenes Docker y Docker Compose en Linux o WSL | 20% | Dockerfiles, Compose funcional, logs, estado de contenedores y guía reproducible. Backend y PostgreSQL deben ejecutarse como servicios contenedorizados. |
| GitHub Projects | 5% | Tablero, backlog, sprints, Issues/sub-issues, milestones, labels, responsables y estados actualizados. |
| GitHub Actions CI/CD | 15% | Workflows ejecutándose ante PR y cambios integrados, con resultados y registros consultables. |
| Linter | 10% | Configuración versionada y ejecución automática/local con resultado verificable. |
| Pruebas automáticas | 15% | Pruebas unitarias/integración pertinentes, instrucciones e informes de ejecución. |
| GHCR | 10% | Imagen publicada, etiquetas versionadas y comando reproducible para descargarla. |
| Render | 20% | Servicio desplegado, URL accesible, configuración documentada y comprobación de salud. |

La suma de los criterios es 100%. La evaluación no se considera cumplida por la existencia de archivos vacíos o configuraciones sin ejecutar.

## 2. Gestión del producto y Scrum

### Tablero GitHub Projects

Configurar un tablero vinculado al repositorio SIGOT con estos campos mínimos:
- Status: Backlog, Ready, Sprint Backlog, In Progress, In Review y Done.
- Sprint: sprint al que pertenece el trabajo; no asignar un sprint por inferencia.
- Priority: crítica, alta, media o baja.
- Area: producto, frontend, backend, base de datos, DevOps o documentación.
- Assignees: persona responsable real de la actividad.

Vistas recomendadas: Product Backlog, Sprint actual, tablero por estado y trabajo por responsable. Cada tarjeta debe enlazar a una Issue.

### Issues, épicas y sub-issues

- Crear una épica por cada resultado funcional o técnico amplio.
- Descomponerla en Issues que puedan terminarse y revisarse dentro de un sprint.
- Utilizar sub-issues cuando la función esté disponible en la interfaz de GitHub. Si no, mantener la relación padre-hijo mediante enlaces y checklist, sin presentar Issues independientes como sub-issues reales.
- Cada historia debe incluir contexto, valor esperado y criterios de aceptación verificables.
- Cada tarea técnica debe identificar componente, dependencias y método de comprobación.
- Relacionar los PR con sus Issues mediante Closes #N cuando el cambio complete esa tarea.

### Milestones y labels

Crear un milestone por sprint o entrega, con fechas definidas por el equipo. No inventar fechas ni asignar trabajo a un sprint retrospectivamente.

Reutilizar inicialmente las etiquetas existentes del repositorio (bug, documentation, enhancement, question y otras). Las etiquetas nuevas de área, prioridad o tipo deben acordarse y no duplicar conceptos.

### Roles y responsabilidades

Responsables técnicos de referencia: Jorge (jorgecastillo777) para backend, Nicol (valCodeX-404) para base de datos y Valentina (montanovalentina-cyber) para frontend. Los tres tienen permiso write en el repositorio.

El Product Owner y el Scrum Master deben ser nombrados por el equipo y quedar registrados en el acta de Planning. La administración del repositorio no asigna automáticamente esos roles. El Scrum Master facilita ceremonias y ayuda a eliminar impedimentos; el Product Owner prioriza y acepta trabajo; el equipo estima y desarrolla.

### Ceremonias y evidencias

Guardar actas reales en docs/sprints/:
- Planning: objetivo del sprint, duración, selección de Issues, estimación, capacidad, responsables, riesgos y acuerdos.
- Daily: fecha, participantes, avance respecto al objetivo, bloqueos y acciones con responsables.
- Review: incremento demostrado, Issues terminadas/no terminadas, criterios aceptados, retroalimentación y cambios al backlog.
- Retrospectiva: aspectos positivos, oportunidades de mejora y acciones medibles para el sprint siguiente.

Las plantillas en docs/sprints/plantillas/ son formatos vacíos. No completarlas con nombres, reuniones, asistentes, compromisos ni resultados que no hayan sido confirmados.

## 3. Flujo Git y revisión

1. Trabajar en una rama asociada a una Issue.
2. Mantener main como rama estable; no desarrollar directamente sobre ella.
3. Abrir Pull Request hacia main con resumen, pruebas ejecutadas, evidencia y referencia Closes #N.
4. Solicitar revisión de otra persona distinta del autor.
5. Esperar validaciones CI antes de integrar.
6. Después de integrar, comprobar el resultado y actualizar el estado de la Issue y del Project.

La protección de main (PR obligatorio, comprobaciones requeridas y revisión) debe activarse en la configuración del repositorio. La documentación por sí sola no demuestra que GitHub la esté aplicando.

## 4. Ruta técnica DevOps

### Puerta 1: cerrar decisiones técnicas

Antes de implementar Docker, Actions o Render, el equipo debe aprobar el stack, versiones y herramienta de construcción en la Issue #1 y registrar la decisión en docs/decisiones/. La documentación actual parte de HTML/CSS/JavaScript y Java; Spring Boot/Maven siguen sujetos a aprobación. PostgreSQL es la preferencia expresada por el responsable del proyecto, pero debe registrarse la decisión final del equipo.

### Puerta 2: entorno reproducible

Preparar un Dockerfile para backend y un compose.yaml que levante backend y PostgreSQL, incluya persistencia con volumen, healthcheck, red interna y variables de entorno. Mantener credenciales reales fuera del repositorio y suministrar .env.example con valores ficticios. Documentar arranque, estado, logs, pruebas y apagado en Linux/WSL.

### Puerta 3: calidad automática

Configurar el linter correspondiente al stack aprobado y pruebas unitarias y de integración. GitHub Actions debe ejecutar instalación reproducible, lint, pruebas y build tanto en Pull Requests como en cambios integrados a main. Los pasos deben fallar ante errores y publicar informes cuando aplique.

### Puerta 4: publicación y producción

Publicar en GHCR solo después de aprobar CI, usando etiquetas como latest, versión semántica y SHA de commit. Preparar render.yaml para la arquitectura real. Configurar variables sensibles en Render, nunca en el manifiesto ni en el repositorio. Verificar health check, logs, URL pública y persistencia cuando corresponda.

## 5. Seguridad previa a la visibilidad pública

No cambiar la visibilidad a pública hasta completar una revisión de todas las ramas y del historial Git. Comprobar secretos, tokens, contraseñas, claves privadas, archivos .env, datos personales, documentos de terceros y permisos de uso de imágenes/logos. Si se detecta un secreto, rotarlo; borrar un archivo de la última versión no elimina el secreto del historial.

La auditoría de archivos actuales no sustituye una auditoría histórica completa. La publicación requiere aprobación del propietario después de verificar todos los hallazgos.

## 6. Definition of Ready (DoR)

Una Issue está lista para entrar al sprint cuando tiene objetivo y valor claros, alcance acotado, criterios de aceptación verificables, responsable/área identificados, dependencias conocidas y estimación acordada por el equipo.

## 7. Definition of Done (DoD)

Una actividad se considera terminada cuando cumple sus criterios de aceptación, el código/documentación está revisado mediante PR, lint y pruebas aplicables pasan, no incluye secretos, la documentación necesaria está actualizada, la integración está completada y la evidencia corresponde al resultado real. Para una entrega desplegada, verificar CI, imagen GHCR, servicio Render y health check según aplique.

## 8. Estado inicial verificado y pendientes

En la revisión del 13 de diciembre de 2026, el repositorio era privado; tenía cinco ramas (main, docs/base-analisis-sigot, feature/backend, feature/database y feature/frontend), cuatro Issues iniciales abiertas y ningún PR localizado. main contenía únicamente el README. Los tres responsables técnicos indicados tenían permiso write.

No se confirmó un GitHub Project, milestones, workflow de Actions, Dockerfile, Compose, linter, pruebas automáticas, GHCR ni Render en las ramas revisadas. Estos elementos deben verificarse de nuevo antes de registrar avances.

### Orden propuesto

1. Confirmar Product Owner, Scrum Master, stack y calendario con el equipo.
2. Crear el Project, sus vistas/campos, milestones y asignaciones.
3. Validar el modelo de datos y cerrar decisiones pendientes mediante Issues.
4. Integrar frontend, backend y base de datos mediante PR revisados.
5. Implementar Docker/Compose y verificarlo en Linux/WSL.
6. Añadir lint, pruebas y GitHub Actions.
7. Publicar imagen en GHCR y desplegar en Render.
8. Repetir la verificación y archivar evidencias en cada sprint.
