# FLUX — guía rápida

- Episodios: pon el guion en `content/episodes/<arco>/epXX.md` y regístralo en `content/episodes.json`.
- Formato del guion (Markdown): `# Título`; escenas `## INT. LUGAR - DÍA`; personaje en MAYÚSCULAS en su línea y debajo su diálogo (o `@Nombre`, o `NOMBRE: texto`); `(acotación)`; `> CORTE A:` para transiciones; el resto es descripción. Una línea en blanco termina el diálogo.
- Personajes, universo, comunidad y "sobre": edita `content/site.json`.
- Biblia del Flujo: añade cada investigación en `content/biblia/` y regístrala en `content/biblia/index.json` con id, title, discipline, authors, date, abstract, file. Admite tablas, `$ecuaciones$` y `$$ecuaciones$$` (LaTeX).
- Imagen para redes: añade `assets/og.png` (1200×630).

## Rediseño de diciembre
- Abre `index.html` para previsualizar; en GitHub Pages se leen los archivos de `content/` directamente.
- `js/preview-data.js` es una copia para la vista sin servidor; si editas los textos, actualiza esa copia para la vista local.
- Conserva la estructura de carpetas. La copia original no incluía analíticas; si tu repositorio actual las incluye, conserva su fragmento de código al publicar.
- El episodio 3 está marcado como borrador, sin texto publicado.

## Navegación independiente
- Inicio muestra la portada y un directorio breve; cada opción abre su propia vista (`#/personajes`, `#/historia`, `#/universo`, `#/biblia`, `#/comunidad`, `#/sobre`). Las rutas funcionan con el botón Atrás del navegador y se pueden compartir en GitHub Pages.
