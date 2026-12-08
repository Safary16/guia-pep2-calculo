# Notas parciales — auditoría de código ( incremental )

- 06:28 Inicio auditoría: lectura de 7 fuentes (engine_core, engine_extra, modulos_safari, sa_lab, extras_safari, pack_data, pack_addon, ensamblar, deploy).
- 06:31 LS protegido solo a medias: LSa/LS.get con try, LSs/LS.set sin try -> repro SecurityError crashea xp/flash/ficha/campana -> P1.
- 06:33 Colisión ids: parser python -> 50+12=62 únicos, 0 duplicados -> G.problema OK. Hallazgo lateral: plantados 14 con tema duplicado, solo [0] se muestra -> 7 inspectores invisibles -> P1.
- 06:35 G.ok: √½π parcial, ·²³/sen no normalizado -> node repro -> D03-D06 addon fallan con ASCII correcto -> P1.
- 06:37 Doble DOMContentLoaded + readyState en engine_core/extras_safari -> segundo render sobrescribe inputs -> P1. modulos_safari correcto.
- 06:39 ensamblar double-run idempotente, 15KB 9 scripts, LaTeX gate no-op, fallback hero frágil, deploy rm antes de cp -> P2.
- 06:42 Jefe/Flash/Torre vacíos: Jefe hardcode /6, RAF infinito, onclick sin esc -> P2. concepto innerHTML intencional.
- 06:50 Informe final escrito en qa/codigo_informe.md (5 P1 + 8 P2, 0 P0).
