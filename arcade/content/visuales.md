# Visuales SVG — Misión del Puerto

Pack autocontenido para la guía PEP 2. Cada figura incluye fondo propio, texto legible y no depende de CSS ni JavaScript externos. Las áreas usan agua; las curvas, cotas y resultados clave usan ámbar.

---

## 1. Riemann progresivo · n = 4

**Caption:** cuatro “bahías” de igual ancho aproximan la carga bajo `f(x)=x²` en `[0,2]` usando el extremo derecho.

**Qué mirar:** cada rectángulo toca la curva en su esquina superior derecha; sobra bastante agua por encima del área real. El ancho es `Δx=1/2`.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 500" width="100%" role="img" aria-labelledby="r4-title r4-desc">
  <title id="r4-title">Suma de Riemann derecha con cuatro rectángulos</title>
  <desc id="r4-desc">Cuatro contenedores rectangulares aproximan por exceso el área bajo x al cuadrado entre cero y dos.</desc>
  <rect width="720" height="500" rx="18" fill="#0b1220"/>
  <text x="36" y="42" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">Muelle 1 · primer turno: n = 4</text>
  <text x="36" y="70" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">Rectángulos derechos sobre f(x) = x²</text>
  <g stroke="#1e293b" stroke-width="1"><line x1="80" y1="390" x2="580" y2="390"/><line x1="80" y1="320" x2="580" y2="320"/><line x1="80" y1="250" x2="580" y2="250"/><line x1="80" y1="180" x2="580" y2="180"/><line x1="80" y1="110" x2="580" y2="110"/></g>
  <path d="M 80.00,390.00 L 92.50,389.82 L 105.00,389.30 L 117.50,388.43 L 130.00,387.20 L 142.50,385.62 L 155.00,383.70 L 167.50,381.43 L 180.00,378.80 L 192.50,375.82 L 205.00,372.50 L 217.50,368.82 L 230.00,364.80 L 242.50,360.43 L 255.00,355.70 L 267.50,350.62 L 280.00,345.20 L 292.50,339.43 L 305.00,333.30 L 317.50,326.82 L 330.00,320.00 L 342.50,312.82 L 355.00,305.30 L 367.50,297.43 L 380.00,289.20 L 392.50,280.62 L 405.00,271.70 L 417.50,262.43 L 430.00,252.80 L 442.50,242.83 L 455.00,232.50 L 467.50,221.82 L 480.00,210.80 L 492.50,199.43 L 505.00,187.70 L 517.50,175.62 L 530.00,163.20 L 542.50,150.42 L 555.00,137.30 L 567.50,123.82 L 580.00,110.00 L 580 390 L 80 390 Z" fill="#38bdf8" fill-opacity="0.08"/>
  <rect x="80.00" y="372.50" width="125.00" height="17.50" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="2"/><rect x="205.00" y="320.00" width="125.00" height="70.00" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="2"/><rect x="330.00" y="232.50" width="125.00" height="157.50" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="2"/><rect x="455.00" y="110.00" width="125.00" height="280.00" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="2"/>
  <path d="M 80.00,390.00 L 92.50,389.82 L 105.00,389.30 L 117.50,388.43 L 130.00,387.20 L 142.50,385.62 L 155.00,383.70 L 167.50,381.43 L 180.00,378.80 L 192.50,375.82 L 205.00,372.50 L 217.50,368.82 L 230.00,364.80 L 242.50,360.43 L 255.00,355.70 L 267.50,350.62 L 280.00,345.20 L 292.50,339.43 L 305.00,333.30 L 317.50,326.82 L 330.00,320.00 L 342.50,312.82 L 355.00,305.30 L 367.50,297.43 L 380.00,289.20 L 392.50,280.62 L 405.00,271.70 L 417.50,262.43 L 430.00,252.80 L 442.50,242.83 L 455.00,232.50 L 467.50,221.82 L 480.00,210.80 L 492.50,199.43 L 505.00,187.70 L 517.50,175.62 L 530.00,163.20 L 542.50,150.42 L 555.00,137.30 L 567.50,123.82 L 580.00,110.00" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linejoin="round"/>
  <g stroke="#94a3b8" stroke-width="2"><line x1="65" y1="390" x2="600" y2="390"/><line x1="80" y1="408" x2="80" y2="92"/></g>
  <g fill="#cbd5e1" font-size="17" font-family="system-ui, sans-serif">
    <text x="74" y="416">0</text><text x="197" y="416">0,5</text><text x="323" y="416">1</text><text x="448" y="416">1,5</text><text x="574" y="416">2</text>
    <text x="48" y="396">0</text><text x="48" y="326">1</text><text x="48" y="256">2</text><text x="48" y="186">3</text><text x="48" y="116">4</text>
    <text x="594" y="416" fill="#fbbf24" font-weight="700">x</text><text x="54" y="92" fill="#fbbf24" font-weight="700">y</text>
  </g>
  <rect x="36" y="438" width="648" height="44" rx="10" fill="#111c30" stroke="#334155"/>
  <text x="56" y="467" fill="#7dd3fc" font-size="20" font-weight="700" font-family="system-ui, sans-serif">R₄ = 15/4 = 3,750</text>
  <text x="330" y="467" fill="#fbbf24" font-size="20" font-weight="700" font-family="system-ui, sans-serif">Área exacta = 8/3 ≈ 2,667</text>
</svg>

---

## 2. Riemann progresivo · n = 8

**Caption:** al duplicar las bahías, la escalera azul se pega más a la curva ámbar y disminuye el exceso.

**Qué mirar:** no cambia el intervalo `[0,2]`; cambia la resolución. Compara el exceso `25/48` con el exceso `13/12` de cuatro rectángulos.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 500" width="100%" role="img" aria-labelledby="r8-title r8-desc">
  <title id="r8-title">Suma de Riemann derecha con ocho rectángulos</title>
  <desc id="r8-desc">Ocho rectángulos más angostos reducen el exceso al aproximar el área bajo x al cuadrado.</desc>
  <rect width="720" height="500" rx="18" fill="#0b1220"/>
  <text x="36" y="42" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">Muelle 1 · segundo turno: n = 8</text>
  <text x="36" y="70" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">Misma carga; bahías de ancho Δx = 1/4</text>
  <g stroke="#1e293b" stroke-width="1"><line x1="80" y1="390" x2="580" y2="390"/><line x1="80" y1="320" x2="580" y2="320"/><line x1="80" y1="250" x2="580" y2="250"/><line x1="80" y1="180" x2="580" y2="180"/><line x1="80" y1="110" x2="580" y2="110"/></g>
  <path d="M 80.00,390.00 L 92.50,389.82 L 105.00,389.30 L 117.50,388.43 L 130.00,387.20 L 142.50,385.62 L 155.00,383.70 L 167.50,381.43 L 180.00,378.80 L 192.50,375.82 L 205.00,372.50 L 217.50,368.82 L 230.00,364.80 L 242.50,360.43 L 255.00,355.70 L 267.50,350.62 L 280.00,345.20 L 292.50,339.43 L 305.00,333.30 L 317.50,326.82 L 330.00,320.00 L 342.50,312.82 L 355.00,305.30 L 367.50,297.43 L 380.00,289.20 L 392.50,280.62 L 405.00,271.70 L 417.50,262.43 L 430.00,252.80 L 442.50,242.83 L 455.00,232.50 L 467.50,221.82 L 480.00,210.80 L 492.50,199.43 L 505.00,187.70 L 517.50,175.62 L 530.00,163.20 L 542.50,150.42 L 555.00,137.30 L 567.50,123.82 L 580.00,110.00 L 580 390 L 80 390 Z" fill="#38bdf8" fill-opacity="0.08"/>
  <rect x="80.00" y="385.62" width="62.50" height="4.38" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.6"/><rect x="142.50" y="372.50" width="62.50" height="17.50" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.6"/><rect x="205.00" y="350.62" width="62.50" height="39.38" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.6"/><rect x="267.50" y="320.00" width="62.50" height="70.00" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.6"/><rect x="330.00" y="280.62" width="62.50" height="109.38" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.6"/><rect x="392.50" y="232.50" width="62.50" height="157.50" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.6"/><rect x="455.00" y="175.62" width="62.50" height="214.38" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.6"/><rect x="517.50" y="110.00" width="62.50" height="280.00" fill="#38bdf8" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="1.6"/>
  <path d="M 80.00,390.00 L 92.50,389.82 L 105.00,389.30 L 117.50,388.43 L 130.00,387.20 L 142.50,385.62 L 155.00,383.70 L 167.50,381.43 L 180.00,378.80 L 192.50,375.82 L 205.00,372.50 L 217.50,368.82 L 230.00,364.80 L 242.50,360.43 L 255.00,355.70 L 267.50,350.62 L 280.00,345.20 L 292.50,339.43 L 305.00,333.30 L 317.50,326.82 L 330.00,320.00 L 342.50,312.82 L 355.00,305.30 L 367.50,297.43 L 380.00,289.20 L 392.50,280.62 L 405.00,271.70 L 417.50,262.43 L 430.00,252.80 L 442.50,242.83 L 455.00,232.50 L 467.50,221.82 L 480.00,210.80 L 492.50,199.43 L 505.00,187.70 L 517.50,175.62 L 530.00,163.20 L 542.50,150.42 L 555.00,137.30 L 567.50,123.82 L 580.00,110.00" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linejoin="round"/>
  <g stroke="#94a3b8" stroke-width="2"><line x1="65" y1="390" x2="600" y2="390"/><line x1="80" y1="408" x2="80" y2="92"/></g>
  <g fill="#cbd5e1" font-size="17" font-family="system-ui, sans-serif">
    <text x="74" y="416">0</text><text x="197" y="416">0,5</text><text x="323" y="416">1</text><text x="448" y="416">1,5</text><text x="574" y="416">2</text>
    <text x="48" y="396">0</text><text x="48" y="326">1</text><text x="48" y="256">2</text><text x="48" y="186">3</text><text x="48" y="116">4</text>
    <text x="594" y="416" fill="#fbbf24" font-weight="700">x</text><text x="54" y="92" fill="#fbbf24" font-weight="700">y</text>
  </g>
  <rect x="36" y="438" width="648" height="44" rx="10" fill="#111c30" stroke="#334155"/>
  <text x="56" y="467" fill="#7dd3fc" font-size="20" font-weight="700" font-family="system-ui, sans-serif">R₈ = 51/16 = 3,1875</text>
  <text x="348" y="467" fill="#34d399" font-size="20" font-weight="700" font-family="system-ui, sans-serif">Exceso = 25/48 ≈ 0,521</text>
</svg>

---

## 3. Riemann progresivo · n = 16

**Caption:** dieciséis bahías hacen visible la idea límite: más rectángulos, menor ancho y mejor aproximación.

**Qué mirar:** la suma baja de `3,750` a `3,1875` y luego a `2,921875`, acercándose a `8/3`; el exceso restante es `49/192`.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 500" width="100%" role="img" aria-labelledby="r16-title r16-desc">
  <title id="r16-title">Suma de Riemann derecha con dieciséis rectángulos</title>
  <desc id="r16-desc">Dieciséis rectángulos delgados muestran que la suma derecha tiende al área exacta ocho tercios.</desc>
  <rect width="720" height="500" rx="18" fill="#0b1220"/>
  <text x="36" y="42" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">Muelle 1 · turno fino: n = 16</text>
  <text x="36" y="70" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">Δx = 1/8: la escalera ya casi coincide con la silueta</text>
  <g stroke="#1e293b" stroke-width="1"><line x1="80" y1="390" x2="580" y2="390"/><line x1="80" y1="320" x2="580" y2="320"/><line x1="80" y1="250" x2="580" y2="250"/><line x1="80" y1="180" x2="580" y2="180"/><line x1="80" y1="110" x2="580" y2="110"/></g>
  <path d="M 80.00,390.00 L 92.50,389.82 L 105.00,389.30 L 117.50,388.43 L 130.00,387.20 L 142.50,385.62 L 155.00,383.70 L 167.50,381.43 L 180.00,378.80 L 192.50,375.82 L 205.00,372.50 L 217.50,368.82 L 230.00,364.80 L 242.50,360.43 L 255.00,355.70 L 267.50,350.62 L 280.00,345.20 L 292.50,339.43 L 305.00,333.30 L 317.50,326.82 L 330.00,320.00 L 342.50,312.82 L 355.00,305.30 L 367.50,297.43 L 380.00,289.20 L 392.50,280.62 L 405.00,271.70 L 417.50,262.43 L 430.00,252.80 L 442.50,242.83 L 455.00,232.50 L 467.50,221.82 L 480.00,210.80 L 492.50,199.43 L 505.00,187.70 L 517.50,175.62 L 530.00,163.20 L 542.50,150.42 L 555.00,137.30 L 567.50,123.82 L 580.00,110.00 L 580 390 L 80 390 Z" fill="#38bdf8" fill-opacity="0.08"/>
  <rect x="80.00" y="388.91" width="31.25" height="1.09" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="111.25" y="385.62" width="31.25" height="4.38" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="142.50" y="380.16" width="31.25" height="9.84" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="173.75" y="372.50" width="31.25" height="17.50" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="205.00" y="362.66" width="31.25" height="27.34" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="236.25" y="350.62" width="31.25" height="39.38" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="267.50" y="336.41" width="31.25" height="53.59" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="298.75" y="320.00" width="31.25" height="70.00" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="330.00" y="301.41" width="31.25" height="88.59" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="361.25" y="280.62" width="31.25" height="109.38" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="392.50" y="257.66" width="31.25" height="132.34" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="423.75" y="232.50" width="31.25" height="157.50" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="455.00" y="205.16" width="31.25" height="184.84" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="486.25" y="175.62" width="31.25" height="214.38" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="517.50" y="143.91" width="31.25" height="246.09" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/><rect x="548.75" y="110.00" width="31.25" height="280.00" fill="#38bdf8" fill-opacity="0.30" stroke="#7dd3fc" stroke-width="1.2"/>
  <path d="M 80.00,390.00 L 92.50,389.82 L 105.00,389.30 L 117.50,388.43 L 130.00,387.20 L 142.50,385.62 L 155.00,383.70 L 167.50,381.43 L 180.00,378.80 L 192.50,375.82 L 205.00,372.50 L 217.50,368.82 L 230.00,364.80 L 242.50,360.43 L 255.00,355.70 L 267.50,350.62 L 280.00,345.20 L 292.50,339.43 L 305.00,333.30 L 317.50,326.82 L 330.00,320.00 L 342.50,312.82 L 355.00,305.30 L 367.50,297.43 L 380.00,289.20 L 392.50,280.62 L 405.00,271.70 L 417.50,262.43 L 430.00,252.80 L 442.50,242.83 L 455.00,232.50 L 467.50,221.82 L 480.00,210.80 L 492.50,199.43 L 505.00,187.70 L 517.50,175.62 L 530.00,163.20 L 542.50,150.42 L 555.00,137.30 L 567.50,123.82 L 580.00,110.00" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linejoin="round"/>
  <g stroke="#94a3b8" stroke-width="2"><line x1="65" y1="390" x2="600" y2="390"/><line x1="80" y1="408" x2="80" y2="92"/></g>
  <g fill="#cbd5e1" font-size="17" font-family="system-ui, sans-serif">
    <text x="74" y="416">0</text><text x="197" y="416">0,5</text><text x="323" y="416">1</text><text x="448" y="416">1,5</text><text x="574" y="416">2</text>
    <text x="48" y="396">0</text><text x="48" y="326">1</text><text x="48" y="256">2</text><text x="48" y="186">3</text><text x="48" y="116">4</text>
    <text x="594" y="416" fill="#fbbf24" font-weight="700">x</text><text x="54" y="92" fill="#fbbf24" font-weight="700">y</text>
  </g>
  <rect x="36" y="432" width="648" height="54" rx="10" fill="#111c30" stroke="#334155"/>
  <text x="52" y="465" fill="#7dd3fc" font-size="19" font-weight="700" font-family="system-ui, sans-serif">R₁₆ = 187/64 ≈ 2,922</text>
  <text x="314" y="465" fill="#34d399" font-size="19" font-weight="700" font-family="system-ui, sans-serif">Exceso = 49/192 ≈ 0,255 → 0</text>
</svg>

---

## 4. Área bajo la curva · inventario exacto

**Caption:** la zona de agua es el área exacta bajo `f(x)=x²`, entre el muelle `x=0` y la torre `x=2`.

**Qué mirar:** ya no hay escalones ni exceso. La integral comprime toda el agua en un solo número: `8/3`; los tres puntos ámbar verifican la silueta `(0,0)`, `(1,1)`, `(2,4)`.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 520" width="100%" role="img" aria-labelledby="exact-title exact-desc">
  <title id="exact-title">Área exacta bajo x al cuadrado entre cero y dos</title>
  <desc id="exact-desc">El área sombreada de agua vale ocho tercios y queda limitada por la curva, el eje horizontal y las verticales cero y dos.</desc>
  <rect width="760" height="520" rx="18" fill="#0b1220"/>
  <text x="36" y="42" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">Inventario del patio · área exacta</text>
  <text x="36" y="70" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">f(x) = x² · 0 ≤ x ≤ 2</text>
  <g stroke="#1e293b" stroke-width="1">
    <line x1="80" y1="390" x2="580" y2="390"/><line x1="80" y1="320" x2="580" y2="320"/>
    <line x1="80" y1="250" x2="580" y2="250"/><line x1="80" y1="180" x2="580" y2="180"/><line x1="80" y1="110" x2="580" y2="110"/>
    <line x1="205" y1="100" x2="205" y2="390"/><line x1="330" y1="100" x2="330" y2="390"/><line x1="455" y1="100" x2="455" y2="390"/>
  </g>
  <path d="M 80 390 L 142.5 385.625 L 205 372.5 L 267.5 350.625 L 330 320 L 392.5 280.625 L 455 232.5 L 517.5 175.625 L 580 110 L 580 390 Z" fill="#0ea5e9" fill-opacity="0.38" stroke="#38bdf8" stroke-width="2"/>
  <path d="M 80 390 L 142.5 385.625 L 205 372.5 L 267.5 350.625 L 330 320 L 392.5 280.625 L 455 232.5 L 517.5 175.625 L 580 110" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linejoin="round"/>
  <g stroke="#94a3b8" stroke-width="2"><line x1="65" y1="390" x2="604" y2="390"/><line x1="80" y1="408" x2="80" y2="92"/></g>
  <g stroke="#f8fafc" stroke-width="2" stroke-dasharray="6 6"><line x1="330" y1="320" x2="330" y2="390"/><line x1="580" y1="110" x2="580" y2="390"/></g>
  <g fill="#fbbf24" stroke="#0b1220" stroke-width="3"><circle cx="80" cy="390" r="7"/><circle cx="330" cy="320" r="7"/><circle cx="580" cy="110" r="7"/></g>
  <g fill="#e2e8f0" font-size="18" font-family="system-ui, sans-serif">
    <text x="93" y="382">(0,0)</text><text x="341" y="315">(1,1)</text><text x="544" y="94">(2,4)</text>
    <text x="74" y="416">0</text><text x="323" y="416">1</text><text x="574" y="416">2</text>
    <text x="48" y="396">0</text><text x="48" y="326">1</text><text x="48" y="256">2</text><text x="48" y="186">3</text><text x="48" y="116">4</text>
  </g>
  <text x="330" y="366" fill="#bae6fd" font-size="22" font-weight="700" text-anchor="middle" font-family="system-ui, sans-serif">agua acumulada</text>
  <rect x="36" y="442" width="688" height="58" rx="12" fill="#111c30" stroke="#334155"/>
  <text x="56" y="479" fill="#fbbf24" font-size="24" font-weight="700" font-family="system-ui, sans-serif">A = ∫₀² x² dx = [x³/3]₀² = 8/3</text>
  <text x="570" y="478" fill="#7dd3fc" font-size="20" font-family="system-ui, sans-serif">≈ 2,667</text>
</svg>

---

## 5. Área entre curvas · la grúa mide la franja

**Caption:** el patio útil queda entre el techo verde `f(x)=2x+1` y el piso ámbar `g(x)=x²`, desde `a=1−√2` hasta `b=1+√2`.

**Qué mirar:** en `x=1`, la grúa levanta desde `g(1)=1` hasta `f(1)=3`; la franja resaltada mide `f−g=2`. Esa altura cambia con `x` y se integra.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 560" width="100%" role="img" aria-labelledby="between-title between-desc">
  <title id="between-title">Área entre una recta superior y una parábola inferior</title>
  <desc id="between-desc">La recta dos x más uno queda sobre x al cuadrado entre sus dos intersecciones. Una grúa mide en x igual a uno una altura de dos unidades.</desc>
  <defs><marker id="craneArrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M 0 0 L 8 4 L 0 8 Z" fill="#fbbf24"/></marker></defs>
  <rect width="760" height="560" rx="18" fill="#0b1220"/>
  <text x="34" y="40" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">Grúa de altura variable · área entre curvas</text>
  <text x="34" y="68" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">techo f(x) = 2x+1 · piso g(x) = x²</text>
  <g stroke="#1e293b" stroke-width="1"><line x1="70" y1="440" x2="700" y2="440"/><line x1="70" y1="380" x2="700" y2="380"/><line x1="70" y1="320" x2="700" y2="320"/><line x1="70" y1="260" x2="700" y2="260"/><line x1="70" y1="200" x2="700" y2="200"/><line x1="70" y1="140" x2="700" y2="140"/><line x1="70" y1="80" x2="700" y2="80"/></g>
  <path d="M 130.44,429.71 L 143.17,432.92 L 155.90,435.54 L 168.63,437.55 L 181.35,438.96 L 194.08,439.78 L 206.81,439.99 L 219.54,439.61 L 232.26,438.62 L 244.99,437.04 L 257.72,434.85 L 270.45,432.07 L 283.18,428.68 L 295.90,424.70 L 308.63,420.11 L 321.36,414.93 L 334.09,409.14 L 346.82,402.76 L 359.54,395.77 L 372.27,388.19 L 385.00,380.00 L 397.73,371.21 L 410.46,361.83 L 423.18,351.84 L 435.91,341.26 L 448.64,330.07 L 461.37,318.29 L 474.10,305.90 L 486.82,292.92 L 499.55,279.33 L 512.28,265.15 L 525.01,250.36 L 537.74,234.98 L 550.46,218.99 L 563.19,202.41 L 575.92,185.22 L 588.65,167.44 L 601.37,149.05 L 614.10,130.06 L 626.83,110.48 L 639.56,90.29 L 639.56,90.29 L 626.83,98.78 L 614.10,107.26 L 601.37,115.75 L 588.65,124.24 L 575.92,132.72 L 563.19,141.21 L 550.46,149.69 L 537.74,158.18 L 525.01,166.66 L 512.28,175.15 L 499.55,183.63 L 486.82,192.12 L 474.10,200.60 L 461.37,209.09 L 448.64,217.57 L 435.91,226.06 L 423.18,234.54 L 410.46,243.03 L 397.73,251.51 L 385.00,260.00 L 372.27,268.49 L 359.54,276.97 L 346.82,285.46 L 334.09,293.94 L 321.36,302.43 L 308.63,310.91 L 295.90,319.40 L 283.18,327.88 L 270.45,336.37 L 257.72,344.85 L 244.99,353.34 L 232.26,361.82 L 219.54,370.31 L 206.81,378.79 L 194.08,387.28 L 181.35,395.76 L 168.63,404.25 L 155.90,412.74 L 143.17,421.22 L 130.44,429.71 Z" fill="#0ea5e9" fill-opacity="0.38" stroke="#38bdf8" stroke-width="1.5"/>
  <path d="M 88.00,414.65 L 102.17,420.42 L 116.35,425.45 L 130.52,429.73 L 144.70,433.27 L 158.88,436.06 L 173.05,438.11 L 187.22,439.41 L 201.40,439.98 L 215.57,439.79 L 229.75,438.87 L 243.92,437.19 L 258.10,434.78 L 272.27,431.62 L 286.45,427.71 L 300.62,423.07 L 314.80,417.67 L 328.97,411.54 L 343.15,404.66 L 357.32,397.03 L 371.50,388.66 L 385.67,379.55 L 399.85,369.69 L 414.02,359.09 L 428.20,347.74 L 442.38,335.65 L 456.55,322.82 L 470.72,309.24 L 484.90,294.92 L 499.07,279.85 L 513.25,264.04 L 527.42,247.49 L 541.60,230.19 L 555.77,212.14 L 569.95,193.35 L 584.12,173.82 L 598.30,153.55 L 612.48,132.53 L 626.65,110.76 L 640.83,88.25 L 655.00,65.00" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linejoin="round"/>
  <path d="M 133.00 428.00 L 664.00 74.00" fill="none" stroke="#34d399" stroke-width="5"/>
  <g stroke="#94a3b8" stroke-width="2"><line x1="55" y1="440" x2="716" y2="440"/><line x1="205" y1="460" x2="205" y2="82"/></g>
  <g fill="#cbd5e1" font-size="17" font-family="system-ui, sans-serif">
    <text x="194" y="466">0</text><text x="378" y="466">1</text><text x="558" y="466">2</text>
    <text x="43" y="446">0</text><text x="43" y="386">1</text><text x="43" y="326">2</text><text x="43" y="266">3</text><text x="43" y="206">4</text><text x="43" y="146">5</text><text x="43" y="86">6</text>
    <text x="608" y="166" fill="#fbbf24" font-weight="700">g = x²</text><text x="574" y="94" fill="#34d399" font-weight="700">f = 2x+1</text>
  </g>
  <g fill="#f8fafc" stroke="#0b1220" stroke-width="3"><circle cx="130.44" cy="429.71" r="7"/><circle cx="639.56" cy="90.29" r="7"/></g>
  <text x="84" y="412" fill="#e2e8f0" font-size="17" font-family="system-ui, sans-serif">a = 1−√2 ≈ −0,414</text>
  <text x="570" y="202" fill="#e2e8f0" font-size="17" font-family="system-ui, sans-serif">b = 1+√2 ≈ 2,414</text>
  <rect x="365.0" y="260" width="40" height="120" fill="#67e8f9" fill-opacity="0.25"/>
  <line x1="385" y1="244" x2="385" y2="392" stroke="#fbbf24" stroke-width="5"/>
  <line x1="330" y1="235" x2="470" y2="235" stroke="#fbbf24" stroke-width="6"/>
  <line x1="350" y1="235" x2="385" y2="258" stroke="#fbbf24" stroke-width="3"/>
  <line x1="385" y1="260" x2="385" y2="380" stroke="#fef3c7" stroke-width="2" marker-start="url(#craneArrow)" marker-end="url(#craneArrow)"/>
  <path d="M 385 252 q 0 18 14 18 q 12 0 12 -12" fill="none" stroke="#fbbf24" stroke-width="4"/>
  <rect x="365" y="380" width="40" height="22" rx="3" fill="#f59e0b"/><path d="M 369 384 h32 M 369 392 h32" stroke="#78350f" stroke-width="3"/>
  <text x="414" y="292" fill="#fef3c7" font-size="19" font-weight="700" font-family="system-ui, sans-serif">altura de la franja</text>
  <text x="414" y="320" fill="#7dd3fc" font-size="21" font-weight="700" font-family="system-ui, sans-serif">f(1)−g(1) = 3−1 = 2</text>
  <rect x="34" y="488" width="692" height="52" rx="11" fill="#111c30" stroke="#334155"/>
  <text x="52" y="521" fill="#fbbf24" font-size="21" font-weight="700" font-family="system-ui, sans-serif">A = ∫ₐᵇ [f(x)−g(x)] dx = 8√2/3 ≈ 3,771</text>
</svg>

---

## 6. TFC I · sensor acumulador del patio

**Caption:** cada franja que entra por la grúa se suma al inventario: `A(x)=∫₀ˣ(2t+1)dt=x²+x`; la pantalla muestra el total hasta la posición `x`.

**Qué mirar:** el cursor está en `x=3/2`, donde el flujo vale `f(3/2)=4` y el área acumulada vale `A(3/2)=15/4`. La variable muda `t` recorre; `x` fija la frontera móvil.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 560" width="100%" role="img" aria-labelledby="sensor-title sensor-desc">
  <title id="sensor-title">Teorema fundamental como sensor de inventario acumulado</title>
  <desc id="sensor-desc">El área bajo la recta dos t más uno hasta x igual a tres medios se acumula en una pantalla que marca quince cuartos.</desc>
  <rect width="760" height="560" rx="18" fill="#0b1220"/>
  <text x="34" y="42" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">Sensor de patio · lectura acumulada A(x)</text>
  <text x="34" y="70" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">entrada instantánea f(t) = 2t+1 · compuerta móvil en x</text>
  <g stroke="#1e293b" stroke-width="1">
    <line x1="90" y1="380" x2="405" y2="380"/><line x1="90" y1="320" x2="405" y2="320"/><line x1="90" y1="260" x2="405" y2="260"/><line x1="90" y1="200" x2="405" y2="200"/><line x1="90" y1="140" x2="405" y2="140"/><line x1="90" y1="80" x2="405" y2="80"/>
  </g>
  <path d="M 90 380 L 90 320 L 322.5 140 L 322.5 380 Z" fill="#0ea5e9" fill-opacity="0.42" stroke="#38bdf8" stroke-width="2"/>
  <line x1="90" y1="320" x2="400" y2="80" stroke="#34d399" stroke-width="5"/>
  <g stroke="#94a3b8" stroke-width="2"><line x1="75" y1="380" x2="418" y2="380"/><line x1="90" y1="400" x2="90" y2="65"/></g>
  <line x1="322.5" y1="140" x2="322.5" y2="380" stroke="#fbbf24" stroke-width="3" stroke-dasharray="8 6"/>
  <path d="M 310 126 h25 v20 h-25 Z" fill="#fbbf24"/><path d="M 316 146 v13 M 329 146 v13" stroke="#fbbf24" stroke-width="3"/>
  <circle cx="322.5" cy="140" r="7" fill="#f8fafc" stroke="#0b1220" stroke-width="3"/>
  <g fill="#cbd5e1" font-size="17" font-family="system-ui, sans-serif">
    <text x="84" y="407">0</text><text x="238" y="407">1</text><text x="310" y="407">3/2</text><text x="393" y="407">2</text>
    <text x="61" y="386">0</text><text x="61" y="326">1</text><text x="61" y="266">2</text><text x="61" y="206">3</text><text x="61" y="86">5</text>
    <text x="276" y="119" fill="#f8fafc" font-weight="700">f(3/2)=4</text><text x="190" y="350" fill="#bae6fd" font-size="20" font-weight="700">carga contada</text>
    <text x="401" y="428" fill="#fbbf24" font-weight="700">t</text>
  </g>
  <rect x="445" y="100" width="275" height="310" rx="18" fill="#07111f" stroke="#475569" stroke-width="3"/>
  <rect x="462" y="120" width="241" height="50" rx="8" fill="#123047"/>
  <circle cx="482" cy="145" r="7" fill="#34d399"/><text x="499" y="152" fill="#a7f3d0" font-size="18" font-weight="700" font-family="system-ui, sans-serif">INVENTARIO EN LÍNEA</text>
  <text x="582" y="212" text-anchor="middle" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">posición de compuerta</text>
  <text x="582" y="250" text-anchor="middle" fill="#fbbf24" font-size="30" font-weight="800" font-family="system-ui, sans-serif">x = 3/2</text>
  <text x="582" y="291" text-anchor="middle" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">contenedores equivalentes</text>
  <text x="582" y="343" text-anchor="middle" fill="#7dd3fc" font-size="42" font-weight="800" font-family="system-ui, sans-serif">A = 15/4</text>
  <text x="582" y="380" text-anchor="middle" fill="#e2e8f0" font-size="21" font-family="system-ui, sans-serif">= 3,75</text>
  <g fill="#f59e0b"><rect x="468" y="427" width="50" height="24" rx="3"/><rect x="525" y="427" width="50" height="24" rx="3"/><rect x="582" y="427" width="50" height="24" rx="3"/><rect x="496" y="397" width="50" height="24" rx="3"/></g>
  <g stroke="#78350f" stroke-width="3"><path d="M 474 433 h38 M 474 442 h38 M 531 433 h38 M 531 442 h38 M 588 433 h38 M 588 442 h38 M 502 403 h38 M 502 412 h38"/></g>
  <rect x="34" y="486" width="692" height="54" rx="11" fill="#111c30" stroke="#334155"/>
  <text x="52" y="521" fill="#fbbf24" font-size="22" font-weight="700" font-family="system-ui, sans-serif">A(x) = ∫₀ˣ (2t+1) dt = [t²+t]₀ˣ = x²+x</text>
</svg>

---

## 7. TFC II · ciclo de acumulación y despacho

**Caption:** el sensor integra el flujo para obtener inventario; al derivar ese inventario, el puerto recupera la rapidez de llegada original.

**Qué mirar:** sigue las flechas `f → A → A′` y comprueba que `A′(x)=2x+1=f(x)`. La vuelta inferior no agrega otra fórmula: subraya que derivación e integración se deshacen bajo continuidad.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 520" width="100%" role="img" aria-labelledby="cycle-title cycle-desc">
  <title id="cycle-title">Ciclo del teorema fundamental del cálculo</title>
  <desc id="cycle-desc">El flujo dos x más uno se integra para obtener x cuadrado más x; su derivada vuelve a ser dos x más uno.</desc>
  <defs><marker id="cycleArrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#38bdf8"/></marker></defs>
  <rect width="760" height="520" rx="18" fill="#0b1220"/>
  <text x="34" y="43" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">TFC · circuito cerrado del puerto</text>
  <text x="34" y="72" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">integrar acumula · derivar recupera la tasa instantánea</text>
  <rect x="32" y="145" width="196" height="144" rx="16" fill="#102a2a" stroke="#34d399" stroke-width="2"/>
  <text x="130" y="178" text-anchor="middle" fill="#6ee7b7" font-size="17" font-weight="700" font-family="system-ui, sans-serif">1 · LLEGADA DE CARGA</text>
  <text x="130" y="220" text-anchor="middle" fill="#f8fafc" font-size="27" font-weight="800" font-family="system-ui, sans-serif">f(x) = 2x+1</text>
  <text x="130" y="255" text-anchor="middle" fill="#a7f3d0" font-size="18" font-family="system-ui, sans-serif">tasa / altura de franja</text>
  <rect x="282" y="125" width="196" height="184" rx="16" fill="#10253a" stroke="#38bdf8" stroke-width="3"/>
  <text x="380" y="158" text-anchor="middle" fill="#7dd3fc" font-size="17" font-weight="700" font-family="system-ui, sans-serif">2 · SENSOR ACUMULA</text>
  <text x="380" y="204" text-anchor="middle" fill="#f8fafc" font-size="25" font-weight="800" font-family="system-ui, sans-serif">A(x) = ∫₀ˣ f(t)dt</text>
  <text x="380" y="244" text-anchor="middle" fill="#fbbf24" font-size="26" font-weight="800" font-family="system-ui, sans-serif">A(x) = x²+x</text>
  <text x="380" y="279" text-anchor="middle" fill="#bae6fd" font-size="18" font-family="system-ui, sans-serif">inventario total</text>
  <rect x="532" y="145" width="196" height="144" rx="16" fill="#302812" stroke="#fbbf24" stroke-width="2"/>
  <text x="630" y="178" text-anchor="middle" fill="#fde68a" font-size="17" font-weight="700" font-family="system-ui, sans-serif">3 · INSPECCIÓN DERIVA</text>
  <text x="630" y="220" text-anchor="middle" fill="#f8fafc" font-size="27" font-weight="800" font-family="system-ui, sans-serif">A′(x) = 2x+1</text>
  <text x="630" y="255" text-anchor="middle" fill="#fde68a" font-size="20" font-weight="700" font-family="system-ui, sans-serif">= f(x) ✓</text>
  <g fill="none" stroke="#38bdf8" stroke-width="4" marker-end="url(#cycleArrow)"><path d="M 232 216 H 272"/><path d="M 482 216 H 522"/></g>
  <text x="252" y="198" text-anchor="middle" fill="#7dd3fc" font-size="24" font-family="system-ui, sans-serif">∫</text><text x="502" y="198" text-anchor="middle" fill="#7dd3fc" font-size="22" font-family="system-ui, sans-serif">d/dx</text>
  <path d="M 630 296 V 350 Q 630 385 590 385 H 170 Q 130 385 130 346 V 307" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="9 7" marker-end="url(#cycleArrow)"/>
  <rect x="244" y="353" width="272" height="48" rx="24" fill="#0b1220" stroke="#334155"/>
  <text x="380" y="384" text-anchor="middle" fill="#7dd3fc" font-size="21" font-weight="700" font-family="system-ui, sans-serif">A′ = f · ciclo verificado</text>
  <rect x="32" y="432" width="696" height="62" rx="12" fill="#111c30" stroke="#334155"/>
  <text x="52" y="459" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">Control en x = 1</text>
  <text x="52" y="483" fill="#e2e8f0" font-size="20" font-family="system-ui, sans-serif">f(1)=3 · A(1)=2 · A′(1)=3</text>
  <text x="445" y="471" fill="#fbbf24" font-size="20" font-weight="700" font-family="system-ui, sans-serif">si f es continua</text>
</svg>

---

## 8. Integración por partes · caja de herramientas LIATE

**Caption:** LIATE ordena las herramientas para escoger `u`: primero logaritmos, luego inversas trigonométricas, algebraicas, trigonométricas y exponenciales.

**Qué mirar:** en `∫x ln(x)dx` compiten `L` y `A`; gana `L`, así que `u=ln(x)` y `dv=x dx`. LIATE es una guía de selección, no una sustitución ni una garantía universal.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 610" width="100%" role="img" aria-labelledby="liate-title liate-desc">
  <title id="liate-title">Caja de herramientas LIATE para integración por partes</title>
  <desc id="liate-desc">Cinco compartimentos ordenan la elección de u. En la integral de x por logaritmo natural de x se elige u igual a logaritmo y dv igual a x dx.</desc>
  <rect width="760" height="610" rx="18" fill="#0b1220"/>
  <text x="34" y="42" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">Taller del puerto · caja LIATE</text>
  <text x="34" y="71" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">de izquierda a derecha: prioridad para escoger u</text>
  <path d="M 150 126 V 103 Q 150 88 168 88 H 328 Q 346 88 346 103 V 126" fill="none" stroke="#f59e0b" stroke-width="16"/>
  <rect x="30" y="120" width="420" height="382" rx="18" fill="#172033" stroke="#f59e0b" stroke-width="3"/>
  <rect x="30" y="120" width="420" height="47" rx="16" fill="#92400e"/><text x="240" y="151" text-anchor="middle" fill="#fff7ed" font-size="20" font-weight="800" font-family="system-ui, sans-serif">¿QUÉ HERRAMIENTA SERÁ u?</text>
  <g font-family="system-ui, sans-serif">
    <rect x="47" y="181" width="386" height="53" rx="9" fill="#123047" stroke="#38bdf8"/><rect x="58" y="190" width="38" height="35" rx="7" fill="#38bdf8"/><text x="77" y="216" text-anchor="middle" fill="#082f49" font-size="25" font-weight="900">L</text><text x="111" y="205" fill="#f8fafc" font-size="19" font-weight="700">Logarítmicas</text><text x="111" y="225" fill="#94a3b8" font-size="16">ln(x), logₐ(x)</text><text x="383" y="214" fill="#7dd3fc" font-size="18" font-weight="700">1.º</text>
    <rect x="47" y="242" width="386" height="53" rx="9" fill="#111c30" stroke="#475569"/><rect x="58" y="251" width="38" height="35" rx="7" fill="#64748b"/><text x="77" y="277" text-anchor="middle" fill="#f8fafc" font-size="25" font-weight="900">I</text><text x="111" y="266" fill="#f8fafc" font-size="19" font-weight="700">Inversas trig.</text><text x="111" y="286" fill="#94a3b8" font-size="16">arctan(x), arcsen(x)</text><text x="383" y="275" fill="#cbd5e1" font-size="18" font-weight="700">2.º</text>
    <rect x="47" y="303" width="386" height="53" rx="9" fill="#111c30" stroke="#475569"/><rect x="58" y="312" width="38" height="35" rx="7" fill="#64748b"/><text x="77" y="338" text-anchor="middle" fill="#f8fafc" font-size="25" font-weight="900">A</text><text x="111" y="327" fill="#f8fafc" font-size="19" font-weight="700">Algebraicas</text><text x="111" y="347" fill="#94a3b8" font-size="16">x, x², polinomios</text><text x="383" y="336" fill="#cbd5e1" font-size="18" font-weight="700">3.º</text>
    <rect x="47" y="364" width="386" height="53" rx="9" fill="#111c30" stroke="#475569"/><rect x="58" y="373" width="38" height="35" rx="7" fill="#64748b"/><text x="77" y="399" text-anchor="middle" fill="#f8fafc" font-size="25" font-weight="900">T</text><text x="111" y="388" fill="#f8fafc" font-size="19" font-weight="700">Trigonométricas</text><text x="111" y="408" fill="#94a3b8" font-size="16">sen(x), cos(x)</text><text x="383" y="397" fill="#cbd5e1" font-size="18" font-weight="700">4.º</text>
    <rect x="47" y="425" width="386" height="53" rx="9" fill="#111c30" stroke="#475569"/><rect x="58" y="434" width="38" height="35" rx="7" fill="#64748b"/><text x="77" y="460" text-anchor="middle" fill="#f8fafc" font-size="25" font-weight="900">E</text><text x="111" y="449" fill="#f8fafc" font-size="19" font-weight="700">Exponenciales</text><text x="111" y="469" fill="#94a3b8" font-size="16">eˣ, aˣ</text><text x="383" y="458" fill="#cbd5e1" font-size="18" font-weight="700">5.º</text>
  </g>
  <rect x="474" y="120" width="256" height="382" rx="16" fill="#111c30" stroke="#334155" stroke-width="2"/>
  <text x="602" y="153" text-anchor="middle" fill="#fbbf24" font-size="19" font-weight="700" font-family="system-ui, sans-serif">REPARACIÓN DE EJEMPLO</text>
  <text x="602" y="196" text-anchor="middle" fill="#f8fafc" font-size="27" font-weight="800" font-family="system-ui, sans-serif">∫ x ln(x) dx</text>
  <rect x="494" y="220" width="216" height="72" rx="10" fill="#123047"/>
  <text x="602" y="249" text-anchor="middle" fill="#7dd3fc" font-size="21" font-weight="700" font-family="system-ui, sans-serif">u = ln(x) → du = dx/x</text>
  <text x="602" y="278" text-anchor="middle" fill="#e2e8f0" font-size="20" font-family="system-ui, sans-serif">dv = x dx → v = x²/2</text>
  <path d="M 602 302 V 328" stroke="#38bdf8" stroke-width="3"/><path d="M 593 321 L 602 332 L 611 321" fill="none" stroke="#38bdf8" stroke-width="3"/>
  <text x="602" y="363" text-anchor="middle" fill="#f8fafc" font-size="21" font-weight="700" font-family="system-ui, sans-serif">uv − ∫v du</text>
  <text x="602" y="405" text-anchor="middle" fill="#fbbf24" font-size="22" font-weight="800" font-family="system-ui, sans-serif">(x²/2)ln(x)</text>
  <text x="602" y="437" text-anchor="middle" fill="#fbbf24" font-size="22" font-weight="800" font-family="system-ui, sans-serif">− x²/4 + C</text>
  <text x="602" y="475" text-anchor="middle" fill="#34d399" font-size="17" font-family="system-ui, sans-serif">L vence a A ✓</text>
  <rect x="30" y="530" width="700" height="56" rx="12" fill="#302812" stroke="#f59e0b"/>
  <text x="380" y="565" text-anchor="middle" fill="#fef3c7" font-size="22" font-weight="700" font-family="system-ui, sans-serif">∫u dv = uv − ∫v du · elegir bien simplifica la segunda integral</text>
</svg>

---

## 9. Sustitución u · contenedor con sello de despacho

**Caption:** el contenedor envuelve la subexpresión `x²` y la etiqueta `u`; el diferencial `2x dx` no se pierde: se convierte en el sello `du` que autoriza el cambio.

**Qué mirar:** primero se identifica el contenido `u=x²`, luego se comprueba el sello `du=2x dx`, se integra en el mundo simple `∫cos(u)du` y finalmente se devuelve la carga a `x`.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 570" width="100%" role="img" aria-labelledby="subst-title subst-desc">
  <title id="subst-title">Sustitución u como contenedor y du como sello de despacho</title>
  <desc id="subst-desc">Para integrar dos x por coseno de x cuadrado, se embala x cuadrado como u y dos x dx como du; el resultado es seno de x cuadrado más C.</desc>
  <defs><marker id="substArrow" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#38bdf8"/></marker></defs>
  <rect width="760" height="570" rx="18" fill="#0b1220"/>
  <text x="34" y="42" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">Aduana de integrales · sustitución u</text>
  <text x="34" y="71" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">embala la cadena interna · valida su diferencial · despacha</text>
  <rect x="32" y="105" width="696" height="173" rx="16" fill="#111c30" stroke="#334155" stroke-width="2"/>
  <text x="52" y="135" fill="#94a3b8" font-size="17" font-weight="700" font-family="system-ui, sans-serif">PAQUETE ORIGINAL</text>
  <text x="60" y="215" fill="#f8fafc" font-size="42" font-family="system-ui, sans-serif">∫ 2x cos(</text>
  <g>
    <rect x="298" y="151" width="132" height="91" rx="5" fill="#b45309" stroke="#fbbf24" stroke-width="3"/>
    <path d="M 310 158 V 235 M 326 158 V 235 M 402 158 V 235 M 418 158 V 235" stroke="#78350f" stroke-width="3"/>
    <rect x="310" y="163" width="108" height="67" rx="4" fill="#0b1220" fill-opacity="0.85"/>
    <text x="364" y="185" text-anchor="middle" fill="#7dd3fc" font-size="15" font-weight="700" font-family="system-ui, sans-serif">CONTENIDO u</text>
    <text x="364" y="219" text-anchor="middle" fill="#fbbf24" font-size="33" font-weight="800" font-family="system-ui, sans-serif">x²</text>
  </g>
  <text x="443" y="215" fill="#f8fafc" font-size="42" font-family="system-ui, sans-serif">) dx</text>
  <g transform="rotate(-7 624 196)"><rect x="550" y="158" width="148" height="72" rx="5" fill="#302812" stroke="#fbbf24" stroke-width="3" stroke-dasharray="8 4"/><text x="624" y="184" text-anchor="middle" fill="#fde68a" font-size="15" font-weight="700" font-family="system-ui, sans-serif">SELLO DE DESPACHO</text><text x="624" y="215" text-anchor="middle" fill="#fbbf24" font-size="25" font-weight="900" font-family="system-ui, sans-serif">du = 2x dx</text></g>
  <path d="M 238 164 Q 272 113 322 136" fill="none" stroke="#38bdf8" stroke-width="3" marker-end="url(#substArrow)"/><text x="241" y="124" fill="#7dd3fc" font-size="16" font-family="system-ui, sans-serif">envolver</text>
  <rect x="32" y="310" width="208" height="143" rx="14" fill="#10253a" stroke="#38bdf8" stroke-width="2"/>
  <text x="136" y="340" text-anchor="middle" fill="#7dd3fc" font-size="17" font-weight="700" font-family="system-ui, sans-serif">1 · ETIQUETAR</text>
  <text x="136" y="385" text-anchor="middle" fill="#f8fafc" font-size="27" font-weight="800" font-family="system-ui, sans-serif">u = x²</text>
  <text x="136" y="423" text-anchor="middle" fill="#fbbf24" font-size="22" font-family="system-ui, sans-serif">du = 2x dx</text>
  <rect x="276" y="310" width="208" height="143" rx="14" fill="#102a2a" stroke="#34d399" stroke-width="2"/>
  <text x="380" y="340" text-anchor="middle" fill="#6ee7b7" font-size="17" font-weight="700" font-family="system-ui, sans-serif">2 · INTEGRAR SIMPLE</text>
  <text x="380" y="386" text-anchor="middle" fill="#f8fafc" font-size="28" font-weight="800" font-family="system-ui, sans-serif">∫cos(u)du</text>
  <text x="380" y="425" text-anchor="middle" fill="#34d399" font-size="25" font-family="system-ui, sans-serif">= sen(u)+C</text>
  <rect x="520" y="310" width="208" height="143" rx="14" fill="#302812" stroke="#fbbf24" stroke-width="2"/>
  <text x="624" y="340" text-anchor="middle" fill="#fde68a" font-size="17" font-weight="700" font-family="system-ui, sans-serif">3 · DESEMBALAR</text>
  <text x="624" y="386" text-anchor="middle" fill="#f8fafc" font-size="26" font-weight="800" font-family="system-ui, sans-serif">u → x²</text>
  <text x="624" y="425" text-anchor="middle" fill="#fbbf24" font-size="24" font-weight="800" font-family="system-ui, sans-serif">sen(x²)+C</text>
  <g fill="none" stroke="#38bdf8" stroke-width="3" marker-end="url(#substArrow)"><path d="M 243 381 H 267"/><path d="M 487 381 H 511"/></g>
  <rect x="32" y="486" width="696" height="58" rx="12" fill="#111c30" stroke="#334155"/>
  <text x="52" y="522" fill="#e2e8f0" font-size="21" font-family="system-ui, sans-serif">Control: d/dx[sen(x²)+C] = 2x cos(x²)</text>
  <text x="598" y="522" fill="#34d399" font-size="20" font-weight="700" font-family="system-ui, sans-serif">✓ vuelve al origen</text>
</svg>

---

## 10. Área firmada vs. área geométrica · dos mareas

**Caption:** para `f(x)=x³−x`, el lóbulo sobre el eje aporta `+1/4` y el de abajo aporta `−1/4` en `[-1,1]`.

**Qué mirar:** firmada no significa “tamaño del agua”: las dos regiones se cancelan y dan `0`. Para medir toda el área geométrica se usa valor absoluto y ambas suman `1/2`.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 590" width="100%" role="img" aria-labelledby="signed-title signed-desc">
  <title id="signed-title">Área firmada frente a área geométrica para x cubo menos x</title>
  <desc id="signed-desc">Entre menos uno y uno hay un lóbulo positivo de área un cuarto y uno negativo de área menos un cuarto. El área firmada total es cero; la geométrica es un medio.</desc>
  <rect width="760" height="590" rx="18" fill="#0b1220"/>
  <text x="34" y="42" fill="#f8fafc" font-size="25" font-weight="700" font-family="system-ui, sans-serif">Marea del puerto · área firmada vs. geométrica</text>
  <text x="34" y="70" fill="#94a3b8" font-size="18" font-family="system-ui, sans-serif">f(x) = x³−x · cruces reales en x = −1, 0, 1</text>
  <g stroke="#1e293b" stroke-width="1"><line x1="60" y1="162.5" x2="550" y2="162.5"/><line x1="60" y1="337.5" x2="550" y2="337.5"/><line x1="100" y1="92" x2="100" y2="430"/><line x1="200" y1="92" x2="200" y2="430"/><line x1="300" y1="92" x2="300" y2="430"/><line x1="400" y1="92" x2="400" y2="430"/><line x1="500" y1="92" x2="500" y2="430"/></g>
  <path d="M 100.00,250.00 L 105.00,233.15 L 110.00,217.58 L 115.00,203.26 L 120.00,190.15 L 125.00,178.22 L 130.00,167.44 L 135.00,157.78 L 140.00,149.20 L 145.00,141.67 L 150.00,135.16 L 155.00,129.63 L 160.00,125.05 L 165.00,121.39 L 170.00,118.62 L 175.00,116.70 L 180.00,115.60 L 185.00,115.29 L 190.00,115.73 L 195.00,116.90 L 200.00,118.75 L 205.00,121.26 L 210.00,124.39 L 215.00,128.12 L 220.00,132.40 L 225.00,137.21 L 230.00,142.51 L 235.00,148.26 L 240.00,154.45 L 245.00,161.03 L 250.00,167.97 L 255.00,175.24 L 260.00,182.80 L 265.00,190.63 L 270.00,198.68 L 275.00,206.93 L 280.00,215.35 L 285.00,223.90 L 290.00,232.54 L 295.00,241.26 L 300.00,250.00 L 300 250 L 100 250 Z" fill="#0ea5e9" fill-opacity="0.42" stroke="#38bdf8" stroke-width="1.5"/>
  <path d="M 300.00,250.00 L 305.00,258.74 L 310.00,267.46 L 315.00,276.10 L 320.00,284.65 L 325.00,293.07 L 330.00,301.32 L 335.00,309.37 L 340.00,317.20 L 345.00,324.76 L 350.00,332.03 L 355.00,338.97 L 360.00,345.55 L 365.00,351.74 L 370.00,357.49 L 375.00,362.79 L 380.00,367.60 L 385.00,371.88 L 390.00,375.61 L 395.00,378.74 L 400.00,381.25 L 405.00,383.10 L 410.00,384.27 L 415.00,384.71 L 420.00,384.40 L 425.00,383.30 L 430.00,381.38 L 435.00,378.61 L 440.00,374.95 L 445.00,370.37 L 450.00,364.84 L 455.00,358.33 L 460.00,350.80 L 465.00,342.22 L 470.00,332.56 L 475.00,321.78 L 480.00,309.85 L 485.00,296.74 L 490.00,282.42 L 495.00,266.85 L 500.00,250.00 L 500 250 L 300 250 Z" fill="#fb7185" fill-opacity="0.30" stroke="#fb7185" stroke-width="1.5"/>
  <path d="M 60.00,434.80 L 68.00,390.31 L 76.00,349.72 L 84.00,312.90 L 92.00,279.70 L 100.00,250.00 L 108.00,223.66 L 116.00,200.54 L 124.00,180.52 L 132.00,163.45 L 140.00,149.20 L 148.00,137.64 L 156.00,128.64 L 164.00,122.05 L 172.00,117.75 L 180.00,115.60 L 188.00,115.47 L 196.00,117.21 L 204.00,120.71 L 212.00,125.81 L 220.00,132.40 L 228.00,140.33 L 236.00,149.47 L 244.00,159.68 L 252.00,170.84 L 260.00,182.80 L 268.00,195.43 L 276.00,208.60 L 284.00,222.18 L 292.00,236.02 L 300.00,250.00 L 308.00,263.98 L 316.00,277.82 L 324.00,291.40 L 332.00,304.57 L 340.00,317.20 L 348.00,329.16 L 356.00,340.32 L 364.00,350.53 L 372.00,359.67 L 380.00,367.60 L 388.00,374.19 L 396.00,379.29 L 404.00,382.79 L 412.00,384.53 L 420.00,384.40 L 428.00,382.25 L 436.00,377.95 L 444.00,371.36 L 452.00,362.36 L 460.00,350.80 L 468.00,336.55 L 476.00,319.48 L 484.00,299.46 L 492.00,276.34 L 500.00,250.00 L 508.00,220.30 L 516.00,187.10 L 524.00,150.28 L 532.00,109.69 L 540.00,65.20" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linejoin="round"/>
  <g stroke="#94a3b8" stroke-width="2"><line x1="48" y1="250" x2="568" y2="250"/><line x1="300" y1="440" x2="300" y2="82"/></g>
  <g fill="#f8fafc" stroke="#0b1220" stroke-width="3"><circle cx="100" cy="250" r="7"/><circle cx="300" cy="250" r="7"/><circle cx="500" cy="250" r="7"/></g>
  <g fill="#cbd5e1" font-size="17" font-family="system-ui, sans-serif">
    <text x="91" y="278">−1</text><text x="293" y="278">0</text><text x="495" y="278">1</text>
    <text x="558" y="276" fill="#fbbf24" font-weight="700">x</text><text x="313" y="99" fill="#fbbf24" font-weight="700">y</text>
    <text x="73" y="163">1/4</text><text x="73" y="342">−1/4</text>
  </g>
  <text x="162" y="211" text-anchor="middle" fill="#bae6fd" font-size="22" font-weight="800" font-family="system-ui, sans-serif">+1/4</text>
  <text x="420" y="322" text-anchor="middle" fill="#fecdd3" font-size="22" font-weight="800" font-family="system-ui, sans-serif">−1/4</text>
  <text x="145" y="196" fill="#7dd3fc" font-size="16" font-family="system-ui, sans-serif">sobre el nivel</text>
  <text x="406" y="350" fill="#fda4af" font-size="16" font-family="system-ui, sans-serif">bajo el nivel</text>
  <rect x="32" y="448" width="338" height="112" rx="14" fill="#111c30" stroke="#38bdf8" stroke-width="2"/>
  <text x="52" y="478" fill="#7dd3fc" font-size="18" font-weight="700" font-family="system-ui, sans-serif">ÁREA FIRMADA · se compensan</text>
  <text x="52" y="514" fill="#f8fafc" font-size="23" font-weight="800" font-family="system-ui, sans-serif">∫₋₁¹ (x³−x)dx</text>
  <text x="52" y="545" fill="#fbbf24" font-size="23" font-weight="800" font-family="system-ui, sans-serif">= 1/4 − 1/4 = 0</text>
  <rect x="390" y="448" width="338" height="112" rx="14" fill="#111c30" stroke="#34d399" stroke-width="2"/>
  <text x="410" y="478" fill="#6ee7b7" font-size="18" font-weight="700" font-family="system-ui, sans-serif">ÁREA GEOMÉTRICA · se suman</text>
  <text x="410" y="514" fill="#f8fafc" font-size="23" font-weight="800" font-family="system-ui, sans-serif">∫₋₁¹ |x³−x|dx</text>
  <text x="410" y="545" fill="#34d399" font-size="23" font-weight="800" font-family="system-ui, sans-serif">= 1/4 + 1/4 = 1/2</text>
</svg>

---

## Tabla final de verificación simbólica

Comprobación ejecutada con **SymPy 1.14.0** mediante igualdades exactas y aserciones. Los polígonos de las curvas son aproximaciones de dibujo; los puntos, ceros, intersecciones y valores escritos en las etiquetas provienen de estos cálculos.

| Curva / expresión | Puntos o datos usados en el SVG | Cálculo verificado |
|---|---|---|
| `f(x)=x²` | `(0,0)`, `(1,1)`, `(2,4)` | `∫₀²x²dx=8/3`; sumas derechas `R₄=15/4`, `R₈=51/16`, `R₁₆=187/64`; excesos `13/12`, `25/48`, `49/192`. |
| `f(x)=2x+1`, `g(x)=x²` | Intersecciones `(1−√2,3−2√2)` y `(1+√2,3+2√2)`; franja entre `(1,1)` y `(1,3)` | `2x+1=x² ⇔ x=1±√2`; `f(1)−g(1)=2`; `∫_(1−√2)^(1+√2)(f−g)dx=8√2/3`. |
| `f(t)=2t+1`, `A(x)=∫₀ˣf(t)dt` | `f(0)=1`, `f(1)=3`, `f(3/2)=4`; pantalla en `x=3/2` | `A(x)=x²+x`, `A(3/2)=15/4`, `A(1)=2`; `A′(x)=2x+1=f(x)`. |
| `∫x ln(x)dx` | Selección LIATE: `u=ln(x)`, `dv=x dx` | La derivada de `x²ln(x)/2−x²/4` es exactamente `x ln(x)`. |
| `∫2x cos(x²)dx` | Contenedor `u=x²`; sello `du=2x dx` | `d/dx[sen(x²)+C]=2x cos(x²)`. |
| `f(x)=x³−x` | Ceros `(−1,0)`, `(0,0)`, `(1,0)`; lóbulos con signos opuestos | `∫₋₁⁰f dx=1/4`, `∫₀¹f dx=−1/4`, `∫₋₁¹f dx=0`, `∫₋₁¹|f|dx=1/2`. |
