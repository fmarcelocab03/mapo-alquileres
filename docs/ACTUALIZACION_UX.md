# Actualización de experiencia de usuario · 30 de noviembre de 2026

Esta entrega adapta el material académico de UX a MAPO. Parte del último paquete completo y conserva las funciones implementadas. No publica el sitio ni ejecuta cambios en Supabase remoto.

## Ya estaba implementado y se conserva

- Acceso, registro, recuperación y preferencia de movimiento reducido.
- Detalle, solicitud por días o meses y validación de disponibilidad desde la base.
- Perfil con foto, nombre, celular, DNI, ciudad y cambio de correo confirmado.
- Favoritos, reservas, detalle propio, cuotas, saldo y resumen imprimible.
- Galería del edificio administrable, fotos por categoría y contenido editable.
- Ayuda, contacto, condiciones y tablero administrativo con sus operaciones.

## Añadido en esta entrega

| Mejora | Comportamiento | Archivos |
| --- | --- | --- |
| Huéspedes en Inicio | Filtra capacidad y envía la cantidad a la consulta de disponibilidad; inicializa el selector de la ficha. | `web/index.html`, `web/script.js`, `web/estancia.js` |
| Presupuesto | Límite opcional por noche o mes; se aclara que no es el total de la estancia. Cambiar de modalidad limpia el límite. | `web/index.html`, `web/script.js` |
| Errores junto al campo | Fechas, huéspedes, importes, correo, teléfono y DNI. Foco en el primer error y descripción accesible; limpiar filtros borra los avisos. | `web/ux.js` |
| Orientación | Pasos visibles en ficha y solicitud; se mantiene la línea de seguimiento que ya existía después de enviar. | `web/estancia.js`, `web/ux.js` |
| Control del acceso | Omitir presentación y saltar al contenido con teclado. Se conserva la comprobación de sesión. | `web/index.html`, `web/script.js`, `web/ux.js` |
| Legibilidad e interacción | Texto y campos mayores, controles principales de al menos 44 px de alto, foco y color principal ajustados. | `web/ux.css`, `web/admin.html` |
| Documentación | Mapas teóricos, adaptación práctica y manual de huésped y administrador. | `docs/` |

## Base de datos e instalación

No se añadió una migración 8. Las siete migraciones incluidas son idénticas a las de la versión anterior. Las funciones nuevas usan campos y consultas que ya existían. Si tienes las siete versiones aplicadas, solo actualiza la web y la documentación con `ACTUALIZAR.cmd`, conserva tu `web/config.js` y vuelve a publicar con el procedimiento de `GUIA_ENTREGA.md`. Si aún te faltan las migraciones 6 o 7, aplica únicamente las pendientes como explica esa guía.

## Comprobaciones de esta actualización

- Sintaxis de todos los JavaScript propios: correcta.
- Comparación binaria de los siete SQL con el paquete anterior: idénticos.
- 19 casos automatizados de validación y navegación con DOM sintético: correctos. Incluyen huéspedes fraccionarios/cero, presupuesto negativo/precisión, intervalo de fechas, modo mensual, correo, celular, DNI opcional y con ceros, bloqueo de envío inválido, descripción del error, foco, limpieza y pasos.
- Navegador con cliente de datos controlado: búsqueda por capacidad y presupuesto diario/mensual; búsqueda sin resultados; error de fechas; error de celular; solicitud válida y pantalla de recepción; presentación omitible; vista móvil a 393 px y panel administrativo.
- El ensayo móvil observado no tuvo desbordamiento horizontal. No se afirma cumplimiento integral de WCAG.

Estas verificaciones no constituyen una prueba con usuarios reales. Tampoco reemplazan la aceptación de Auth, Storage y permisos con el Supabase instalado. La prueba no añadió cuentas, fotos ni reservas a la base real.

## Archivos para la presentación

- `Mapas_UX_A4_Doble_Cara.pdf`: dos páginas A4, una por cara; imprimir al 100 % y voltear por borde largo.
- `Aplicacion_Practica_UX_MAPO.docx`: adaptación de las secciones 6–10 del material, matriz de cambios, personas hipotéticas, empatía, recorrido, arquitectura, wireframes y protocolo de evaluación.
- `Manual_Usuario_MAPO.docx`: pasos de uso del huésped y del administrador, incluido acceso desde la laptop.

Las cifras de CompuAndes no se presentan como resultados de MAPO. No se realizó investigación con participantes ni se añadieron cobros en línea, SUNAT o funciones de una tienda de computadoras.
