# Arquitectura propuesta de SIGOT

**Estado:** propuesta técnica inicial, pendiente de validación.

## 1. Principios

- Separar presentación, lógica de negocio y persistencia.
- Mantener una API documentada entre frontend y backend.
- Aplicar autenticación y autorización en el servidor.
- Modelar los datos de forma relacional y preservar trazabilidad.
- Evitar acoplar la lógica del negocio a una única región; Madrevieja Videles será un contexto inicial configurable.
- Construir por módulos verticales y probar cada flujo antes de ampliar el sistema.

## 2. Tecnologías de partida

| Capa | Propuesta | Estado |
|---|---|---|
| Frontend | HTML5, CSS3 y JavaScript | Alineado con la preferencia tecnológica expresada para el proyecto. |
| Backend | Java con Spring Boot y API REST | Propuesta; confirmar versión y herramientas con el equipo. |
| Persistencia | Base de datos relacional mediante Spring Data JPA | Motor pendiente de decisión. |
| Seguridad | Spring Security; BCrypt o Argon2id para contraseñas | Propuesta de implementación. |
| Control de versiones | Git y GitHub | Repositorio SIGOT existente. |
| Pruebas | JUnit para backend y pruebas de interfaz/API | Definir alcance por módulo. |
| Despliegue | Hosting para aplicación Java, base de datos y archivos | Proveedor pendiente. |

**No se ha elegido todavía PostgreSQL, MySQL u otro motor.** La decisión debe considerar hosting, copias de seguridad, costos y experiencia del equipo.

## 3. Vista lógica

```text
Navegador (móvil / escritorio)
        |
        v
Frontend HTML + CSS + JavaScript
        |
        | HTTPS / JSON
        v
API REST - Java / Spring Boot
        |
        +--> Seguridad y autorización
        +--> Servicios de negocio por módulo
        +--> Validaciones y reglas de negocio
        |
        v
Repositorios / JPA
        |
        v
Base de datos relacional

Servicios complementarios:
- almacenamiento de imágenes y documentos
- generación de PDF / Excel
- conversión de moneda
- enlace de contacto WhatsApp
- chatbot de atención turística (modalidad técnica por definir)
```

## 4. Organización propuesta del repositorio

La estructura es una guía evolutiva; se crearán directorios cuando tengan contenido real.

```text
SIGOT/
├── frontend/
│   ├── pages/
│   ├── css/
│   ├── js/
│   └── assets/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/java/.../
│       │   ├── config/
│       │   ├── security/
│       │   ├── modules/
│       │   │   ├── usuarios/
│       │   │   ├── prestadores/
│       │   │   ├── recorridos/
│       │   │   ├── paquetes/
│       │   │   ├── reservas/
│       │   │   └── reportes/
│       │   └── shared/
│       └── test/
├── database/
│   ├── diagrams/
│   └── migrations/
├── docs/
│   ├── analisis-requerimientos.md
│   ├── arquitectura-propuesta.md
│   └── modelo-datos-inicial.md
└── README.md
```

## 5. Organización interna del backend

Cada módulo puede separar:
- **controller:** recibe solicitudes HTTP y entrega respuestas.
- **service:** aplica reglas y coordina operaciones.
- **repository:** consulta y persiste información.
- **entity/model:** representa datos persistentes.
- **dto:** define los datos de entrada y salida de la API.
- **mapper:** transforma entidades y DTO cuando sea necesario.

No se expondrán directamente las entidades de base de datos en las respuestas públicas.

## 6. Seguridad y privacidad

- Contraseñas con BCrypt o Argon2id; nunca SHA-1 ni hash rápido directo.
- HTTPS en producción.
- Validación de permisos en cada operación protegida.
- Restricción de acceso por propietario/PST en recursos privados.
- Validación de archivos, tipo y tamaño al subir imágenes o documentos.
- Secretos y credenciales fuera del repositorio.
- Registro de eventos administrativos relevantes, sin almacenar contraseñas ni tokens.
- Políticas de privacidad, autorización de tratamiento y minimización de datos.

## 7. Integraciones y límites

- **WhatsApp:** enlace de contacto al número público del PST; automatización avanzada requeriría integración aparte.
- **PDF/Excel:** generación desde backend para cotizaciones y reportes.
- **COP/USD:** guardar tasa aplicada, fecha y moneda base en cada cotización.
- **Archivos:** guardar metadatos en la base de datos y los binarios en almacenamiento adecuado; evitar almacenar imágenes grandes como texto en tablas.
- **Chatbot:** el componente es parte del alcance de la primera versión. Se definirá si inicia con preguntas frecuentes verificadas, IA o un enfoque híbrido, con derivación humana y fuentes de información controladas.

## 8. Secuencia de construcción

1. Esqueleto de backend y frontend, configuración y pruebas básicas.
2. Modelo de datos y migraciones.
3. Usuarios, autenticación, roles y permisos.
4. Prestadores y flujo de aprobación.
5. Ficha técnica y portafolio digital.
6. Recorridos, catálogo de hoteles/actividades y paquetes.
7. Cotizador, descuentos, seguro y reportes.
8. Portal público, calendario y contacto.
9. Reservas, chatbot y demás módulos SIGOT según decisiones aprobadas.

## 9. Decisiones técnicas aún abiertas

- Motor y versión de base de datos.
- Versión de Java y Spring Boot.
- Herramienta de construcción (Maven o Gradle).
- Hosting y almacenamiento de archivos.
- Estrategia de autenticación (sesión o token) según despliegue.
- Proveedor/fuente de tasa de cambio.
- Modalidad técnica del chatbot (FAQ, IA o híbrido), fuentes autorizadas y reglas de privacidad.
