# Contrato inicial de API REST — SIGOT

**Estado:** borrador de análisis. No representa endpoints implementados. Los nombres y formatos se ajustarán al modelo de datos y a los casos de uso aprobados.

Prefijo propuesto: `/api/v1`.

## Convenciones

- Intercambio de datos JSON y comunicación HTTPS en producción.
- Respuestas con códigos HTTP convencionales.
- Validaciones críticas y autorización siempre en backend.
- Paginación en listados.
- Errores con código funcional, mensaje comprensible y detalles de validación cuando aplique.
- No exponer entidades internas directamente: utilizar DTO.

## Portal público

| Método | Ruta propuesta | Propósito | Acceso |
|---|---|---|---|
| GET | `/public/recorridos` | Consultar recorridos publicados con filtros y paginación | Público |
| GET | `/public/recorridos/{id}` | Consultar detalle de recorrido publicado | Público |
| GET | `/public/prestadores` | Consultar directorio de PST publicados | Público |
| GET | `/public/prestadores/{id}` | Consultar perfil público de PST | Público |
| GET | `/public/ofertas` | Consultar ofertas vigentes y publicadas | Público |
| GET | `/public/destinos` | Consultar destinos publicados | Público |

## Cuenta y acceso

| Método | Ruta propuesta | Propósito | Acceso |
|---|---|---|---|
| POST | `/auth/registro-turista` | Crear cuenta pública con rol turista exclusivamente | Público |
| POST | `/auth/login` | Iniciar sesión | Público |
| POST | `/auth/logout` | Cerrar sesión | Usuario autenticado |
| GET | `/usuarios/me` | Consultar perfil propio | Usuario autenticado |
| PATCH | `/usuarios/me` | Actualizar datos permitidos del perfil propio | Usuario autenticado |

El mecanismo concreto de sesión/token y recuperación de contraseña queda pendiente de decisión. No debe existir endpoint público para crear usuarios PST o administradores.

## Operación turística

| Método | Ruta propuesta | Propósito | Acceso |
|---|---|---|---|
| POST | `/cotizaciones` | Solicitar o generar cotización según reglas aprobadas | Turista autenticado / PST autorizado |
| GET | `/cotizaciones/{id}` | Consultar cotización propia o autorizada | Propietario / PST / admin según permiso |
| GET | `/cotizaciones` | Listar cotizaciones dentro del ámbito autorizado | PST / admin |
| POST | `/reservas/solicitudes` | Crear solicitud de reserva sin pago en línea | Turista autenticado |
| GET | `/reservas` | Consultar solicitudes según permisos | Usuario / PST / admin |
| PATCH | `/reservas/{id}/estado` | Cambiar estado mediante transición permitida | PST / admin autorizado |

## Administración

| Método | Ruta propuesta | Propósito | Acceso |
|---|---|---|---|
| POST | `/admin/prestadores` | Crear cuenta PST | Administrador autorizado |
| GET | `/admin/usuarios` | Consultar usuarios | Administrador autorizado |
| PATCH | `/admin/usuarios/{id}/estado` | Activar o desactivar cuenta | Administrador autorizado |
| POST | `/admin/documentos/{id}/revision` | Registrar revisión/aprobación | Administrador autorizado |

## Preguntas por resolver

1. ¿Se utilizará autenticación basada en sesión o tokens?
2. ¿Qué estados y transiciones tendrá una solicitud de reserva?
3. ¿Qué campos exactos requiere una cotización y quién puede emitirla?
4. ¿Un PST podrá tener varios usuarios operadores?
5. ¿Qué filtros y criterios de ordenamiento tendrá el catálogo?
6. ¿Cómo se versionarán los endpoints y se documentará el contrato (por ejemplo, OpenAPI)?

## Criterios de aceptación para la futura implementación

- El registro público nunca permite elegir ni enviar roles privilegiados.
- Un PST no puede consultar ni modificar recursos privados de otro PST.
- Un turista solo consulta sus propias cotizaciones y solicitudes.
- Los cambios de estado se validan en el servidor y dejan trazabilidad.
- No se incorporan pasarelas de pago ni procesamiento de tarjetas en esta versión.