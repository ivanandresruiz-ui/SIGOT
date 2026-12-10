# Backend SIGOT

Área reservada para la API y las reglas de negocio de SIGOT.

## Lenguaje y decisiones pendientes

El lenguaje acordado como preferencia del proyecto es Java. Spring Boot y Maven aparecen en la arquitectura como propuestas, pero el framework, la versión de Java, la herramienta de construcción, la estrategia de autenticación y el motor de base de datos deben ser aprobados por el equipo antes de generar el proyecto ejecutable.

## Responsabilidades

- Autenticación y autorización en el servidor.
- Gestión de usuarios, roles y permisos.
- Aislamiento de datos por prestador turístico (PST).
- Reglas de negocio para recorridos, paquetes, cotizaciones y solicitudes de reserva.
- Validación de datos y archivos.
- Generación de documentos y reportes.
- Pruebas unitarias y de integración.

## Organización interna prevista

Cuando se apruebe el framework, cada módulo separará controladores, servicios, repositorios, modelos/entidades y DTO. Las reglas de negocio no deben depender de la interfaz web.

## Reglas de seguridad

- Nunca almacenar contraseñas en texto plano.
- Nunca devolver hashes, secretos ni tokens en logs.
- Validar permisos y propiedad del recurso en cada operación protegida.
- No confiar en roles enviados por el navegador.
- Mantener credenciales fuera del repositorio y documentar variables en un archivo de ejemplo.
- El registro público solo podrá crear cuentas de turista. Las cuentas PST y administrador requieren alta administrativa controlada.

## Próximo paso

Validar el contrato inicial de API en `docs/api-borrador.md` y aprobar las decisiones técnicas antes de crear código dependiente del framework.