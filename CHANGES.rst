Changelog
=========


1.27 (unreleased)
-----------------

- Nothing changed yet.


1.26 (2026-12-07)
-----------------

* [FIX] Dependabot: cross-spawn 7.0.6 → 7.1.2 (alertas #74) [Iago López]
* [FIX] Accesibilidad (WCAG 2.2 AA): buscador del mercado, widgets de profesor y codirector y utilidades [Iago López]
  - Mercado: labels del buscador asociados a sus controles, grupos de idioma y palabras clave con nombre, editar e información con nombre accesible, información y «Mostra/Amaga cercador» como <button>, iconos con aria-hidden, «Close» traducido, lang en los botones de idioma.
  - Contraste: error de los widgets #b02a37 y texto gris de píldoras y botones bg-light #5c636a.
  - Widgets de profesor y codirector: «añadir» como <button> con nombre (ya se puede elegir con teclado), label en el buscador del modal, aria-labelledby correcto, autocomplete="off".
  - Utilidades: labels con for/id, confirmaciones como <label>, h1 en import_titulacions, import_ofertes y reset_offers_counter, celdas de estadísticas activables con teclado.
  - locales/ca: corregido un \' que hacía fallar msgfmt.
* [ADD] Vista tfemarket-offers-confirmed-not-assigned y fecha de creación en la exportación CSV [Iago López]
  - Nueva vista sobre el mercado (Manager/WebMaster) que descarga un CSV con las
  ofertas creadas antes de 2026 (?before=AAAA-MM-DD) que siguen en Pública o
  Intranet y tienen alguna solicitud Confirmada.
  - tfemarket-utils-export-csv: columna "Creation date" en ofertas y solicitudes.

1.25 (2026-11-02)
-----------------

* Merge remote-tracking branch 'origin/plone_6_0_15' [pmarinas]
* [FIX] Actualizar dependencias npm para cerrar alertas de Dependabot [Iago López]
*  [Iago López]
* Acotar overrides a la versión mayor que esperan grunt (js-yaml 3) y [Iago López]
* postcss (nanoid 3), y subir los mínimos a las versiones parcheadas. [Iago López]
* [FIX] incluir max_length title and description [pmarinas]
* [SECURITY] una cookie con código Python no se ejecuta y una cookie JSON válida funciona [pmarinas]

1.24 (2026-04-21)
-----------------

* [UPD] Registrar iconos que se usan en los tipos de contenido creados [Iago López]

1.23 (2026-02-11)
-----------------

* [FIX] npm audit [Iago López]
* [FIX] Cambio controlpanel, no pillaba correctamente el contexto [«Iago]

1.22 (2025-06-03)
-----------------

* [FIX] Cache controlpanel [«Iago]

1.21 (2025-02-04)
-----------------

* [FIX] Cambiar formato en la que se muestra el nombre completo del profesor [Iago López]

1.20 (2025-02-03)
-----------------

* [UPD] classes to handle cases with or without sobrenom [Clàudia Andreu]
* Merge branch 'master' of github.com:UPCnet/genweb6.tfemarket [Clàudia Andreu]
* [UPD] class getTeacher to handle cases with/without sobrenom [Clàudia Andreu]
* [FIX] Añadir vista no definida [Iago López]

1.19 (2024-12-10)
-----------------

* [UPD] Estilos error busqueda persona [Iago López]

1.18 (2024-10-08)
-----------------

* [UPD] El campo del correo del estudiante es editable, a veces no nos llegaba el dato y daba errores [Iago López]

1.17 (2024-09-25)
-----------------

* [UPD] Quitar enable_suscribers [Iago López]
* [UPD] Quitar enable_suscribers [Iago López]

1.16 (2024-07-18)
-----------------

* [FIX] Traduccion [Iago López]
* [FIX] Solo un professor no ve por defecto todas sus ofertas [Iago López]

1.15 (2024-07-17)
-----------------

* [UPD] Búsqueda de profesores - permitir encontrar personal con perfil de CONVIDAT [Iago López Fernández]
* [FIX] Busquedas [Iago López]
* [ADD] new checkbox to enable or disable the request button [Clàudia Andreu]
* [UPD] Several changes in TFEMarket [Clàudia Andreu]
* [UPD] Quitar limitacion de que un TFE Teacher no puedo crear sol·licitudes si tmb es TFE Student [Iago López]
* [UPDATE] añadir titulo ofertas tfe [Clàudia Andreu]

1.14 (2024-06-19)
-----------------

* [FIX] Mostrar error de prisma [Iago López]
* [DEL] ipdb [Iago López]

1.13 (2024-06-04)
-----------------

* [ADD] Fix states [Iago López]

1.12 (2024-06-04)
-----------------

* [FIX] Errores TFE [Iago López]

1.11 (2024-05-29)
-----------------

* [ADD] loggers de seguimiento [Iago López]
* [FIX] Recogida del correo de plone [Iago López]
* [UPD] Cambiar funcionalidad al cambiar estados, que devuelva la oferta en la busqueda [Iago López]
* [ADD] Vistas para arreglar todo el tema de las keys [Iago López]

1.10 (2024-04-02)
-----------------

* [FIX] Actions URL [Iago López]

1.9 (2024-03-20)
----------------

* [FIX] Traducciones [Iago López]
* Add .DS_Store in gitignore [Pilar Marinas]

1.8 (2024-02-02)
----------------

* [FIX] suscribers offer [Iago López]

1.7 (2024-01-31)
----------------

* [FIX] Solucionar error al solicitar una oferta [Iago López]
* [UPD] Vista mercado, mejorar alineación ofertas [Iago López]
* [FIX] Vista mercado buscador de Empresa, se repetia el valor de Todas [Iago López]
* [UPD] Campo tipo de oferta obligatorio y sin valor por defecto [Iago López]

1.6 (2024-01-15)
----------------

* Add IDexteritySchema a nuestros contenidos para que si hay imagen haga del plone.app.caching.purge.py el purge class ScalesPurgePaths [Pilar Marinas]
* [FIX] i18n domain workflow [Iago López]

1.5 (2024-01-09)
----------------

* Mantener mejor la búsqueda despues de realizar acciones [Iago López]
* Ver estado de las ofertas deslogueado [Iago López]

1.4 (2023-11-23)
----------------

* [FIX] Collapse buscador ofertas [Iago López]

1.3 (2023-11-20)
----------------

* [FIX] Remove line TODO [Iago López]

1.2 (2023-11-13)
----------------

* Cambios fase de migración [Iago López]
* Fix grunt issues [Ruben Padilla Mateu]

1.1 (2023-09-14)
----------------

* Fix factory [Iago López]
* Cambio de idioma [Iago López]

1.0 (2023-09-12)
----------------

- Initial release.
  []
