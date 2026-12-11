# Diagrama entidad-relación de SIGOT

Versión lógica para revisión. Los cinco diagramas muestran el mismo modelo por área. Una entidad que aparece sin atributos en un bloque se desarrolla en su bloque principal. El [diccionario de datos](diccionario-datos.md) detalla atributos, nulabilidad y restricciones. El [diagrama conceptual](diagrams/modelo-conceptual.md) es el antecedente.

Las relaciones muestran la participación por FK. Las restricciones que combinan varias relaciones, como elegir exactamente un recurso de disponibilidad, se describen en el diccionario. Las líneas continuas indican relaciones identificadoras por pertenecer la FK a la PK de la entidad dependiente.

## Identidad, acceso y archivos

```mermaid
erDiagram
    USUARIO {
        id id PK
        texto correo_normalizado UK
    }
    ROL {
        id id PK
        texto codigo UK
    }
    PERMISO {
        id id PK
        texto codigo UK
    }
    USUARIO_ROL {
        id usuario_id PK, FK
        id rol_id PK, FK
        id asignado_por FK
    }
    ROL_PERMISO {
        id rol_id PK, FK
        id permiso_id PK, FK
    }
    PRESTADOR {
        id id PK
    }
    MEMBRESIA_PST {
        id prestador_id PK, FK
        id usuario_id PK, FK
    }
    ARCHIVO_DOCUMENTO {
        id id PK
        id prestador_id FK
        texto ubicacion_privada UK
    }
    DOCUMENTO_PRESTADOR {
        id id PK
        id prestador_id FK
        id archivo_id FK
    }
    USUARIO ||--o{ USUARIO_ROL : usuario_id
    ROL ||--o{ USUARIO_ROL : rol_id
    USUARIO |o..o{ USUARIO_ROL : asignado_por
    ROL ||--o{ ROL_PERMISO : rol_id
    PERMISO ||--o{ ROL_PERMISO : permiso_id
    PRESTADOR ||--o{ MEMBRESIA_PST : prestador_id
    USUARIO ||--o{ MEMBRESIA_PST : usuario_id
    PRESTADOR |o..o{ ARCHIVO_DOCUMENTO : prestador_id
    PRESTADOR ||..o{ DOCUMENTO_PRESTADOR : prestador_id
    ARCHIVO_DOCUMENTO ||..o{ DOCUMENTO_PRESTADOR : archivo_id
```

## Catálogo y paquetes

```mermaid
erDiagram
    DESTINO {
        id id PK
    }
    CATEGORIA {
        id id PK
        texto nombre UK
    }
    RECORRIDO {
        id id PK
        id prestador_id FK
        id destino_id FK
    }
    RECORRIDO_CATEGORIA {
        id recorrido_id PK, FK
        id categoria_id PK, FK
    }
    ESTACION {
        id id PK
        id recorrido_id FK
    }
    RIESGO {
        id id PK
        id recorrido_id FK
    }
    ALOJAMIENTO {
        id id PK
        id prestador_id FK
    }
    ACTIVIDAD {
        id id PK
        id prestador_id FK
    }
    MEDIO {
        id id PK
        id archivo_id FK
        id prestador_id FK
        id destino_id FK
        id recorrido_id FK
        id paquete_id FK
    }
    PAQUETE {
        id id PK
        id prestador_id FK
        id recorrido_id FK
        id destino_id FK
    }
    PAQUETE_ALOJAMIENTO {
        id paquete_id PK, FK
        id alojamiento_id PK, FK
    }
    PAQUETE_ACTIVIDAD {
        id paquete_id PK, FK
        id actividad_id PK, FK
    }
    ITINERARIO {
        id id PK
        id paquete_id FK
    }
    ITINERARIO_ITEM {
        id id PK
        id itinerario_id FK
        id alojamiento_id FK
        id actividad_id FK
        id destino_id FK
    }
    DESCUENTO {
        id id PK
        id prestador_id FK
    }
    PAQUETE_DESCUENTO {
        id paquete_id PK, FK
        id descuento_id PK, FK
    }
    TASA_CAMBIO {
        id id PK
        id registrado_por FK
    }
    PRESTADOR ||..o{ RECORRIDO : prestador_id
    DESTINO ||..o{ RECORRIDO : destino_id
    RECORRIDO ||--o{ RECORRIDO_CATEGORIA : recorrido_id
    CATEGORIA ||--o{ RECORRIDO_CATEGORIA : categoria_id
    RECORRIDO ||..o{ ESTACION : recorrido_id
    RECORRIDO ||..o{ RIESGO : recorrido_id
    PRESTADOR ||..o{ ALOJAMIENTO : prestador_id
    PRESTADOR ||..o{ ACTIVIDAD : prestador_id
    ARCHIVO_DOCUMENTO ||..o{ MEDIO : archivo_id
    PRESTADOR |o..o{ MEDIO : prestador_id
    DESTINO |o..o{ MEDIO : destino_id
    RECORRIDO |o..o{ MEDIO : recorrido_id
    PAQUETE |o..o{ MEDIO : paquete_id
    PRESTADOR ||..o{ PAQUETE : prestador_id
    RECORRIDO |o..o{ PAQUETE : recorrido_id
    DESTINO ||..o{ PAQUETE : destino_id
    PAQUETE ||--o{ PAQUETE_ALOJAMIENTO : paquete_id
    ALOJAMIENTO ||--o{ PAQUETE_ALOJAMIENTO : alojamiento_id
    PAQUETE ||--o{ PAQUETE_ACTIVIDAD : paquete_id
    ACTIVIDAD ||--o{ PAQUETE_ACTIVIDAD : actividad_id
    PAQUETE ||..o{ ITINERARIO : paquete_id
    ITINERARIO ||..o{ ITINERARIO_ITEM : itinerario_id
    ALOJAMIENTO |o..o{ ITINERARIO_ITEM : alojamiento_id
    ACTIVIDAD |o..o{ ITINERARIO_ITEM : actividad_id
    DESTINO |o..o{ ITINERARIO_ITEM : destino_id
    PRESTADOR ||..o{ DESCUENTO : prestador_id
    PAQUETE ||--o{ PAQUETE_DESCUENTO : paquete_id
    DESCUENTO ||--o{ PAQUETE_DESCUENTO : descuento_id
    USUARIO ||..o{ TASA_CAMBIO : registrado_por
```

## Cotizaciones, reservas y seguros

```mermaid
erDiagram
    COTIZACION {
        id id PK
        id cliente_id FK
        id paquete_id FK
        id tasa_id FK
    }
    COTIZACION_DETALLE {
        id id PK
        id cotizacion_id FK
    }
    COTIZACION_ESTADO {
        id id PK
        id cotizacion_id FK
        id actor_id FK
    }
    RESERVA {
        id id PK
        id cliente_id FK
        id paquete_id FK
        id cotizacion_id FK
    }
    RESERVA_DETALLE {
        id id PK
        id reserva_id FK
    }
    RESERVA_ESTADO {
        id id PK
        id reserva_id FK
        id actor_id FK
    }
    VIAJERO {
        id id PK
        id cliente_id FK
    }
    RESERVA_VIAJERO {
        id reserva_id PK, FK
        id viajero_id PK, FK
    }
    SEGURO {
        id id PK
    }
    RESERVA_SEGURO {
        id id PK
        id reserva_id FK
        id seguro_id FK
    }
    SEGURO_VIAJERO {
        id reserva_seguro_id PK, FK
        id viajero_id PK, FK
    }
    SEGUIMIENTO_ACTIVIDAD {
        id id PK
        id reserva_id FK
        id itinerario_item_id FK
        id responsable_id FK
    }
    USUARIO ||..o{ COTIZACION : cliente_id
    PAQUETE ||..o{ COTIZACION : paquete_id
    TASA_CAMBIO |o..o{ COTIZACION : tasa_id
    COTIZACION ||..o{ COTIZACION_DETALLE : cotizacion_id
    COTIZACION ||..o{ COTIZACION_ESTADO : cotizacion_id
    USUARIO |o..o{ COTIZACION_ESTADO : actor_id
    USUARIO ||..o{ RESERVA : cliente_id
    PAQUETE ||..o{ RESERVA : paquete_id
    COTIZACION |o..o{ RESERVA : cotizacion_id
    RESERVA ||..o{ RESERVA_DETALLE : reserva_id
    RESERVA ||..o{ RESERVA_ESTADO : reserva_id
    USUARIO |o..o{ RESERVA_ESTADO : actor_id
    USUARIO ||..o{ VIAJERO : cliente_id
    RESERVA ||--o{ RESERVA_VIAJERO : reserva_id
    VIAJERO ||--o{ RESERVA_VIAJERO : viajero_id
    RESERVA ||..o{ RESERVA_SEGURO : reserva_id
    SEGURO ||..o{ RESERVA_SEGURO : seguro_id
    RESERVA_SEGURO ||--o{ SEGURO_VIAJERO : reserva_seguro_id
    VIAJERO ||--o{ SEGURO_VIAJERO : viajero_id
    RESERVA ||..o{ SEGUIMIENTO_ACTIVIDAD : reserva_id
    ITINERARIO_ITEM ||..o{ SEGUIMIENTO_ACTIVIDAD : itinerario_item_id
    USUARIO |o..o{ SEGUIMIENTO_ACTIVIDAD : responsable_id
```

## Formatos y aprobaciones

```mermaid
erDiagram
    DOCUMENTO_INSTITUCIONAL {
        id id PK
        id prestador_id FK
        id recorrido_id FK
    }
    VERSION_DOCUMENTO {
        id id PK
        id documento_id FK
        id autor_id FK
        id archivo_id FK
    }
    SECCION_DOCUMENTO {
        id version_id PK, FK
        texto codigo PK
    }
    APROBACION {
        id id PK
        id version_id FK
        id revisor_id FK
    }
    DECLARACION_ACEPTACION {
        id id PK
        id version_id FK
        id usuario_id FK
        id archivo_id FK
    }
    PRESTADOR ||..o{ DOCUMENTO_INSTITUCIONAL : prestador_id
    RECORRIDO |o..o{ DOCUMENTO_INSTITUCIONAL : recorrido_id
    DOCUMENTO_INSTITUCIONAL ||..o{ VERSION_DOCUMENTO : documento_id
    USUARIO ||..o{ VERSION_DOCUMENTO : autor_id
    ARCHIVO_DOCUMENTO |o..o{ VERSION_DOCUMENTO : archivo_id
    VERSION_DOCUMENTO ||--o{ SECCION_DOCUMENTO : version_id
    VERSION_DOCUMENTO ||..o{ APROBACION : version_id
    USUARIO ||..o{ APROBACION : revisor_id
    VERSION_DOCUMENTO ||..o{ DECLARACION_ACEPTACION : version_id
    USUARIO ||..o{ DECLARACION_ACEPTACION : usuario_id
    ARCHIVO_DOCUMENTO |o..o{ DECLARACION_ACEPTACION : archivo_id
```

## Administración y comunicación

```mermaid
erDiagram
    OFERTA {
        id id PK
        id prestador_id FK
        id descuento_id FK
    }
    OFERTA_PAQUETE {
        id oferta_id PK, FK
        id paquete_id PK, FK
    }
    EVENTO {
        id id PK
        id prestador_id FK
        id destino_id FK
    }
    DISPONIBILIDAD {
        id id PK
        id recorrido_id FK
        id alojamiento_id FK
        id actividad_id FK
    }
    RESERVA_CUPO {
        id reserva_id PK, FK
        id disponibilidad_id PK, FK
    }
    PUBLICIDAD {
        id id PK
        id archivo_id FK
    }
    CAPACITACION {
        id id PK
        id responsable_id FK
    }
    PARTICIPANTE_CAPACITACION {
        id capacitacion_id PK, FK
        id usuario_id PK, FK
    }
    REPORTE {
        id id PK
        id solicitante_id FK
        id prestador_id FK
        id archivo_id FK
    }
    PRESTADOR ||..o{ OFERTA : prestador_id
    DESCUENTO |o..o{ OFERTA : descuento_id
    OFERTA ||--o{ OFERTA_PAQUETE : oferta_id
    PAQUETE ||--o{ OFERTA_PAQUETE : paquete_id
    PRESTADOR |o..o{ EVENTO : prestador_id
    DESTINO ||..o{ EVENTO : destino_id
    RECORRIDO |o..o{ DISPONIBILIDAD : recorrido_id
    ALOJAMIENTO |o..o{ DISPONIBILIDAD : alojamiento_id
    ACTIVIDAD |o..o{ DISPONIBILIDAD : actividad_id
    RESERVA ||--o{ RESERVA_CUPO : reserva_id
    DISPONIBILIDAD ||--o{ RESERVA_CUPO : disponibilidad_id
    ARCHIVO_DOCUMENTO |o..o{ PUBLICIDAD : archivo_id
    USUARIO ||..o{ CAPACITACION : responsable_id
    CAPACITACION ||--o{ PARTICIPANTE_CAPACITACION : capacitacion_id
    USUARIO ||--o{ PARTICIPANTE_CAPACITACION : usuario_id
    USUARIO ||..o{ REPORTE : solicitante_id
    PRESTADOR |o..o{ REPORTE : prestador_id
    ARCHIVO_DOCUMENTO |o..o{ REPORTE : archivo_id
```
