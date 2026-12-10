# Análisis funcional inicial de SIGOT

**Estado:** borrador para validación del equipo  
**Fuentes:**  
- *Desarrollo del Sistema Integral de Gestión para Operadores Turísticos (SIGOT).*  
- *Plan de Proyecto y Requerimientos – Plataforma Digital de Turismo de Naturaleza, Madrevieja Videles*, versión 1.0, diciembre de 2026.

## 1. Visión consolidada

SIGOT será una plataforma web para centralizar la promoción, operación y administración de servicios turísticos. El alcance general contempla gestión de operadores y usuarios, destinos, recorridos, paquetes, ofertas, itinerarios, alojamientos, actividades, reservas, seguros, capacitaciones, reportes y atención al visitante.

El documento de Madrevieja Videles concreta una aplicación territorial: un portal para descubrir recorridos y prestadores de servicios turísticos (PST), una herramienta interna de paquetes y cotizaciones y la digitalización de los formatos institucionales de recorridos y portafolios.

**Criterio de integración:** SIGOT es el sistema general; Madrevieja Videles se considera el primer contexto territorial y operativo que orienta el diseño. Los requisitos específicos de ese territorio se incorporarán como capacidades configurables, sin descartar el alcance general de SIGOT.

## 2. Objetivo general

Desarrollar una plataforma web segura, adaptable a móviles y administrable que permita a operadores y prestadores turísticos organizar su oferta, publicar recorridos, estructurar paquetes, cotizar servicios y gestionar la relación con los viajeros.

## 3. Actores y permisos de alto nivel

| Actor | Capacidades principales |
|---|---|
| Visitante no registrado | Consultar inicio, recorridos, destinos, prestadores, ofertas, calendario y chatbot; contactar al PST. |
| Turista registrado | Puede crear su propia cuenta mediante registro público; además de las funciones públicas, puede solicitar cotizaciones o reservas, consultar historial y administrar su perfil. |
| Operador / PST | Cuenta creada exclusivamente por un administrador. Puede administrar perfil y oferta propia; diligenciar ficha técnica y portafolio; gestionar recorridos, paquetes, itinerarios, actividades y cotizaciones. |
| Administrador / OGD / facilitador | Administrar usuarios y roles, validar PST y documentos, aprobar fichas y portafolios, gestionar contenidos, publicidad, reportes y parámetros generales. |

Los permisos definitivos deberán aplicarse en el backend, no solamente ocultando opciones en la interfaz. Un operador solo podrá modificar los recursos que tenga autorizados.

## 4. Módulos del alcance general SIGOT

1. **Usuarios y roles:** registro, autenticación, perfiles, recuperación de acceso, roles y permisos.
2. **Destinos turísticos:** información, ubicación, imágenes y categorías.
3. **Paquetes turísticos:** creación, edición, consulta, asociación de servicios, precio, duración y disponibilidad.
4. **Ofertas y promociones:** vigencia, descuentos y paquetes destacados.
5. **Itinerarios:** actividades ordenadas por día y horario, hoteles y lugares.
6. **Hoteles y actividades:** catálogo reutilizable, tarifas, horarios y disponibilidad.
7. **Reservas:** solicitudes individuales y grupales, viajeros, disponibilidad, valores, estados e historial.
8. **Seguros:** productos o coberturas, costos y asociación con paquetes, reservas o viajeros.
9. **Capacitaciones:** programación, participantes, asistencia e historial.
10. **Reportes:** reservas, ingresos, clientes, paquetes y actividades; filtros y exportaciones.
11. **Chatbot:** preguntas frecuentes, información de destinos y paquetes y derivación a contacto por WhatsApp.

## 5. Componentes prioritarios concretados para Madrevieja Videles

### A. Portal turístico público
- Inicio con presentación del territorio y ofertas destacadas.
- Catálogo de recorridos con filtros por temática, dificultad, duración, precio y PST.
- Detalle de recorrido con descripción, tarifas, incluye/no incluye y galería.
- Directorio y perfil de prestadores.
- Calendario de disponibilidad y eventos.
- Registro e inicio de sesión.
- Chatbot de preguntas frecuentes y contacto por WhatsApp.
- Banners, aliados y patrocinadores administrables.
- Contacto directo con cada PST.

### B. Gestión de paquetes y cotización
- CRUD de paquetes, hoteles y actividades.
- Itinerarios ordenados por día y hora.
- Seguro opcional con valor adicional.
- Cálculo automático según precio por persona, cantidad, seguro y descuentos.
- Descuentos porcentuales o fijos y reglas por grupo, colegio, agencia o temporada.
- Conversión COP/USD con tasa configurable o fuente confiable.
- Seguimiento de actividades y responsables.
- Reportes filtrables y exportables a Excel/PDF.
- Cotización descargable en PDF.

### C. Digitalización de formatos
- Formulario de Ficha Técnica de Recorrido (FT-TN-MV-01), conservando sus seis secciones.
- Estaciones dinámicas, matriz de riesgos y lista de alistamiento.
- Formulario del Portafolio de Servicios (FRM-POR-MV-02), bloques A a D.
- Carga de logotipos y fotografías con autorización de uso.
- Declaración de veracidad y aceptación/fecha.
- Flujo PST envía → administrador revisa → publicación en catálogo.
- Exportación a PDF/Word con formato institucional.
- Alertas de vencimiento de RNT, pólizas y tarjeta de guía.

## 6. Requisitos no funcionales

- Seguridad: contraseñas almacenadas con algoritmo específico para contraseñas (Argon2id o BCrypt), control de acceso por roles y protección de sesiones.
- Privacidad: aviso y autorización para tratamiento de datos personales conforme a la normativa colombiana aplicable.
- Integridad: validación tanto en frontend como en backend y restricciones en base de datos.
- Usabilidad: interfaz en español, sencilla para prestadores con poca experiencia digital.
- Adaptabilidad: diseño responsive, priorizando uso desde celulares.
- Rendimiento: optimización de imágenes y carga eficiente en conexiones limitadas.
- Mantenibilidad: código modular, documentado y contenidos editables.
- Disponibilidad: despliegue estable, respaldos y recuperación.
- Accesibilidad: navegación clara, etiquetas y contraste adecuados.

## 7. Reglas de negocio iniciales

1. Un visitante puede explorar el portal sin registrarse.
2. Cualquier persona puede registrarse públicamente como turista.
3. El registro público nunca permitirá asignarse el rol de operador/PST ni el de administrador.
4. Las cuentas de operador/PST serán creadas exclusivamente por un administrador autorizado.
5. La creación de cuentas de administrador también estará restringida a un procedimiento administrativo autorizado; no habrá auto-registro de administradores.
6. Para cotizar o solicitar una reserva se exigirá autenticación, según el flujo final aprobado.
3. Un PST administra su perfil y los recursos que le pertenecen; el administrador valida y publica.
4. Una ficha o portafolio enviado no se publica automáticamente: requiere revisión administrativa.
5. El precio final debe detallar precio base, cantidad de personas, seguro, descuento, moneda y total.
6. Las tasas de cambio utilizadas en una cotización deben quedar registradas para poder reproducir el cálculo posteriormente.
7. Las tarifas y condiciones deben conservarse como referencia en la cotización emitida, aunque luego cambie el catálogo.
8. Los estados de reserva y de actividad deben tener transiciones controladas y trazables.

## 8. Fases recomendadas

1. Validar alcance, actores, reglas y puntos pendientes.
2. Diseñar prototipos y navegación.
3. Configurar base técnica, persistencia, autenticación y permisos.
4. Implementar primero los formatos digitales (C) y la gestión de paquetes/cotización (B), como prioriza el documento territorial.
5. Implementar el portal público (A) conectado a los datos aprobados.
6. Integrar los demás módulos generales de SIGOT.
7. Probar cálculos, permisos, formularios, dispositivos móviles y seguridad.
8. Capacitar, publicar y dar seguimiento.

## 9. Decisiones acordadas y pendientes de validación

### Acordado para la primera versión
- Registro público habilitado para cualquier persona únicamente con el rol de turista.
- Las cuentas de operadores/PST serán creadas exclusivamente por administradores; no existirá auto-registro ni autoasignación de ese rol.
- La asignación del rol de administrador no estará disponible desde el registro público.
- No se desarrollarán pagos en línea, pasarela de pagos ni procesamiento de tarjetas.
- Sí se desarrollarán solicitudes de reserva y cotizaciones sin cobro dentro de SIGOT, con estados, historial y contacto con el PST por WhatsApp cuando corresponda.
- El chatbot forma parte del alcance funcional; su modalidad técnica (FAQ administrada, IA o enfoque híbrido) se definirá en el diseño.
- La prioridad de ingeniería será construir un backend seguro y mantenible y un frontend profesional, responsive y conectado a funcionalidades reales.

### Pendiente de validación
- ¿El seguro se cobra por persona o como valor fijo por paquete? ¿Se permitirán ambas modalidades?
- ¿El módulo de paquetes lo usarán únicamente operadores/PST o también el turista?
- ¿La conversión COP/USD usará una tasa manual administrada o una fuente externa? ¿Qué tasa y fecha se mostrarán?
- ¿El chatbot comenzará con preguntas frecuentes administradas, IA generativa o un enfoque híbrido?
- ¿La publicidad será de banners/patrocinadores, promoción de PST o ambas?
- ¿Qué campos, validaciones y plantillas exactas de FT-TN-MV-01 y FRM-POR-MV-02 deben respetarse?
- ¿Qué motor de base de datos, hosting, presupuesto y plazo aprueba el equipo?

No se implementarán decisiones de alto impacto que sigan abiertas sin validarlas primero.
