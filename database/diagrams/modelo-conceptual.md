# Diagrama entidad-relación conceptual de SIGOT

**Estado:** primera aproximación para revisión. No es un esquema físico ni define todavía tipos SQL.

El diagrama representa entidades y relaciones principales. Las cardinalidades y entidades asociativas deberán revisarse con los formularios, procesos y reglas pendientes.

```mermaid
erDiagram
    USUARIO ||--o{ USUARIO_ROL : tiene
    ROL ||--o{ USUARIO_ROL : asignado
    ROL ||--o{ ROL_PERMISO : concede
    PERMISO ||--o{ ROL_PERMISO : incluye

    PRESTADOR ||--o{ RECORRIDO : administra
    DESTINO ||--o{ RECORRIDO : ubica
    RECORRIDO ||--o{ ESTACION : contiene
    RECORRIDO ||--o{ RIESGO : identifica
    RECORRIDO }o--o{ CATEGORIA : clasifica

    PRESTADOR ||--o{ PAQUETE : ofrece
    PAQUETE }o--o{ ACTIVIDAD : incluye
    PAQUETE }o--o{ ALOJAMIENTO : combina
    PAQUETE ||--o{ ITINERARIO : organiza
    ITINERARIO ||--o{ ITINERARIO_ITEM : detalla

    USUARIO ||--o{ COTIZACION : solicita
    PAQUETE ||--o{ COTIZACION : cotizado
    COTIZACION ||--o{ COTIZACION_DETALLE : contiene
    USUARIO ||--o{ RESERVA : solicita
    COTIZACION o|--o| RESERVA : puede_originar
    RESERVA ||--o{ RESERVA_VIAJERO : registra
    VIAJERO ||--o{ RESERVA_VIAJERO : participa
    RESERVA ||--o{ RESERVA_SEGURO : puede_incluir
    SEGURO ||--o{ RESERVA_SEGURO : contratado

    PRESTADOR ||--o{ DOCUMENTO_PRESTADOR : acredita
    RECORRIDO ||--o{ FICHA_TECNICA : documenta
    PRESTADOR ||--o{ PORTAFOLIO_SERVICIO : presenta
    FICHA_TECNICA ||--o{ APROBACION : revisada
    PORTAFOLIO_SERVICIO ||--o{ APROBACION : revisado

    CAPACITACION ||--o{ PARTICIPANTE_CAPACITACION : convoca
    USUARIO ||--o{ PARTICIPANTE_CAPACITACION : asiste
```

## Observaciones para revisión

1. Definir si `PRESTADOR` es una entidad independiente relacionada con uno o varios usuarios, o si se modelará como perfil/organización con membresías.
2. Precisar si un paquete puede existir sin recorrido asociado y si un recorrido puede formar parte de varios paquetes.
3. Definir si cotización y reserva conservan instantáneas de precios, impuestos si aplican, moneda, tasa y condiciones.
4. Resolver la modalidad de seguro (por persona, por reserva, por paquete o combinable).
5. Definir versiones y estados de ficha técnica y portafolio, así como su relación con las aprobaciones.
6. Incorporar ofertas, disponibilidad, eventos, medios/archivos, chatbot y reportes en el siguiente refinamiento.
7. Confirmar cardinalidades opcionales y obligatorias con el equipo funcional.

## Reglas que el diagrama debe respetar

- El registro público crea únicamente usuarios turistas.
- Las cuentas PST y administradores son creadas mediante flujo administrativo autorizado.
- No hay pagos en línea en la primera versión.
- Los registros con historial deben desactivarse/archivarse cuando corresponda, no eliminarse físicamente sin política.
- El modelo debe permitir varios PST y evitar que un prestador acceda a datos privados de otro.