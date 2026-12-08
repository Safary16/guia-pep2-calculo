# ARQUITECTURA DEL ARCADE — "MISIÓN FINAL: EL PUERTO DE LAS INTEGRALES"
Diseño de Safari (07-12-2026). Guía para PEP 2 Cálculo USACH, mié 09-12.
Fuente de verdad matemática: `content/contenido.md` (30 ejercicios, 49/49 verificados sympy).
Visuales: `content/visuales.md` (SVG pack). Narrativa/protocolo: `content/espectaculo.md`.

## Tesis didáctica ("Del muelle a la fórmula")
1. Primero el fenómeno portuario (contenedor, grúa, inventario de patio), después la lógica en
   palabras, recién ahí la matemática en Unicode. Nunca al revés. PROHIBIDO LaTeX (cero $...$).
2. El error es el currículo: el motor NO dice "mal, era X" — DIAGNOSTICA el error con una
   taxonomía y dispara una mini-clase SOBRE ese error. Ver "Motor de diagnóstico".
3. Retrieval antes que lectura: cada misión abre con "Recuperación a ciegas" (2 minutos,
   sin mirar) ANTES del briefing.
4. Desvanecimiento: 3 fases por método — ① ejemplo completo comentado, ② mismo método con UN
   paso en hueco (el alumno lo rellena), ③ solo el enunciado.
5. Detección de anomalías ("Inspector de contenedores"): soluciones ya hechas CON UN ERROR
   PLANTADO que hay que encontrar y corregir. Es lo más parecido a detectar incidencias en
   torre: patrón-de-error que se aprende cazándolo, no leyéndolo.

## Estructura de la página (single-file HTML, móvil primero, dark #0b1220)
- **Campaña** (timeline del protocolo 3 días de espectaculo.md, checkboxes con persistencia
  localStorage, bloques de 25-45 min; botón "¿Qué hago ahora?" que marca el siguiente bloque).
- **5 Misiones** (una por tema: sustitución u · por partes · TFC · integral definida · áreas):
  Cada misión = [Recuperación a ciegas] [Briefing portuario (espectaculo.md)] [SVG vivo]
  [Concepto: contexto→lógica→matemática (contenido.md)] [3 fases desvanecidas] [Ejercicios 🟢🟡🔴
  con Verificar + diagnóstico] [Inspector: 2 errores plantados] [Así se escribe en la prueba]
  [Trampas] → al completar: rango XP (Sobrecargo→Capitán→Almirante del Puerto).
- **Minijefe**: área entre parábolas (tipo prueba). **JEFE FINAL**: mezcla intercalada cronometrada
  de 6 ítems (2 por partes, 1 sustitución, 1 TFC, 1 definida, 1 áreas) + post-mortem automático
  que mapea cada fallo a su error-code y dice QUÉ repasar hoy.
- **Taller**: los 30 ejercicios completos con solución paso a paso (contenido.md) en <details>.
- **Barra fija de repaso espaciado**: SM-2 lite en localStorage sobre flashcards; badge "Repaso
  del día: N tarjetas".

## Motor de diagnóstico de errores (el corazón)
Taxonomía de error-codes (usar EXACTAMENTE estos códigos en data, campo `err`):
- E-FOND: F(a)−F(b) en vez de F(b)−F(a) (sentido del intervalo).
- E-BOUND: al cambiar el orden de los límites no cambió el signo.
- E-SIGN: área firmada vs área geométrica (firmas debajo del eje restan).
- E-U: sustitución incompleta (olvidó transformar dx→du/dx, o dejó una x suelta).
- E-LIATE: u/dv mal elegidos en por partes (LIATE invertido).
- E-ALG: aritmética/álgebra de cálculo final (signos, denominadores).
- E-TFC: confundir derivar con integrar al aplicar TFC 1/2.
- E-PRIM: primitiva mal encontrada (regla de potencias/Tabla mal usada).
Flujo: `Verificar` compara la respuesta normalizada (quita espacios; acepta ½|0.5, √|sqrt raíces
como texto Unicode) contra `resp`. Si falla → el motor pregunta "¿Dónde te trabaste?" con botones
[Pasar directo al resultado] [Elegir u y dv] [Hacer la cuenta] [Llegué a un resultado distinto] →
cada ruta conduce a una mini-clase del error-code asociado + 1 micro-ejercicio del mismo patrón.
Si responde bien al micro-ejercicio, el ítem da XP completo igual (el error se pagó aprendiendo).
Verificación secundaria: contar errores por code → el post-mortem muestra "Tu error dominante
hoy: E-LIATE (4) → Repasar: Caja de herramientas LIATE".

## SVGs vivos (transformar los estáticos de visuales.md)
- Riemann: slider n (4→200) redibuja rectángulos y muestra ΣAᵢ convergiendo al valor exacto.
- Sensor A(x)=∫aˣ f(t)dt: slider x con la zona que "crece" + contador (formato: TEUs embarcados,
  1 unidad² = 1 TEU) + lectura A(x) en vivo y a(x) debajo como "derivada = flujo instantáneo".
Todo SVG: viewBox propio, sin CSS externo dentro, labels legibles en móvil.

## Interacción/estado
- Estado en localStorage: XP por misión, ejercicios OK, plantados cazados, flashcards SM-2
  (efectividad + próxima fecha), días de la campaña marcados. Botón "Reiniciar campaña".
- Cero dependencias externas (sin CDNs): todo inline, funciona offline, ágil en teléfono.

## EL ADUANERO (juego estrella — ley del examen: clasificar ANTES que calcular)
Tres cintas transportadoras (SUSTITUCIÓN · POR PARTES · NINGUNA/otra) con un escáner de aduana.
Pasan integrales; el jugador clasifica con 3 botones grandes en 90s (combo x5, fallo -3s).
Al final: tabla de confusiones (qué método confundiste con cuál) → asigna 1 micro-drill del par
confundido. IDs del banco usan los ejercicios de content/ (campo `clasif`: sustitucion|partes|ninguna).

## FICHA DE VUELO DE ERRORES (post-mortem estilo incidente operativo)
Tras Jefe/cada sesión: ficha imprimible con error-code dominante, los 2 casos concretos fallados,
el 'por qué' en SUS palabras (textarea que se guarda) y la corrección. Se acumulan en un 'Registro
de vuelo' con grilla de calor error-code × día. Efecto buscado: autoexplicación (evidencia fuerte).

## VUELO DE REPASO 08:30 (mié 09)
12 ítems intercalados adaptativos; al final: TOP-3 puntos calientes del historial + qué mirar en las
últimas 2 horas + cuándo dejar de estudiar (regla: cerrar 45 min antes, sueño gana a cram).

## Política multimedia: SOLO BLABLADOR
Imágenes FLUX.2/alias-image, voz/versos alias-voice-drama3, video alias-video (si existe), OCR
alias-ocr, transcripción faster-whisper-large-v3. PROHIBIDO Google/OpenRouter (orden Seba 08-12).

## Contratos de datos (pack.js define window.PACK)
PACK = { ejercicios: [{id, tema, nivel(1|2|3), enunciado, pasos:[...], resp, err, fuente}],
         plantados: [{tema, solucion:[...], error_code, pista, corregido:[...]}],
         micro:   [{err, enunciado, resp, solucion_corta}],
         flashcards:[{frente, dorso, tema, err}],
         misiones:[{tema, titulo, briefing, rango, cierre}],
         protocolo:{bloques:[{dia, hora, accion, porque, seccion}], pre_prueba:[...]},
         ejemplos_fase:[{tema, F1:[...pasos comentados], F2:[...con hueco], F3:enunciado}],
         aduanero:[{id, integral, clasif, explicacion_corta}] }
Textos matemáticos en Unicode puro. TODO debe salir de content/*.md — no inventar matemáticas.
