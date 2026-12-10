# Estructura objetivo del repositorio SIGOT

Este documento define la organización prevista del código. Es una guía de destino, no significa que todos los directorios o componentes ya estén implementados.

## Estructura propuesta

```text
SIGOT/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── docs/
│   ├── analisis-requerimientos.md
│   ├── arquitectura-propuesta.md
│   ├── modelo-datos-inicial.md
│   ├── estructura-repositorio.md
│   └── decisiones/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   └── test/
│   └── README.md
├── frontend/
│   ├── assets/
│   ├── css/
│   ├── js/
│   ├── pages/
│   └── README.md
├── database/
│   ├── migrations/
│   ├── seeds/
│   └── README.md
├── tests/
├── .gitignore
├── .env.example
├── CONTRIBUTING.md
└── README.md
```

## Responsabilidad de cada área

- **docs/**: requisitos, arquitectura, decisiones técnicas, diagramas y manuales.
- **backend/**: aplicación Java, API, seguridad, reglas de negocio y pruebas unitarias del servidor. El framework y la herramienta de construcción se confirmarán antes de generar el proyecto.
- **frontend/**: interfaz web en HTML, CSS y JavaScript, recursos estáticos y comunicación con la API.
- **database/**: migraciones versionadas, datos iniciales no sensibles y documentación de persistencia.
- **tests/**: pruebas de integración, aceptación o recorridos completos que no pertenezcan a una única capa.
- **.github/**: plantillas y automatizaciones de colaboración.

## Reglas de organización

1. Mantener separadas las responsabilidades de interfaz, lógica de negocio y persistencia.
2. Evitar duplicar reglas de negocio en frontend y backend: el backend será la autoridad para validaciones y permisos.
3. Versionar los cambios de estructura de base de datos mediante migraciones; no depender de cambios manuales sin registro.
4. No guardar archivos subidos por usuarios directamente en el repositorio.
5. No incluir credenciales ni archivos `.env`; documentar nombres de variables en `.env.example` con valores ficticios.
6. Mantener un README breve en cada área con instrucciones de ejecución cuando exista código.
7. No crear módulos vacíos solo por completar el árbol: cada carpeta se incorpora cuando la implementación correspondiente comience.

## Decisiones aún abiertas

- Motor de base de datos.
- Versión de Java y framework definitivo.
- Maven o Gradle.
- Estrategia de autenticación y sesiones/tokens.
- Almacenamiento de imágenes y documentos.
- Entorno de despliegue.

La estructura se ajustará cuando estas decisiones sean aprobadas por el equipo.
