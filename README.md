# SIGOT
## Sistema Integral de Gestión para Operadores Turísticos

SIGOT es una plataforma web concebida para apoyar la promoción, organización, operación y administración de servicios turísticos. Su propósito es centralizar la información de destinos, recorridos, prestadores de servicios turísticos (PST), paquetes, cotizaciones y reservas, mediante herramientas diferenciadas para visitantes, turistas, operadores y administradores.

El proyecto tiene un alcance general que puede adaptarse a distintos territorios. **Madrevieja Videles, en el Valle del Cauca, es el primer contexto territorial y operativo de referencia**, pero no limita el diseño de SIGOT a un único destino.

> **Estado del proyecto:** etapa inicial de análisis, diseño y preparación del desarrollo colaborativo. Los prototipos, documentos y modelos preliminares no deben interpretarse como un sistema productivo terminado.

---

## Tabla de contenido

- [1. Propósito y objetivos](#1-propósito-y-objetivos)
- [2. Alcance funcional](#2-alcance-funcional)
- [3. Tipos de usuario y acceso](#3-tipos-de-usuario-y-acceso)
- [4. Reglas de negocio importantes](#4-reglas-de-negocio-importantes)
- [5. Arquitectura y tecnologías](#5-arquitectura-y-tecnologías)
- [6. Organización del repositorio](#6-organización-del-repositorio)
- [7. Estado actual del desarrollo](#7-estado-actual-del-desarrollo)
- [8. Equipo y áreas de trabajo](#8-equipo-y-áreas-de-trabajo)
- [9. Flujo de colaboración con GitHub](#9-flujo-de-colaboración-con-github)
- [10. Seguridad y buenas prácticas](#10-seguridad-y-buenas-prácticas)
- [11. Documentación del proyecto](#11-documentación-del-proyecto)
- [12. Próximos pasos](#12-próximos-pasos)

---

## 1. Propósito y objetivos

### Objetivo general

Diseñar y desarrollar una plataforma web segura, adaptable a dispositivos móviles y administrable que permita a los prestadores turísticos gestionar su oferta, a los turistas consultar servicios y realizar solicitudes, y a los administradores supervisar la información y operación general.

### Objetivos específicos

- Centralizar la información de destinos, recorridos y prestadores turísticos.
- Facilitar la publicación y consulta de paquetes, actividades, alojamientos y ofertas.
- Digitalizar formatos y procesos utilizados por los prestadores.
- Apoyar la elaboración y seguimiento de cotizaciones y solicitudes de reserva.
- Administrar usuarios, roles, permisos y contenidos desde herramientas de gestión.
- Ofrecer información turística y canales de contacto a los visitantes.
- Proporcionar reportes que apoyen el seguimiento y la toma de decisiones.
- Diseñar una solución modular que pueda evolucionar y adaptarse a otros territorios.

---

## 2. Alcance funcional

El alcance general contempla los siguientes módulos:

| N.º | Módulo | Funcionalidad principal |
|---:|---|---|
| 1 | Usuarios y roles | Registro, autenticación, perfiles, roles y permisos. |
| 2 | Destinos turísticos | Administración y consulta de destinos, ubicaciones e información. |
| 3 | Paquetes turísticos | Creación y administración de paquetes y servicios asociados. |
| 4 | Ofertas y promociones | Publicación de promociones, descuentos y vigencias. |
| 5 | Itinerarios | Organización de actividades por días, horarios y orden. |
| 6 | Hoteles y actividades | Catálogo de alojamientos, actividades, tarifas y disponibilidad. |
| 7 | Reservas | Solicitudes, viajeros, estados, seguimiento e historial. |
| 8 | Seguros | Información de coberturas y asociación con servicios o reservas. |
| 9 | Capacitaciones | Programación, participantes y seguimiento. |
| 10 | Reportes | Consultas e informes para apoyar la gestión. |
| 11 | Chatbot | Atención informativa y orientación al visitante. |

### Componentes priorizados para el primer contexto territorial: Madrevieja Videles

**A. Portal turístico público**

- Página de inicio con información del territorio y contenidos destacados.
- Catálogo de recorridos y filtros por temática, dificultad, duración, precio y prestador.
- Detalle de recorridos con descripción, tarifas, servicios incluidos y galería.
- Directorio y perfiles de prestadores turísticos.
- Consulta de calendario, disponibilidad y eventos, según las reglas que se definan.
- Acceso al registro e inicio de sesión.
- Chatbot informativo y enlaces de contacto, incluido WhatsApp.
- Espacios administrables para banners, aliados y patrocinadores.

**B. Gestión de paquetes y cotizaciones**

- Administración de paquetes, alojamientos y actividades.
- Construcción de itinerarios por día y horario.
- Inclusión opcional de seguros.
- Cálculo de valores según cantidades, tarifas, descuentos y condiciones.
- Reglas de descuentos para grupos, colegios, agencias o temporadas.
- Manejo de cotizaciones en COP y USD, con registro de la tasa aplicada cuando corresponda.
- Seguimiento de actividades y responsables.
- Generación de cotizaciones y reportes exportables.

**C. Digitalización de formatos**

- Ficha Técnica de Recorrido **FT-TN-MV-01**, respetando sus secciones.
- Registro de estaciones, matriz de riesgos y lista de alistamiento.
- Portafolio de Servicios **FRM-POR-MV-02**, con sus bloques.
- Carga de fotografías y logotipos con sus respectivas autorizaciones.
- Declaración de veracidad y registro de aceptación.
- Flujo de envío por el PST, revisión administrativa y posterior publicación.
- Exportación de documentos y alertas de vencimiento de documentos aplicables.

Los campos, validaciones y plantillas definitivas deben contrastarse con los formatos institucionales de referencia antes de dar por terminados estos componentes.

### Funcionalidades fuera del alcance de la primera versión

**SIGOT no procesará pagos en línea en esta primera versión.** No se contempla pasarela de pagos ni procesamiento de tarjetas.

Sí se contempla la gestión de cotizaciones y solicitudes de reserva, con estados, seguimiento e historial. El contacto y la coordinación del pago podrán realizarse directamente con el prestador turístico por los canales definidos.

---

## 3. Tipos de usuario y acceso

| Tipo de usuario | Acceso y responsabilidades |
|---|---|
| Visitante | Consulta pública de destinos, recorridos, prestadores, ofertas y chatbot, sin necesidad de crear una cuenta. |
| Turista registrado | Accede a su perfil y puede realizar solicitudes de cotización o reserva y consultar su historial, de acuerdo con las funcionalidades habilitadas. |
| Operador / PST | Administra su perfil y su propia oferta turística; diligencia formatos y gestiona los recursos autorizados. |
| Administrador | Gestiona usuarios y permisos, revisa prestadores y documentos, aprueba contenidos y supervisa la plataforma. |

La autorización debe aplicarse en el backend. Ocultar botones o secciones en el frontend no es suficiente para proteger información o restringir operaciones.

---

## 4. Reglas de negocio importantes

1. El portal público podrá consultarse sin iniciar sesión.
2. Cualquier persona podrá registrarse públicamente **únicamente como turista**.
3. El registro público no permitirá crear cuentas de operador/PST ni de administrador.
4. Las cuentas de operador/PST serán creadas por un administrador autorizado.
5. La creación de cuentas administrativas estará restringida a un procedimiento controlado.
6. Cada PST solo podrá consultar y modificar los recursos que tenga autorizados.
7. Las fichas técnicas y los portafolios enviados por un PST requerirán revisión administrativa antes de publicarse.
8. Las cotizaciones deberán conservar los valores y condiciones utilizados al momento de su emisión.
9. Las solicitudes de reserva y sus cambios de estado deberán mantener trazabilidad.
10. La información histórica importante deberá archivarse o manejarse mediante borrado lógico cuando corresponda; no se eliminará físicamente sin una regla aprobada.
11. No se habilitarán pagos en línea en la primera versión.

---

## 5. Arquitectura y tecnologías

La arquitectura propuesta separa tres responsabilidades:

```text
┌─────────────────────────────────────┐
│       FRONTEND - Interfaz web       │
│          HTML / CSS / JavaScript    │
└──────────────────┬──────────────────┘
                   │ HTTPS / API
                   ▼
┌─────────────────────────────────────┐
│          BACKEND - Java             │
│  API, seguridad y reglas de negocio │
└──────────────────┬──────────────────┘
                   │ Persistencia
                   ▼
┌─────────────────────────────────────┐
│       BASE DE DATOS RELACIONAL      │
│       Motor por seleccionar         │
└─────────────────────────────────────┘
```

### Tecnologías de partida

| Componente | Tecnología / enfoque | Estado |
|---|---|---|
| Interfaz | HTML5, CSS3 y JavaScript | Preferencia tecnológica inicial. |
| Backend | Java | Tecnología prevista por el equipo. |
| Framework backend | Spring Boot | Propuesta pendiente de aprobación. |
| Base de datos | Motor relacional | Motor y versión pendientes de selección. |
| Persistencia | JPA / herramienta equivalente | Pendiente de decisión técnica. |
| Control de versiones | Git y GitHub | Repositorio habilitado. |
| Pruebas | Pruebas unitarias, integración y aceptación | Se definirán por componente. |
| Despliegue | Servicio de alojamiento para aplicación y base de datos | Proveedor pendiente. |

**Importante:** no se ha aprobado todavía el motor de base de datos, la versión de Java, Spring Boot, Maven/Gradle, el proveedor de alojamiento ni la estrategia definitiva de autenticación. No se deben asumir como decisiones cerradas.

---

## 6. Organización del repositorio

La estructura se irá completando a medida que cada componente tenga contenido real.

```text
SIGOT/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   └── pull_request_template.md
├── docs/
│   ├── decisiones/
│   ├── analisis-requerimientos.md
│   ├── arquitectura-propuesta.md
│   ├── modelo-datos-inicial.md
│   └── estructura-repositorio.md
├── frontend/
│   ├── css/
│   ├── js/
│   ├── assets/
│   └── index.html
├── backend/
│   ├── docs/
│   └── README.md
├── database/
│   ├── diagrams/
│   └── README.md
├── tests/
├── .gitignore
├── CONTRIBUTING.md
└── README.md
```

### Responsabilidad de cada área

- **frontend/**: interfaz, estilos, comportamiento del navegador y consumo de la API.
- **backend/**: API, autenticación, autorización, validaciones y reglas de negocio.
- **database/**: modelo de datos, diagramas, scripts y futuras migraciones.
- **docs/**: análisis, decisiones, arquitectura, manuales y documentación funcional.
- **tests/**: pruebas de integración y de los flujos completos.
- **.github/**: plantillas y automatizaciones para organizar la colaboración.

La estructura anterior es orientativa: no significa que todos los módulos estén implementados ni que todas las carpetas deban existir desde el comienzo.

---

## 7. Estado actual del desarrollo

El proyecto se encuentra en preparación y construcción inicial. El trabajo está distribuido en ramas para que pueda avanzar en paralelo.

| Área | Avance preparado | Pendiente |
|---|---|---|
| Documentación | Análisis funcional, arquitectura propuesta, modelo de datos inicial y guía de colaboración. | Validar decisiones y completar especificaciones. |
| Frontend | Prototipo estático inicial del portal, estilos responsive y comportamiento básico de búsqueda/filtro. | Completar pantallas, conectar API e implementar flujos reales. |
| Backend | README del área y borrador inicial de endpoints. | Aprobar stack, crear aplicación Java, implementar API, seguridad y pruebas. |
| Base de datos | README del área y diagrama conceptual preliminar. | Validar relaciones, seleccionar motor y crear esquema/migraciones. |
| Integración | Ramas de trabajo y plantillas de GitHub. | Integrar componentes mediante Pull Requests y pruebas. |

### Ramas de trabajo existentes

- [`main`](https://github.com/ivanandresruiz-ui/SIGOT/tree/main): rama principal.
- [`docs/base-analisis-sigot`](https://github.com/ivanandresruiz-ui/SIGOT/tree/docs/base-analisis-sigot): documentación y análisis inicial.
- [`feature/frontend`](https://github.com/ivanandresruiz-ui/SIGOT/tree/feature/frontend): prototipo inicial del frontend.
- [`feature/backend`](https://github.com/ivanandresruiz-ui/SIGOT/tree/feature/backend): documentación y borrador de API.
- [`feature/database`](https://github.com/ivanandresruiz-ui/SIGOT/tree/feature/database): documentación y modelo conceptual.

Los avances de estas ramas son materiales iniciales de trabajo. **No se debe afirmar que el backend, la base de datos o el sistema completo ya están funcionando.**

---

## 8. Equipo y áreas de trabajo

El desarrollo se organiza en tres áreas técnicas que pueden avanzar en paralelo:

### Frontend
- Construir las interfaces públicas y privadas.
- Mantener una experiencia responsive y accesible.
- Implementar formularios, navegación y validaciones de presentación.
- Integrar las pantallas con los endpoints acordados con backend.

### Backend
- Implementar la API y las reglas de negocio.
- Gestionar autenticación, roles y permisos.
- Validar solicitudes y proteger los recursos de cada PST.
- Coordinar los contratos de datos con frontend y base de datos.

### Base de datos
- Revisar y completar el modelo entidad-relación.
- Definir entidades, atributos, relaciones y restricciones.
- Proponer el motor de base de datos para aprobación del equipo.
- Preparar scripts y migraciones versionadas una vez aprobadas las decisiones.

Las responsabilidades individuales se asignarán en GitHub mediante Issues y responsables. Antes de trabajar sobre contratos compartidos —por ejemplo, nombres de campos, endpoints o relaciones— los integrantes deberán coordinarse.

---

## 9. Flujo de colaboración con GitHub

El repositorio utiliza GitHub para organizar el código, documentar decisiones y revisar los cambios.

### Flujo de trabajo

1. Revisar o crear un **Issue** que describa la tarea.
2. Confirmar el alcance y las dependencias con el equipo.
3. Actualizar la rama base correspondiente.
4. Crear una rama específica para la tarea.
5. Realizar cambios pequeños y enfocados.
6. Ejecutar las pruebas que correspondan.
7. Hacer commits con mensajes descriptivos.
8. Subir la rama al repositorio.
9. Abrir un **Pull Request (PR)** y relacionarlo con el Issue.
10. Atender observaciones y esperar revisión antes de integrar.

### Convención de ramas

- `feature/nombre-funcionalidad`: nuevas funcionalidades.
- `fix/nombre-correccion`: corrección de errores.
- `docs/nombre-documentacion`: documentación.
- `test/nombre-pruebas`: pruebas específicas.

### Convención de commits

Se recomienda utilizar mensajes claros, por ejemplo:

- `feat: agregar formulario de registro de turistas`
- `fix: corregir validación de cotización`
- `docs: actualizar modelo entidad-relación`
- `test: agregar pruebas de permisos`
- `refactor: separar lógica del módulo de recorridos`

### Reglas de integración

- No realizar cambios directamente en `main`.
- Todo cambio destinado a la rama principal debe pasar por Pull Request.
- No integrar código que no haya sido revisado y probado según su alcance.
- No sobrescribir trabajo de otro integrante.
- Mantener sincronizados frontend, backend, base de datos y documentación.
- Consultar [CONTRIBUTING.md](https://github.com/ivanandresruiz-ui/SIGOT/blob/docs/base-analisis-sigot/CONTRIBUTING.md) antes de contribuir.

---

## 10. Seguridad y buenas prácticas

- No subir contraseñas, tokens, claves privadas, credenciales ni archivos `.env`.
- Utilizar variables de entorno para la configuración sensible.
- Mantener un archivo `.env.example` únicamente con nombres de variables y valores ficticios cuando se configure el entorno.
- Aplicar autenticación y autorización en el backend.
- Almacenar contraseñas con algoritmos diseñados para ese propósito, nunca en texto plano.
- Validar los datos recibidos tanto en el frontend como en el backend.
- Controlar el acceso de cada PST a sus propios recursos.
- Validar tipo, tamaño y contenido de archivos cargados.
- Evitar publicar información personal o documentos reales en repositorios y entornos de prueba.
- Mantener trazabilidad de las operaciones administrativas relevantes.
- Incorporar pruebas para las reglas de negocio y los permisos.
- Respetar las autorizaciones de uso de imágenes, logotipos y documentos.
- Aplicar las normas de protección de datos personales que correspondan.

---

## 11. Documentación del proyecto

La documentación técnica y funcional se mantiene en la rama de análisis mientras se prepara su integración al flujo principal.

- [Análisis de requerimientos](https://github.com/ivanandresruiz-ui/SIGOT/blob/docs/base-analisis-sigot/docs/analisis-requerimientos.md)
- [Arquitectura propuesta](https://github.com/ivanandresruiz-ui/SIGOT/blob/docs/base-analisis-sigot/docs/arquitectura-propuesta.md)
- [Modelo de datos inicial](https://github.com/ivanandresruiz-ui/SIGOT/blob/docs/base-analisis-sigot/docs/modelo-datos-inicial.md)
- [Estructura del repositorio](https://github.com/ivanandresruiz-ui/SIGOT/blob/docs/base-analisis-sigot/docs/estructura-repositorio.md)
- [Guía de colaboración](https://github.com/ivanandresruiz-ui/SIGOT/blob/docs/base-analisis-sigot/CONTRIBUTING.md)
- [Borrador inicial de API](https://github.com/ivanandresruiz-ui/SIGOT/blob/feature/backend/backend/docs/api-borrador.md)

Los documentos contienen propuestas y decisiones pendientes identificadas. Antes de implementar una regla o tecnología, se debe consultar su estado y validarla con el equipo.

---

## 12. Próximos pasos

1. Incorporar a los colaboradores y confirmar que aceptaron la invitación al repositorio.
2. Asignar responsables por área y registrar tareas en GitHub Issues.
3. Revisar y aprobar las tecnologías del proyecto.
4. Validar el modelo entidad-relación y las reglas de negocio.
5. Definir los contratos iniciales de la API entre frontend y backend.
6. Completar los prototipos y preparar los entornos de desarrollo.
7. Implementar funcionalidades por módulos, con pruebas y revisión de código.
8. Integrar progresivamente los componentes mediante Pull Requests.
9. Realizar pruebas integrales y preparar el despliegue cuando exista una versión funcional.

---

## Información del repositorio

- **Nombre:** SIGOT
- **Proyecto:** Sistema Integral de Gestión para Operadores Turísticos
- **Repositorio:** [ivanandresruiz-ui/SIGOT](https://github.com/ivanandresruiz-ui/SIGOT)
- **Rama principal:** `main`
- **Idioma de trabajo y documentación:** español
- **Metodología de colaboración:** Git, GitHub Issues y Pull Requests

---

**SIGOT — Tecnología para organizar, fortalecer y promover la gestión turística.**

## Gestión del proyecto y evaluación DevOps

La planificación Scrum, las evidencias de cada sprint y la ruta para cumplir los criterios de Desarrollo de Software II se documentan en [docs/evaluacion-gustavo.md](docs/evaluacion-gustavo.md). Las plantillas de Sprint Planning, Daily, Review y Retrospectiva están en [docs/sprints/plantillas/](docs/sprints/plantillas/).

**Importante:** las plantillas no sustituyen actas reales. Las actas se completan con los asistentes, acuerdos y resultados que efectivamente ocurran. El tablero GitHub Projects, los milestones y las reglas de protección de main deben configurarse y verificarse en GitHub antes de declararlos habilitados.
