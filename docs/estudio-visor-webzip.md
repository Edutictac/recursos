# Estudio: integrar el Visor Web-ZIP en Recursos

Fecha: 2026-11-30 · Estado: aceptado; fase 1 desplegada en https://visor.edutictac.es (fork `807d85a`)

## Objetivo

Que el profesorado pueda añadir a Recursos aplicaciones hechas con **un único
archivo HTML** o paquetes **ZIP/SCORM** (también eXeLearning `.elpx`, H5P y
carpetas web), y que se abran dentro del visor que Recursos ya tiene, sin
alojamiento externo.

## Lo que ya existe

### En Recursos (`recursos` + `recursos-api`)

| Pieza | Dónde | Qué aporta |
|---|---|---|
| Visor en diálogo | `scripts/external.js` (iframe), `scripts/flash.js` (Ruffle), `scripts/jclic.js` | Modal con pantalla completa (tecla F) y cierre; se elige en `ResourceCard.vue` según `game.format` |
| Formatos incrustados | `ResourceCard.vue:25` | `jclic`, `eduhoot`, `llibres`, `educrea` y Flash se abren en el modal; el resto, en pestaña nueva |
| Subida del profesorado | `POST /api/teacher/documents` (`main.py:625`) | Ya guarda archivos en `/var/lib/recursos-api/documents`, con extensión permitida, límite de 25 MB y fila `teacher-upload` en `resources` |
| HTML aislado | `app/educrea.py` (`CSP`, `/api/educrea/public/{key}/index.html`) | Precedente exacto: HTML de terceros servido con `Content-Security-Policy: sandbox allow-scripts` y `nosniff` |
| Validación ZIP/SCORM | `app/providers/scorm.py` | `validate_zip` (tamaño, zip bomb, zip slip, profundidad), `parse_imsmanifest`, `detect_scorm_version`, con tests |
| Propuestas y revisión | `Proposal.vue`, `/api/submissions`, `Reviews.vue` | Flujo docente → revisión admin → catálogo |

### En el Visor Web-ZIP (fork `sasogu/visor-webzip.github.io`, v3.7.5, AGPL-3.0)

- Descarga el ZIP en el navegador, lo descomprime con fflate, lo guarda en
  IndexedDB y lo sirve con un Service Worker bajo `/site/<id>/`.
- Detecta eXeLearning, SCORM 1.2/2004 (lee `imsmanifest.xml` y genera un índice),
  H5P, PDF/DOCX, carpetas web y HTML suelto.
- Modo `?url=…&embed=1` pensado para iframe, con ajuste de altura por `postMessage`.
- **Limitaciones para nuestro caso:**
  - Para saltarse CORS usa `corsproxy.io`, `cors.eu.org` y un Google Apps Script;
    fuera del sitio oficial el GAS se desactiva (`config.js`). Además, envía las
    URL a terceros, lo que va contra la línea de privacidad de EduTicTac.
  - Carga fflate, H5P y PDF.js de CDN (jsDelivr, unpkg) y las fuentes de Google Fonts.
  - **No tiene runtime SCORM**: no expone `window.API` ni `API_1484_11`. Los paquetes
    que llaman a `LMSInitialize` muestran el aviso «no se encuentra la API» o no
    guardan el progreso.
  - `app.js` + `i18n.js` suman unas 12 000 líneas; es una app completa (gestor,
    restricciones, QR, compartir), no un componente.

La licencia es compatible: EduTicTac publica el código con AGPL.

## Opciones

### A. Solo enlace al visor público

El docente propone la URL del ZIP en su nube; Recursos guarda un enlace a
`visor-webzip.github.io/?url=…&embed=1`.

- A favor: cero desarrollo.
- En contra: depende de un sitio ajeno, de proxys públicos y del Google del autor;
  el recurso desaparece si el docente mueve el archivo; no se puede revisar lo que
  se publica. **Descartada.**

### B. Recursos aloja y sirve el contenido extraído (sin visor)

`recursos-api` recibe el HTML/ZIP, lo valida, lo descomprime y lo sirve como
estático.

- A favor: control total, sin dependencias.
- En contra: hay que reescribir la detección de formatos que el visor ya resuelve
  (eXe, H5P, índice SCORM, PDF), y servir HTML arbitrario exige un origen aislado.

### C. Híbrida (recomendada): Recursos almacena, el visor reproduce

1. **Almacén en `recursos-api`.** Ampliar la subida docente para aceptar `.html`,
   `.htm`, `.zip`, `.elpx` y `.h5p`. Se guarda **el archivo tal cual** (no se
   descomprime en el servidor): solo se valida con `validate_zip` y, si hay
   `imsmanifest.xml`, se extraen título, versión SCORM y punto de entrada para la
   ficha. Un HTML suelto se valida como texto UTF-8 y se envuelve, si hace falta,
   en un ZIP con `index.html` para que el visor lo trate igual.
2. **Visor propio en un subdominio sin cookies**, por ejemplo
   `visor.edutictac.es`, desplegado desde el fork:
   - `config.js` sin GAS y sin proxys; solo acepta descargas de
     `recursos.edutictac.es/api/packages/…` (lista de orígenes permitidos).
   - fflate, H5P standalone y PDF.js servidos en local (como ya hicimos con Ruffle
     en `scripts/fetch-ruffle.mjs`), sin Google Fonts.
   - Añadir un **runtime SCORM mínimo** (1.2 y 2004) que guarde `cmi.*` en el
     `localStorage` del visor, para que los paquetes no fallen al arrancar. En una
     fase posterior podría enviar `cmi.core.score`/`completion` a Recursos para las
     asignaciones al alumnado que ya existen (`/api/teacher/activity-assignments`).
3. **Catálogo.** Nuevo `format: "webzip"` (o `html`/`scorm` según detección) en
   `resources`; `ResourceCard.vue` lo añade a `embedded` y `open()` llama a
   `openIframeDialog("https://visor.edutictac.es/?url=<paquete>&embed=1", título)`.
   El modal, la pantalla completa y la tecla F ya funcionan.
4. **Publicación.** El docente publica directamente; aparece en «Mis
   publicaciones» y en el catálogo. Los administradores pueden ocultarla con la
   acción que ya existe (`/api/admin/resources/hide`).

**Por qué el visor en un subdominio propio y no dentro de Recursos:** el contenido
subido ejecuta JavaScript arbitrario. Si se sirviera desde `recursos.edutictac.es`,
podría llamar a `/api/…` con la sesión del docente o del admin. En
`visor.edutictac.es`, sin cookies y con `frame-ancestors` limitado a los dominios de
EduTicTac, solo puede tocar el almacenamiento del propio visor. Al ser del mismo
sitio (`edutictac.es`), IndexedDB y el Service Worker funcionan dentro del iframe
sin las restricciones de terceros que el README del visor avisa.

Para máxima separación, el visor podría ir en un dominio registrable distinto
(como hacen Moodle o GitHub con `usercontent`), pero las cookies de Recursos son
`HttpOnly` y `SameSite=Lax`, y el `fetch` desde otro subdominio a la API no lleva
credenciales si la API no responde con `Access-Control-Allow-Credentials`. El
subdominio basta si se cumple eso; conviene comprobarlo con un test.

## Seguridad y límites

- Tamaño: **20 MB por paquete**, con los límites de `MAX_ZIP_UNCOMPRESSED`,
  `MAX_ZIP_FILES` y `MAX_ZIP_DEPTH` ya definidos.
- Descarga de paquetes: pública mientras el recurso esté activo; oculto, 404.
- Versiones: el visor de EduTicTac no tiene Apps Script y no detecta cambios, así
  que cada versión de un paquete se sirve en una URL distinta (con su hash).
- H5P: el visor no consulta api.h5p.org; la subida rechaza H5P sin bibliotecas.
- Cabeceras del paquete: `Content-Type: application/zip`, `nosniff`,
  `Content-Disposition: attachment` y CORS solo para `https://visor.edutictac.es`.
- Visor: `Content-Security-Policy` con `frame-ancestors` de los dominios EduTicTac,
  sin cookies, sin analítica.
- Licencia y datos personales: la ficha pide licencia y avisa de que el paquete
  será público y no debe contener datos del alumnado.

## Plan por fases

1. **Visor propio** (1–2 días): desplegar el fork en `visor.edutictac.es`, quitar
   GAS/proxys, dependencias en local, lista de orígenes permitidos. Probar con los
   ejemplos del repositorio (`tetris.zip`, H5P, documentos).
2. **Almacén de paquetes** (1–2 días): endpoint de subida y descarga, validación con
   `validate_zip`/`parse_imsmanifest`, tests de zip slip, zip bomb y permisos.
3. **Catálogo y propuesta** (1 día): formato nuevo en `ResourceCard.vue`, campo de
   archivo en `Proposal.vue`, previsualización en `Reviews.vue`, textos ES/VA en
   `i18n.js`, tests Playwright y subida de `CACHE_NAME` del Service Worker.
4. **Runtime SCORM** (1 día): API 1.2/2004 mínima en el visor; probar con un paquete
   de eXeLearning exportado como SCORM y otro de un generador externo.
5. **Opcional:** enviar calificaciones SCORM a las asignaciones del alumnado y
   proponer el runtime SCORM al repositorio original del visor.

## Decisiones tomadas (2026-11-30)

1. Subdominio del visor: `visor.edutictac.es`.
2. Solo suben docentes con sesión.
3. El docente publica directamente, sin revisión previa.
4. Tamaño máximo por paquete: 20 MB.

## Estado

- **Fase 1 hecha.** Fork `~/github/web/visor-webzip`, commit `807d85a` (GitHub y
  Forgejo `Edutictac/visor-webzip`), ADR 3 del fork. Desplegado en `/var/www/visor`
  del VPS con certificado propio. Sin peticiones a terceros, comprobado con Playwright.
- **Fase 2 hecha.** `recursos-api` `117ac33`: `app/packages.py`, proveedor
  `teacher-package`, 14 tests. Detalle en el README de la API.
- **Fase 3 hecha.** `recursos` `6e83b09`: botón «Publicar un recurso», diálogo
  `src/account/PackageUpload.vue` con «Mis recursos publicados» (abrir, sustituir,
  retirar) y apertura de las tarjetas en el visor. Test `tests/browser/packages.spec.js`.
- **Pendiente:** fase 4 (runtime SCORM en el visor) y monitor de disponibilidad.
