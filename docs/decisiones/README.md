# Registro de decisiones técnicas de SIGOT

Esta carpeta conserva las decisiones técnicas aprobadas por el equipo. Una alternativa discutida no se considera adoptada hasta que el equipo la valide y la decisión quede registrada aquí.

## Convención

- Usar un archivo por decisión, por ejemplo `ADR-001-stack-tecnologico.md`.
- Registrar estado (`Propuesta`, `Aprobada`, `Rechazada` o `Reemplazada`), fecha real, participantes y responsable de la decisión.
- Incluir contexto, alternativas consideradas, decisión, justificación, consecuencias, impacto en seguridad y criterios de revisión.
- Relacionar cada decisión con las Issues, Pull Requests y documentos afectados.
- No inventar asistentes ni fechas de aprobación. Si una decisión aún no está cerrada, marcarla como propuesta.

## Plantilla

Copiar `plantilla-decision.md` para crear un nuevo registro.

## Decisiones iniciales por documentar

- Stack de frontend, backend y versiones.
- Framework y herramienta de construcción del backend.
- PostgreSQL y estrategia de migraciones.
- Autenticación, autorización y almacenamiento de archivos.
- Estrategia de pruebas y herramientas de lint.
- Arquitectura Docker/Compose y despliegue Render/GHCR.
