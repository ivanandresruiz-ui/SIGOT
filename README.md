# SIGOT
## Sistema Integral de Gestión para Operadores Turísticos

SIGOT es una plataforma web para organizar la oferta, operación y promoción de servicios turísticos. El proyecto contempla un portal público, herramientas de gestión para operadores/prestadores turísticos y administración central.

### Alcance de la primera versión
- No se implementarán pagos en línea ni pasarela de pagos en esta etapa.
- Sí se contemplan solicitudes de reserva y cotizaciones sin cobro dentro de la plataforma, con seguimiento y contacto con el operador.
- Se incluirá un chatbot funcional de atención turística; el tipo de integración/IA se definirá durante el diseño.

### Alcance inicial
- Portal turístico: recorridos, destinos, prestadores, ofertas, calendario y contacto.
- Gestión de paquetes y cotizaciones: itinerarios, alojamientos, actividades, seguros, descuentos, moneda y reportes.
- Digitalización de formatos: Ficha Técnica de Recorrido (FT-TN-MV-01) y Portafolio de Servicios (FRM-POR-MV-02).
- Evolución hacia los 11 módulos generales descritos en el análisis SIGOT.

Madrevieja Videles se toma como contexto territorial inicial para concretar requisitos, sin limitar la arquitectura general del sistema.

### Tecnologías propuestas
- Frontend: HTML, CSS y JavaScript.
- Backend: Java / Spring Boot (propuesta pendiente de validación).
- Base de datos: relacional; motor por definir.

### Documentación
- [Análisis de requerimientos](docs/analisis-requerimientos.md)
- [Arquitectura propuesta](docs/arquitectura-propuesta.md)
- [Modelo de datos inicial](docs/modelo-datos-inicial.md)
- [Estructura del repositorio](docs/estructura-repositorio.md)
- [Guía de colaboración](CONTRIBUTING.md)

### Colaboración
Las tareas se registrarán mediante GitHub Issues y el tablero del proyecto. Los cambios se desarrollarán en ramas independientes y se integrarán a `main` mediante Pull Requests revisados. Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para seguir el flujo de trabajo. Hay plantillas disponibles para nuevas funcionalidades, errores y Pull Requests.

### Estado del proyecto
Primera etapa: análisis y documentación. No se deben implementar decisiones marcadas como pendientes hasta validarlas con el equipo.

### Cómo contribuir
Trabajar por módulos, mantener sincronizados requisitos, modelo de datos, API e interfaces y añadir pruebas para cada funcionalidad real.
