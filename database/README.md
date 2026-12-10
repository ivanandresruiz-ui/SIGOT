# Base de datos SIGOT

Esta área contiene el diseño lógico, diagramas, diccionario de datos y, cuando se apruebe el motor, migraciones versionadas.

## Estado

El modelo se encuentra en etapa conceptual. No se ha aprobado todavía el motor de base de datos ni existe un esquema SQL definitivo.

## Entregables

- Diagrama entidad-relación conceptual.
- Diccionario de datos con atributos, tipos, nulabilidad y restricciones.
- Reglas de integridad y cardinalidades.
- Estrategia de historial, estados y borrado lógico.
- Migraciones y datos iniciales después de aprobar el motor.

## Criterios

- Usar claves primarias y foráneas explícitas.
- Evitar duplicación innecesaria.
- Preservar valores históricos de cotizaciones y reservas.
- Separar datos por PST y definir restricciones de acceso desde backend.
- Minimizar datos personales y conservar solo lo necesario.
- No guardar contraseñas en texto plano.
- No crear migraciones hasta que el modelo y el motor estén aprobados.

## Fuente de partida

Consultar `docs/modelo-datos-inicial.md` en la raíz del repositorio y mantener este diseño alineado con los requisitos funcionales aprobados.