# Modelo de datos inicial de SIGOT

**Estado:** conceptual; no es todavía un esquema SQL definitivo.

El modelo combina las entidades generales de SIGOT con las necesidades operativas de Madrevieja Videles. Las tablas y atributos definitivos se establecerán después de validar formularios, reglas y cardinalidades.

## 1. Identidad y acceso

- **Usuario:** identificador, nombres, apellidos, correo, teléfono, hash de contraseña, estado y fechas.
- **Rol:** nombre y descripción.
- **Permiso:** código y descripción de una capacidad.
- **UsuarioRol:** relación entre usuarios y roles, si se requiere más de un rol por usuario.

### Política de creación de cuentas acordada
- El formulario público de registro crea únicamente cuentas con rol **Turista**.
- Las cuentas con rol **Operador/PST** son creadas desde el panel administrativo por un administrador autorizado.
- El rol **Administrador** no puede obtenerse mediante registro público ni autoasignación; su alta debe realizarse mediante un procedimiento administrativo controlado.
- El backend debe validar estas reglas en cada operación de creación y asignación de roles; no basta con ocultar opciones en el frontend.
- **RolPermiso:** permisos asociados a cada rol.
- **Prestador (PST):** usuario o cuenta responsable, razón social/nombre, RNT, contacto, historia, sello diferencial, estado de validación y datos institucionales.
- **DocumentoPrestador:** tipo, número/referencia, archivo, fecha de vencimiento y estado de revisión.

## 2. Catálogo turístico

- **Destino:** nombre, descripción, ubicación, estado y medios.
- **Categoría:** clasificación temática.
- **Recorrido:** prestador responsable, destino/lugar, nombre, descripción, duración, dificultad, capacidad, tarifas y estado de publicación.
- **RecorridoCategoría:** relación muchos-a-muchos entre recorridos y categorías.
- **Estación:** recorrido, orden, tiempo, recurso focal, técnica interpretativa y responsable.
- **Riesgo:** recorrido, descripción, nivel, prevención y protocolo de reacción.
- **Hotel/Alojamiento:** prestador, nombre, ubicación, descripción, tarifa y disponibilidad.
- **Actividad:** prestador, nombre, descripción, precio, horario y estado.
- **Medio:** archivo, tipo, descripción, autorización de uso y relación con recorrido, prestador o paquete.

## 3. Paquetes, itinerarios y cotizaciones

- **Paquete:** prestador, nombre, descripción, recorrido/lugar, precio base, duración, moneda y estado.
- **PaqueteHotel:** asociación entre paquete y alojamiento.
- **PaqueteActividad:** asociación entre paquete y actividad.
- **Itinerario:** paquete, día/orden, horario y descripción.
- **ItinerarioItem:** elemento ordenado del itinerario, con referencia a hotel, actividad o lugar.
- **Descuento:** tipo (porcentaje/valor), vigencia, condiciones y estado.
- **PaqueteDescuento:** descuentos aplicables y reglas.
- **TasaCambio:** moneda origen/destino, valor, fecha, fuente y responsable de actualización.
- **Cotización:** cliente, paquete, fecha, número de personas, moneda, subtotal, seguro, descuento, total, tasa aplicada, vigencia y estado.
- **CotizaciónDetalle:** conceptos, cantidades, valores unitarios y totales congelados al emitir.
- **SeguimientoActividad:** actividad/itinerario, estado, responsable y fechas.

## 4. Reservas y viajeros

- **Reserva:** cliente, cotización de origen cuando exista, paquete, fecha de solicitud/salida, cantidad de personas, estado y valores acordados.
- **Viajero:** datos mínimos necesarios del participante.
- **ReservaViajero:** relación entre reserva y viajeros.
- **Seguro:** proveedor/producto, cobertura, condiciones y costo.
- **ReservaSeguro:** seguro contratado, modalidad de cobro, cantidad y valor aplicado.

La cotización y la reserva deben conservar una fotografía de los valores acordados. No se deben recalcular documentos históricos usando las tarifas actuales del catálogo.

## 5. Formatos institucionales y aprobación

- **FichaTecnica:** recorrido, versión, estado, autor y fechas; contiene las seis secciones del formato FT-TN-MV-01.
- **PortafolioServicio:** prestador/recorrido, versión, estado, autor y fechas; refleja los bloques A-D del FRM-POR-MV-02.
- **Estación** y **Riesgo** pueden relacionarse con la ficha técnica, evitando duplicar datos.
- **Aprobacion:** tipo de documento, revisor, decisión, observaciones y fecha.
- **DeclaracionAceptacion:** documento, usuario, texto/versión aceptada, fecha y evidencia de aceptación.
- **ArchivoDocumento:** metadatos, ubicación segura, tipo y tamaño.

Conviene versionar fichas y portafolios para conservar el contenido que fue aprobado y publicado.

## 6. Administración y comunicación

- **Oferta:** paquete, título, descripción, descuento, fechas y estado.
- **Evento:** título, fechas, lugar, cupos y estado.
- **Disponibilidad:** recurso/recorrido, fecha, cupos y estado.
- **Publicidad:** tipo, imagen/enlace, vigencia, patrocinador y estado.
- **Capacitación:** tema, fecha, horario, lugar y responsable.
- **ParticipanteCapacitacion:** capacitación, usuario/participante y asistencia.
- **Reporte:** registro de generación, tipo, filtros, solicitante y archivo resultante; los indicadores pueden calcularse desde datos transaccionales.
- **ConversacionChat / MensajeChat:** solo si se decide conservar conversaciones; definir retención y privacidad antes de almacenar mensajes.

## 7. Relaciones principales

- Un usuario puede tener uno o varios roles; un rol contiene varios permisos.
- Un PST puede publicar muchos recorridos, paquetes, actividades y alojamientos.
- Un recorrido puede tener muchas estaciones, riesgos, categorías y medios.
- Un paquete puede contener varios hoteles, actividades e ítems de itinerario.
- Un cliente puede crear varias cotizaciones y reservas.
- Una reserva puede incluir varios viajeros y cero o varios seguros.
- Una ficha técnica y un portafolio pueden tener varias versiones y revisiones.
- Una capacitación puede tener muchos participantes.
- Una oferta puede aplicar a uno o varios paquetes, según regla que se defina.

## 8. Restricciones e integridad recomendadas

- Correo normalizado y único cuando sea identificador de acceso.
- RNT y documentos con validación y estado; no asumir que todo PST tiene los mismos documentos sin revisar reglas.
- Claves foráneas para todas las asociaciones.
- Restricciones para evitar cantidades negativas, precios inválidos y fechas incoherentes.
- Transacciones para emitir cotizaciones y confirmar reservas.
- Estados definidos mediante catálogo o enumeraciones controladas.
- Borrado lógico para información que tenga historial o relaciones.
- Guardar moneda y tasa aplicada en cotizaciones.
- Control de acceso por PST para separar datos de prestadores diferentes.

## 9. Pendientes antes del diagrama entidad-relación

1. Definir si recorrido y paquete son conceptos separados o si un paquete siempre parte de un recorrido.
2. Confirmar modalidad de reserva y si habrá pagos en línea.
3. Confirmar si el seguro se cobra por persona, paquete o ambas.
4. Definir si un usuario puede pertenecer a varios PST.
5. Confirmar campos obligatorios de FT-TN-MV-01 y FRM-POR-MV-02.
6. Definir reglas de capacidad, disponibilidad y calendario.
7. Definir retención de documentos, imágenes y datos personales.

Este documento no crea todavía tablas físicas. El siguiente paso será construir el diagrama entidad-relación después de resolver los puntos que afectan cardinalidades y reglas de cálculo.
