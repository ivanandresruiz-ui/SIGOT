# Guía de colaboración de SIGOT

Esta guía define cómo trabajaremos en el repositorio para evitar sobrescribir cambios y mantener una versión estable del sistema.

## 1. Ramas

- `main`: versión estable e integrada. No se trabaja directamente sobre ella.
- `docs/base-analisis-sigot`: rama temporal de análisis y documentación inicial.
- `feature/*`: nuevas funcionalidades o módulos.
- `fix/*`: correcciones de errores.
- `test/*`: incorporación o ajuste de pruebas cuando no forme parte de una funcionalidad.

Ejemplos:
- `feature/registro-turistas`
- `feature/gestion-usuarios`
- `feature/catalogo-recorridos`
- `fix/calculo-cotizacion`
- `docs/actualizar-arquitectura`

Las ramas de trabajo deben crearse desde la versión actualizada de `main`, salvo que la tarea dependa explícitamente de cambios que todavía estén en otra rama. En ese caso, se debe indicar esa dependencia en la tarea y en el Pull Request.

## 2. Flujo obligatorio de trabajo

1. Registrar la tarea como Issue o elemento del tablero.
2. Actualizar la rama local `main`.
3. Crear una rama para la tarea.
4. Desarrollar únicamente el alcance acordado.
5. Ejecutar las pruebas pertinentes.
6. Guardar cambios en commits pequeños y descriptivos.
7. Publicar la rama y abrir un Pull Request hacia `main`.
8. Atender observaciones y corregir lo necesario.
9. Integrar únicamente después de revisión y validación.

## 3. Convención de commits

Usar mensajes breves, en español o inglés, que indiquen la intención:

- `feat: agregar registro público de turistas`
- `fix: corregir validación de correo`
- `docs: actualizar modelo de datos`
- `test: agregar pruebas de cotizaciones`
- `refactor: separar servicio de usuarios`
- `chore: configurar estructura inicial`

## 4. Pull Requests

Todo cambio destinado a `main` debe entrar mediante Pull Request. El PR debe explicar:

- Qué problema resuelve o qué necesidad cubre.
- Qué cambios incorpora.
- Cómo se probó.
- Qué Issue atiende.
- Si requiere cambios de configuración, base de datos o documentación.

No integrar cambios que contengan secretos, contraseñas, tokens, archivos locales, datos personales reales o dependencias innecesarias.

## 5. Coordinación entre módulos

Antes de modificar contratos compartidos (entidades, endpoints, nombres de campos, autenticación o estructura de carpetas), coordinarlo con el equipo. Mantener sincronizados frontend, backend, base de datos y documentación.

Evitar que dos ramas modifiquen simultáneamente los mismos archivos sin coordinación. Si una funcionalidad depende de otra, registrar la dependencia en su Issue.

## 6. Seguridad y calidad

- Nunca subir archivos `.env`, claves privadas, tokens ni credenciales.
- Usar variables de entorno y mantener un archivo `.env.example` sin valores secretos cuando se configure el entorno.
- Validar datos tanto en frontend como en backend.
- Añadir pruebas para reglas de negocio y casos importantes.
- No borrar físicamente información histórica sin una regla aprobada.
- No considerar terminada una tarea solo porque compila: comprobar su comportamiento.

## 7. Estado de las tareas

El tablero utilizará estos estados:

- **Pendiente:** aún no iniciada.
- **En progreso:** desarrollo activo.
- **En revisión:** Pull Request abierto o esperando validación.
- **Terminado:** cambio integrado y verificado.

Esta guía podrá evolucionar cuando el equipo confirme las tecnologías, herramientas de pruebas y reglas definitivas del proyecto.
