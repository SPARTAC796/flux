# FLUX — guía rápida

- Episodios: pon el guion en `content/episodes/<arco>/epXX.md` y regístralo en `content/episodes.json`.
- Formato del guion (Markdown): `# Título`; escenas `## INT. LUGAR - DÍA`; personaje en MAYÚSCULAS en su línea y debajo su diálogo (o `@Nombre`, o `NOMBRE: texto`); `(acotación)`; `> CORTE A:` para transiciones; el resto es descripción. Una línea en blanco termina el diálogo.
- Personajes, universo, comunidad y "sobre": edita `content/site.json`.
- Biblia del Flujo: añade cada investigación en `content/biblia/` y regístrala en `content/biblia/index.json` con id, title, discipline, authors, date, abstract, file. Admite tablas, `$ecuaciones$` y `$$ecuaciones$$` (LaTeX).
- Imagen para redes: añade `assets/og.png` (1200×630).
