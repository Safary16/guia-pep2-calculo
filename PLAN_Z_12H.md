# PLAN Z — 12 HORAS · "El Puerto de las Integrales" v2 (08-12-2026 00:30 → 12:30)
Autor: Safari. Mandato de Seba: "suicidio operativo autorizado, haz literal lo que se te ocurra".
META: 12:30 Seba parte su estudio real con la GUÍA TERMINADA. Valla dura: 11:30 todo listo (1 h buffer).

## DECISIONES RADICALES (lo "profundo")
1. v2 ES LA GUÍA RAÍZ: reemplaza index.html del repo safary16/guia-pep2-calculo. Lo viejo → v1.html
   (enlace "Archivo · Guía de derivadas" abajo). Rollback = git history. Publicado en GH Pages.
2. Un solo producto: MISIONES + LABORATORIO DE SENSORES + ADUANERO + INSPECTOR + FICHA DE VUELO +
   TORRE (¿APTO PARA RENDIR?) + JEFE + FLASH SM-2 + AUDIOS + (si sale) tráiler. Cero companion.
3. Pedagogía nueva (ya en ARQUITECTURA_ARCADE.md+E): medir>leer, clasificar>calcular, cazar>leer,
   autoexplicar>subrayar. Cada widget existe por evidencia, no por adorno.
4. SOLO BLABLADOR para generación (orden Seba). Sympy verifica toda matemática (gate, no opcional).

## ESTADO 00:30
- ✅ contenido.md (744 lín, 30 ejerc, 49/49 sympy) · ✅ visuales.md (10 SVG XML válidos) ·
  ✅ espectaculo_guion.md (5 misiones + jefe) · ✅ modulos_safari.js (Aduanero/Ficha/Vuelo/Torre)
- 🔄 en vuelo: shell del motor · protocolo · OCR scans · audios Drama3 · imágenes FLUX.2
- 📋 en cola: transcripción Whisper clase 11 (minar temario del profe)

## OLEADAS (con checkpoints estrictos: parciales cada ~20 min + escritura incremental)
- O1 (00:30-02:30) cierres: shell, protocolo, OCR, audio, imágenes. Al cerrar → liberan 5 ranuras.
- O2 (02:30) LANZAR: (a) pack.js builder [alias-muse-spark 816B] — traduce contenido+visuales+
  guión+protocolo+OCR a window.PACK (contrato del spec) incl. banco ADUANERO 40 integrales
  clasificadas + micro-drills por error-code; VERIFICA con sympy. (b) Laboratorio de Sensores
  [alias-code]: widget grúa∫v / canal A′ con canvas+sliders, contrato propio SA.Lab.
  (c) transcripción Whisper (si hay ranura). (d) banco flashcards 60 [alias-science].
- O3 (04:30) ENSAMBLE (yo): fusionar shell + pack.js + modulos_safari.js + SA.Lab + media/ en
  index.html único. Auditoría sympy mía de muestra 10% + grep cero '$' LaTeX.
- O4 (06:00) QA VISUAL (alias-code con playwright + yo reviso capturas): móvil 390×844 + escritorio;
  0 errores consola; flujo operador completo (misión 1 → aduano → torre → jefe); checkpoint informe.
- O5 (08:00) PULIDO FINAL: copy, accesibilidad, enlaces, ¿tráiler? (alias-video si aparece).
- O6 (10:00) DEPLOY: git commit+push (old→v1.html), verificación live curl, DOCS DE USO para Seba
  ("esto se usa así las próximas 36 h"), briefing final al chat.
- 11:30 BUFFER · 12:30 Seba estudia. 🦖

## RIESGOS / CONTINGENCIAS
- Subagente muere por output-limit → relanzar 1 vez con escritura incremental (patrón probado hoy).
- pack.js largo → partir en emisiones tema1-5 + merge por mi script.
- FLUX/voz caídos → placeholders SVG/verso impreso; la sustancia NO depende de los medios.
- Todo publicado previamente queda preservado; 'destructivo' = reemplazo de página con rollback git.
