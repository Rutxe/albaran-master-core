# Albaranes Master Core

App web de partes de trabajo y albaranes para Master Core, pensada para tablet en obra.

- Rellena el parte con cliente, localización, trabajo realizado, materiales y jornadas.
- El cliente firma en pantalla en la casilla de conforme.
- Genera un PDF A4 listo para enviar por WhatsApp o correo.
- Los partes se guardan en la propia tablet, con numeración año-serie-número editable: el parte nuevo propone el primer número libre de la serie y el año, reutilizando los huecos de partes borrados.

Los datos de cabecera se configuran en Ajustes dentro de la app.
- Copia de seguridad en Ajustes: exporta los partes de un año concreto o de todos los años, con los ajustes, a un JSON con fecha, compartible por WhatsApp/correo o descargable; avisa en rojo en la app, con botón directo a exportar, cuando se acumulan 10 partes creados o modificados sin exportar (exportar un año solo descuenta los partes de ese año); al importar, fusiona sin duplicar por año-serie-número y avisa de conflictos sin borrar lo existente.
