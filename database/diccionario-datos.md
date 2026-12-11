# Diccionario de datos de SIGOT

Modelo lógico para revisión, basado en el [modelo inicial](../docs/modelo-datos-inicial.md), el [diagrama conceptual](diagrams/modelo-conceptual.md) y la [tarea #2](https://github.com/ivanandresruiz-ui/SIGOT/issues/2).

## Convenciones

| Tipo lógico | Significado |
| --- | --- |
| Id | Identificador estable |
| Texto | Cadena de longitud por definir según el formulario |
| Estado | Código de un conjunto controlado por entidad |
| Entero | Número entero |
| Decimal | Número exacto con escala según la unidad |
| Moneda | Código de moneda de tres letras |
| Fecha | Día calendario |
| Hora | Hora local del destino |
| Instante | Fecha y hora con zona de referencia |

PK indica clave primaria, FK indica clave foránea y U indica unicidad. Cuando hay varias columnas PK, forman una sola clave compuesta. Las FK apuntan a la PK de la entidad indicada.

## Identidad, acceso y archivos

### USUARIO

Usuarios del sistema.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `nombres` | Texto | No | — |
| `apellidos` | Texto | No | — |
| `correo_normalizado` | Texto | No | U |
| `telefono` | Texto | Sí | — |
| `hash_contrasena` | Texto | No | — |
| `estado` | Estado | No | — |
| `creado_en` | Instante | No | — |
| `archivado_en` | Instante | Sí | — |

### ROL

Roles de acceso.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `codigo` | Texto | No | U |
| `descripcion` | Texto | No | — |

### PERMISO

Capacidades del sistema.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `codigo` | Texto | No | U |
| `descripcion` | Texto | No | — |

### USUARIO_ROL

Asignaciones de roles.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `usuario_id` | Id | No | PK, FK → `USUARIO` |
| `rol_id` | Id | No | PK, FK → `ROL` |
| `asignado_por` | Id | Sí | FK → `USUARIO` |
| `asignado_en` | Instante | No | — |

### ROL_PERMISO

Permisos de un rol.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `rol_id` | Id | No | PK, FK → `ROL` |
| `permiso_id` | Id | No | PK, FK → `PERMISO` |

### PRESTADOR

Prestador de servicios turísticos (PST).

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `nombre_legal` | Texto | No | — |
| `rnt` | Texto | Sí | — |
| `correo_contacto` | Texto | Sí | — |
| `telefono_contacto` | Texto | Sí | — |
| `historia` | Texto | Sí | — |
| `sello_diferencial` | Texto | Sí | — |
| `estado_validacion` | Estado | No | — |
| `archivado_en` | Instante | Sí | — |

### MEMBRESIA_PST

Acceso de operadores a un PST.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `prestador_id` | Id | No | PK, FK → `PRESTADOR` |
| `usuario_id` | Id | No | PK, FK → `USUARIO` |
| `estado` | Estado | No | — |
| `creada_en` | Instante | No | — |

### ARCHIVO_DOCUMENTO

Metadatos de un archivo privado.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | Sí | FK → `PRESTADOR` |
| `ubicacion_privada` | Texto | No | U |
| `tipo_mime` | Texto | No | — |
| `tamano_bytes` | Entero | No | — |
| `creado_en` | Instante | No | — |

### DOCUMENTO_PRESTADOR

Soporte documental del PST.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | No | FK → `PRESTADOR` |
| `archivo_id` | Id | No | FK → `ARCHIVO_DOCUMENTO` |
| `tipo` | Texto | No | — |
| `referencia` | Texto | Sí | — |
| `vence_en` | Fecha | Sí | — |
| `estado_revision` | Estado | No | — |

## Catálogo y paquetes

### DESTINO

Lugar turístico.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `nombre` | Texto | No | — |
| `descripcion` | Texto | Sí | — |
| `ubicacion` | Texto | No | — |
| `estado` | Estado | No | — |
| `archivado_en` | Instante | Sí | — |

### CATEGORIA

Clasificación temática.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `nombre` | Texto | No | U |

### RECORRIDO

Ruta del PST en un destino.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | No | FK → `PRESTADOR` |
| `destino_id` | Id | No | FK → `DESTINO` |
| `nombre` | Texto | No | — |
| `descripcion` | Texto | Sí | — |
| `duracion_minutos` | Entero | No | — |
| `dificultad` | Estado | No | — |
| `capacidad` | Entero | No | — |
| `tarifa` | Decimal | No | — |
| `moneda` | Moneda | No | — |
| `estado` | Estado | No | — |
| `archivado_en` | Instante | Sí | — |

### RECORRIDO_CATEGORIA

Clasificación de rutas.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `recorrido_id` | Id | No | PK, FK → `RECORRIDO` |
| `categoria_id` | Id | No | PK, FK → `CATEGORIA` |

### ESTACION

Parada ordenada de un recorrido.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `recorrido_id` | Id | No | FK → `RECORRIDO` |
| `orden` | Entero | No | — |
| `duracion_minutos` | Entero | No | — |
| `recurso_focal` | Texto | No | — |
| `tecnica` | Texto | Sí | — |
| `responsable` | Texto | Sí | — |

### RIESGO

Riesgo y mitigaciones de un recorrido.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `recorrido_id` | Id | No | FK → `RECORRIDO` |
| `descripcion` | Texto | No | — |
| `nivel` | Estado | No | — |
| `prevencion` | Texto | No | — |
| `protocolo` | Texto | No | — |

### ALOJAMIENTO

Oferta de hospedaje.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | No | FK → `PRESTADOR` |
| `nombre` | Texto | No | — |
| `ubicacion` | Texto | No | — |
| `descripcion` | Texto | Sí | — |
| `tarifa` | Decimal | No | — |
| `moneda` | Moneda | No | — |
| `estado` | Estado | No | — |
| `archivado_en` | Instante | Sí | — |

### ACTIVIDAD

Oferta de actividad.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | No | FK → `PRESTADOR` |
| `nombre` | Texto | No | — |
| `descripcion` | Texto | Sí | — |
| `precio` | Decimal | No | — |
| `moneda` | Moneda | No | — |
| `horario` | Texto | Sí | — |
| `estado` | Estado | No | — |
| `archivado_en` | Instante | Sí | — |

### MEDIO

Material y autorización de uso.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `archivo_id` | Id | No | FK → `ARCHIVO_DOCUMENTO` |
| `prestador_id` | Id | Sí | FK → `PRESTADOR` |
| `destino_id` | Id | Sí | FK → `DESTINO` |
| `recorrido_id` | Id | Sí | FK → `RECORRIDO` |
| `paquete_id` | Id | Sí | FK → `PAQUETE` |
| `descripcion` | Texto | Sí | — |
| `autorizacion_uso` | Texto | No | — |

### PAQUETE

Producto comercial del PST.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | No | FK → `PRESTADOR` |
| `recorrido_id` | Id | Sí | FK → `RECORRIDO` |
| `destino_id` | Id | No | FK → `DESTINO` |
| `nombre` | Texto | No | — |
| `descripcion` | Texto | Sí | — |
| `precio_base` | Decimal | No | — |
| `moneda` | Moneda | No | — |
| `duracion_dias` | Entero | No | — |
| `estado` | Estado | No | — |
| `archivado_en` | Instante | Sí | — |

### PAQUETE_ALOJAMIENTO

Alojamientos incluidos.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `paquete_id` | Id | No | PK, FK → `PAQUETE` |
| `alojamiento_id` | Id | No | PK, FK → `ALOJAMIENTO` |

### PAQUETE_ACTIVIDAD

Actividades incluidas.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `paquete_id` | Id | No | PK, FK → `PAQUETE` |
| `actividad_id` | Id | No | PK, FK → `ACTIVIDAD` |

### ITINERARIO

Jornada del paquete.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `paquete_id` | Id | No | FK → `PAQUETE` |
| `dia` | Entero | No | — |
| `descripcion` | Texto | Sí | — |

### ITINERARIO_ITEM

Parada o servicio de una jornada.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `itinerario_id` | Id | No | FK → `ITINERARIO` |
| `orden` | Entero | No | — |
| `hora_local` | Hora | Sí | — |
| `alojamiento_id` | Id | Sí | FK → `ALOJAMIENTO` |
| `actividad_id` | Id | Sí | FK → `ACTIVIDAD` |
| `destino_id` | Id | Sí | FK → `DESTINO` |
| `descripcion` | Texto | Sí | — |

### DESCUENTO

Regla promocional.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | No | FK → `PRESTADOR` |
| `tipo` | Estado | No | — |
| `valor` | Decimal | No | — |
| `moneda` | Moneda | Sí | — |
| `desde` | Instante | No | — |
| `hasta` | Instante | No | — |
| `condiciones` | Texto | Sí | — |
| `estado` | Estado | No | — |

### PAQUETE_DESCUENTO

Aplicabilidad del descuento.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `paquete_id` | Id | No | PK, FK → `PAQUETE` |
| `descuento_id` | Id | No | PK, FK → `DESCUENTO` |
| `reglas` | Texto | Sí | — |

### TASA_CAMBIO

Registro de conversión monetaria.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `origen` | Moneda | No | — |
| `destino` | Moneda | No | — |
| `valor` | Decimal | No | — |
| `vigente_en` | Instante | No | — |
| `fuente` | Texto | No | — |
| `registrado_por` | Id | No | FK → `USUARIO` |

## Cotizaciones, reservas y seguros

### COTIZACION

Oferta comercial emitida al turista.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `cliente_id` | Id | No | FK → `USUARIO` |
| `paquete_id` | Id | No | FK → `PAQUETE` |
| `tasa_id` | Id | Sí | FK → `TASA_CAMBIO` |
| `tasa_aplicada` | Decimal | Sí | — |
| `moneda_origen` | Moneda | Sí | — |
| `moneda` | Moneda | No | — |
| `personas` | Entero | No | — |
| `subtotal` | Decimal | No | — |
| `seguro` | Decimal | No | — |
| `descuento` | Decimal | No | — |
| `impuestos` | Decimal | No | — |
| `total` | Decimal | No | — |
| `condiciones` | Texto | Sí | — |
| `emitida_en` | Instante | Sí | — |
| `vigente_hasta` | Instante | Sí | — |
| `estado` | Estado | No | — |

### COTIZACION_DETALLE

Concepto y valor ofrecidos.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `cotizacion_id` | Id | No | FK → `COTIZACION` |
| `orden` | Entero | No | — |
| `concepto` | Texto | No | — |
| `cantidad` | Entero | No | — |
| `valor_unitario` | Decimal | No | — |
| `total_linea` | Decimal | No | — |

### COTIZACION_ESTADO

Transiciones de una cotización.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `cotizacion_id` | Id | No | FK → `COTIZACION` |
| `actor_id` | Id | Sí | FK → `USUARIO` |
| `estado` | Estado | No | — |
| `ocurrido_en` | Instante | No | — |
| `motivo` | Texto | Sí | — |

### RESERVA

Solicitud y acuerdo comercial.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `cliente_id` | Id | No | FK → `USUARIO` |
| `paquete_id` | Id | No | FK → `PAQUETE` |
| `cotizacion_id` | Id | Sí | FK → `COTIZACION` |
| `solicitada_en` | Instante | No | — |
| `salida_en` | Instante | No | — |
| `personas` | Entero | No | — |
| `moneda` | Moneda | No | — |
| `moneda_origen` | Moneda | Sí | — |
| `tasa_aplicada` | Decimal | Sí | — |
| `subtotal` | Decimal | No | — |
| `descuento` | Decimal | No | — |
| `seguro` | Decimal | No | — |
| `impuestos` | Decimal | No | — |
| `total` | Decimal | No | — |
| `condiciones` | Texto | Sí | — |
| `confirmada_en` | Instante | Sí | — |
| `estado` | Estado | No | — |

### RESERVA_DETALLE

Concepto y valor acordados.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `reserva_id` | Id | No | FK → `RESERVA` |
| `orden` | Entero | No | — |
| `concepto` | Texto | No | — |
| `cantidad` | Entero | No | — |
| `valor_unitario` | Decimal | No | — |
| `total_linea` | Decimal | No | — |

### RESERVA_ESTADO

Transiciones de una reserva.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `reserva_id` | Id | No | FK → `RESERVA` |
| `actor_id` | Id | Sí | FK → `USUARIO` |
| `estado` | Estado | No | — |
| `ocurrido_en` | Instante | No | — |
| `motivo` | Texto | Sí | — |

### VIAJERO

Participante con datos mínimos.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `cliente_id` | Id | No | FK → `USUARIO` |
| `nombres` | Texto | No | — |
| `apellidos` | Texto | No | — |

### RESERVA_VIAJERO

Participación de un viajero.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `reserva_id` | Id | No | PK, FK → `RESERVA` |
| `viajero_id` | Id | No | PK, FK → `VIAJERO` |

### SEGURO

Producto de seguro disponible.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `proveedor` | Texto | No | — |
| `nombre` | Texto | No | — |
| `cobertura` | Texto | No | — |
| `condiciones` | Texto | No | — |
| `costo` | Decimal | No | — |
| `moneda` | Moneda | No | — |
| `estado` | Estado | No | — |

### RESERVA_SEGURO

Seguro contratado y valores congelados.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `reserva_id` | Id | No | FK → `RESERVA` |
| `seguro_id` | Id | No | FK → `SEGURO` |
| `modalidad` | Estado | No | — |
| `cantidad` | Entero | No | — |
| `valor_unitario` | Decimal | No | — |
| `total` | Decimal | No | — |
| `cobertura_aplicada` | Texto | No | — |
| `condiciones_aplicadas` | Texto | No | — |

### SEGURO_VIAJERO

Viajeros cubiertos por un seguro contratado.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `reserva_seguro_id` | Id | No | PK, FK → `RESERVA_SEGURO` |
| `viajero_id` | Id | No | PK, FK → `VIAJERO` |

### SEGUIMIENTO_ACTIVIDAD

Seguimiento operativo de una reserva.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `reserva_id` | Id | No | FK → `RESERVA` |
| `itinerario_item_id` | Id | No | FK → `ITINERARIO_ITEM` |
| `responsable_id` | Id | Sí | FK → `USUARIO` |
| `estado` | Estado | No | — |
| `programada_en` | Instante | Sí | — |
| `actualizada_en` | Instante | No | — |

## Formatos y aprobaciones

### DOCUMENTO_INSTITUCIONAL

Identidad de ficha o portafolio.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | No | FK → `PRESTADOR` |
| `recorrido_id` | Id | Sí | FK → `RECORRIDO` |
| `tipo` | Estado | No | — |
| `archivado_en` | Instante | Sí | — |

### VERSION_DOCUMENTO

Versión de FT-TN-MV-01 o FRM-POR-MV-02.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `documento_id` | Id | No | FK → `DOCUMENTO_INSTITUCIONAL` |
| `autor_id` | Id | No | FK → `USUARIO` |
| `archivo_id` | Id | Sí | FK → `ARCHIVO_DOCUMENTO` |
| `numero` | Entero | No | — |
| `estado` | Estado | No | — |
| `creada_en` | Instante | No | — |
| `publicada_en` | Instante | Sí | — |

### SECCION_DOCUMENTO

Contenido de sección o bloque por versión.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `version_id` | Id | No | PK, FK → `VERSION_DOCUMENTO` |
| `codigo` | Texto | No | PK |
| `contenido` | Texto | No | — |

### APROBACION

Decisión sobre una versión concreta.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `version_id` | Id | No | FK → `VERSION_DOCUMENTO` |
| `revisor_id` | Id | No | FK → `USUARIO` |
| `decision` | Estado | No | — |
| `observaciones` | Texto | Sí | — |
| `decidida_en` | Instante | No | — |

### DECLARACION_ACEPTACION

Evidencia de texto aceptado.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `version_id` | Id | No | FK → `VERSION_DOCUMENTO` |
| `usuario_id` | Id | No | FK → `USUARIO` |
| `archivo_id` | Id | Sí | FK → `ARCHIVO_DOCUMENTO` |
| `texto_aceptado` | Texto | No | — |
| `aceptada_en` | Instante | No | — |

## Administración y comunicación

### OFERTA

Promoción publicada.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | No | FK → `PRESTADOR` |
| `descuento_id` | Id | Sí | FK → `DESCUENTO` |
| `titulo` | Texto | No | — |
| `descripcion` | Texto | Sí | — |
| `desde` | Instante | No | — |
| `hasta` | Instante | No | — |
| `estado` | Estado | No | — |

### OFERTA_PAQUETE

Vinculación promoción-producto.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `oferta_id` | Id | No | PK, FK → `OFERTA` |
| `paquete_id` | Id | No | PK, FK → `PAQUETE` |

### EVENTO

Evento turístico con cupos.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `prestador_id` | Id | Sí | FK → `PRESTADOR` |
| `destino_id` | Id | No | FK → `DESTINO` |
| `titulo` | Texto | No | — |
| `inicio` | Instante | No | — |
| `fin` | Instante | No | — |
| `cupos` | Entero | No | — |
| `estado` | Estado | No | — |

### DISPONIBILIDAD

Cupo ofertado por recurso y franja.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `recorrido_id` | Id | Sí | FK → `RECORRIDO` |
| `alojamiento_id` | Id | Sí | FK → `ALOJAMIENTO` |
| `actividad_id` | Id | Sí | FK → `ACTIVIDAD` |
| `inicio` | Instante | No | — |
| `fin` | Instante | No | — |
| `cupos` | Entero | No | — |
| `estado` | Estado | No | — |

### RESERVA_CUPO

Cupos asignados a una reserva.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `reserva_id` | Id | No | PK, FK → `RESERVA` |
| `disponibilidad_id` | Id | No | PK, FK → `DISPONIBILIDAD` |
| `cantidad` | Entero | No | — |

### PUBLICIDAD

Pieza promocional o patrocinada.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `archivo_id` | Id | Sí | FK → `ARCHIVO_DOCUMENTO` |
| `enlace` | Texto | Sí | — |
| `tipo` | Estado | No | — |
| `patrocinador` | Texto | Sí | — |
| `desde` | Instante | No | — |
| `hasta` | Instante | No | — |
| `estado` | Estado | No | — |

### CAPACITACION

Actividad de formación.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `responsable_id` | Id | No | FK → `USUARIO` |
| `tema` | Texto | No | — |
| `inicio` | Instante | No | — |
| `fin` | Instante | No | — |
| `lugar` | Texto | No | — |
| `estado` | Estado | No | — |

### PARTICIPANTE_CAPACITACION

Inscripción y asistencia.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `capacitacion_id` | Id | No | PK, FK → `CAPACITACION` |
| `usuario_id` | Id | No | PK, FK → `USUARIO` |
| `asistencia` | Estado | No | — |

### REPORTE

Registro de generación de un reporte.

| Atributo | Tipo | Admite nulo | Clave o referencia |
| --- | --- | --- | --- |
| `id` | Id | No | PK |
| `solicitante_id` | Id | No | FK → `USUARIO` |
| `prestador_id` | Id | Sí | FK → `PRESTADOR` |
| `archivo_id` | Id | Sí | FK → `ARCHIVO_DOCUMENTO` |
| `tipo` | Texto | No | — |
| `filtros` | Texto | Sí | — |
| `solicitado_en` | Instante | No | — |
| `estado` | Estado | No | — |

## Reglas de integridad

| Ámbito | Regla |
| --- | --- |
| Identidad | Normalizar el correo antes de comprobar unicidad. Guardar solo el hash de contraseña. El registro público asigna Turista. Solo un administrador autorizado crea Operador/PST. El alta de Administrador sigue un flujo controlado. Validar asignaciones en backend y registrar quién las hizo. |
| Separación por PST | Un operador actúa únicamente mediante una membresía activa y un permiso compatible. Verificar el mismo PST en vínculos entre paquetes, recorridos, descuentos, ofertas, recursos, documentos y archivos privados. En reservas y cotizaciones el PST se obtiene del paquete. La titularidad del paquete se conserva al archivarlo. Un turista accede a sus propios registros. |
| Catálogo | Los pares de cada tabla asociativa son únicos. El orden de estación es único por recorrido, el día por paquete y el orden de ítem por itinerario. El día debe estar dentro de la duración del paquete. Si se indica recorrido, debe coincidir con el destino del paquete. Un ítem apunta a exactamente un alojamiento, actividad o destino. Los servicios deben estar incluidos en el paquete. Un medio se vincula a exactamente un destino, PST, recorrido o paquete y su archivo tiene un propietario compatible. |
| Moneda y cantidades | Usar decimales exactos. Importes no negativos, cantidades de personas y unidades positivas, cupos no negativos, tasas positivas, origen distinto de destino y moneda válida de tres letras. Una tasa aplicada y su moneda de origen deben aparecer juntas. En descuentos porcentuales el valor va de 0 a 100 y la moneda queda vacía. En descuentos fijos la moneda es obligatoria. El fin de cada vigencia o intervalo debe ser posterior al inicio. |
| Cotizaciones | Al emitir, exigir al menos una línea, asignar vigencia y guardar en una transacción las líneas, condiciones, moneda, tasa aplicada, totales y el estado. El orden es único por cotización. Tras emitir, los valores comerciales son inmutables. Un cambio comercial se emite como otra cotización. |
| Reservas | Si se referencia una cotización, validar vigencia, cliente y paquete al usarla. Al confirmar, guardar las líneas acordadas, totales, moneda, tasa, condiciones, seguros y cupos en una transacción. El orden es único por reserva. Impedir cambios directos de los valores acordados tras la confirmación. Mantener la suma de los componentes monetarios coherente con el total según las reglas de redondeo aprobadas. |
| Viajeros y seguros | El viajero pertenece al mismo cliente que la reserva. Un viajero cubierto debe estar asociado previamente a esa reserva. Para cobro por viajero, la cantidad coincide con los viajeros cubiertos. Para cobro fijo por reserva, la cantidad es uno. El importe de los seguros se guarda en la moneda de la reserva. |
| Cupos | Cada disponibilidad identifica exactamente un recurso. Evitar duplicados de recurso y franja y comprobar que el recurso corresponde al paquete. Al confirmar, asignar cupos de forma atómica sin superar la capacidad. Al cancelar, liberar cupos en la misma transacción que cambia el estado. |
| Formatos | La ficha técnica requiere recorrido. La numeración de versiones es única por documento. La ficha exporta las seis secciones de FT-TN-MV-01 y el portafolio los bloques A–D de FRM-POR-MV-02. Las aprobaciones y declaraciones apuntan a la versión revisada o aceptada. Al publicar, mantener inmutable el contenido aprobado, incluyendo la representación de estaciones y riesgos que se incorporó a dicha versión. |
| Historial y archivo | Registrar cada transición de cotización y reserva en su historial, junto con el cambio de estado actual, en una única transacción. Los actores vacíos representan procesos automáticos. Archivar registros de catálogo y cuentas con historial y conservar las referencias. Restringir los archivos privados y aplicar la política de retención a viajeros, evidencias y reportes una vez aprobada. |
| Administración | Publicidad requiere un archivo, un enlace o ambos. RNT se conserva como texto y se valida según el prestador. Definir obligatoriedad y unicidad del RNT con el equipo. |

## Decisiones para validar con el equipo

- Un paquete tiene un destino y, opcionalmente, un recorrido. Un recorrido puede aparecer en varios paquetes. Las membresías permiten varios operadores por PST y varios PST por operador.
- El seguro admite cobro por viajero o por reserva. Queda por confirmar si pueden combinarse productos y modalidades, cómo se calcula el redondeo y cuándo se captura información adicional del viajero.
- La disponibilidad usa franjas por recorrido, alojamiento o actividad. Queda por validar la granularidad por recurso, la política para franjas solapadas y cuándo se retienen cupos. El evento conserva sus cupos como dato de catálogo.
- Los campos definitivos de las secciones de los formatos dependen de los formularios oficiales. Validar también estados, transiciones autorizadas, reglas de retención y si una cotización se puede convertir más de una vez.
- El alcance de esta revisión excluye pagos en línea. El almacenamiento de conversaciones del chatbot depende de una decisión de retención y privacidad.
