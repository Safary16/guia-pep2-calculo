window.PACK_FISICA = {
 "meta": {
  "titulo": "Misión Apolo — Manual de Vuelo: PEP de Física",
  "curso": "PEP · Física I · USACH",
  "profesor": "Cátedra Física I",
  "fecha": "2026-12-09",
  "version": "1.1.0",
  "fuente_verificacion": "42 ejercicios (7 bloques × 6) · 328 chequeos sympy: 298 numéricos + 22 dimensionales + 8 controles negativos (deben fallar) · 0 fallos — verify_fisica.py · gate_fisica.py (sintaxis, JSON, estructura, presencia de resultados, vocabulario, calendario)",
  "capitan": "Safari + Blablador",
  "nota_fuente": "Alcance ampliado según Moodle del profe (clase 11, 20:00, cita literal): 'envía todo desde la clase 6 (MRUA), de ahí en adelante movimiento en dos dimensiones, dinámica, trabajo, energía y colisiones'. Derivadas e integrales NO ENTRAN (declaración explícita). Los 30 problemas originales son del Banco Apolo (materiales_usach/fisica_mineria_0912 no existe); los 12 de energía/colisiones son igualmente originales y verificados por script.",
  "fecha_examen": "2026-12-17 19:30"
 },
 "prologo": "<p>En la Misión Apolo no se memorizan fórmulas: se vuelan.</p><p>Cada <b>problema</b> es una fase de vuelo con su propia bitácora; cada ley (cinemática, tiro parabólico, velocidad relativa, equilibrio, 2ª ley de Newton, trabajo y energía, cantidad de movimiento) es un sistema de la nave que enciendes según lo que Houston te pida.</p><p>Esta guía te lleva <i>del fenómeno a la maniobra al número</i>: primero ves la fase de vuelo (contexto), luego entiendes la maniobra (lógica en palabras), y al final escribes el manifiesto de vuelo (matemática en Unicode, sin LaTeX).</p><p>Las siete fases son: MRUA y caída libre (Saturno V, pluma y martillo del Apollo 15), tiro parabólico (Vomit Comet KC-135 y balística de reentrada), velocidad relativa (rendezvous Gemini–Agena), equilibrio y torques (tren de aterrizaje del Eagle, Canadarm), y DCL con 2ª ley de Newton (fuerza G de reentrada, cinturón en caída libre orbital), trabajo y energía (contabilidad del descenso del Eagle y de la reentrada, resortes de lanzamiento lunar), y cantidad de movimiento (acople Gemini–Agena, empujones en EVA, impactos de micrometeoritos).</p><p><b>Regla de oro de la Casa:</b> aquí ningún número de física nace de la intuición. Todo lo que leerás fue calculado y auditado por script con sympy y control dimensional (328 chequeos, 0 fallos). Ese es el estándar con el que debes trabajar tú también.</p><p>Si fallas, la guía no te castiga: te diagnostica. Cada error tiene su código (E-SIGNG, E-DCL, E-NORM, E-TORQ, E-PARA, E-REL, E-UNID, E-ENERG, E-CONSERV, E-PERDIDA, E-CANTMOV…) y su micro-drill.</p><p><b>Cómo usarla:</b> recupera a ciegas 2 minutos, lee el briefing de fase, estudia el ejemplo comentado, rellena el hueco del ejemplo desvanecido, resuelve solo, verifica y caza el error plantado en la solución del Inspector.</p>",
 "misiones": [
  {
   "tema": "mrua",
   "title": "M1 — Cuenta Regresiva: MRUA y Caída Libre",
   "titulo": "M1 — Cuenta Regresiva: MRUA y Caída Libre",
   "briefing": "Houston abre la ventana de lanzamiento. El Saturno V no despega a velocidad constante: en cada segundo de quema su velocidad cambia, y el cronómetro de control no admite aproximaciones. A pocos años de distancia, en el Apollo 15, David Scott suelta un martillo geológico y una pluma de halcón sobre el regolito lunar y ambos golpean el suelo juntos: sin atmósfera, la caída libre es MRUA puro, solo que con g seis veces menor. Tu misión en esta fase: elegir el eje, fijar el signo de la aceleración, elegir la ecuación que no contiene lo que no te piden, y no caer en la trampa de usar atajos simétricos cuando los extremos del movimiento no coinciden.",
   "recuperacion": [
    "¿Qué condición debe cumplir para que un movimiento sea rectilíneo uniformemente acelerado, y qué ecuaciones lo describen?",
    "Al fijar el sistema de referencia en caída libre, ¿qué decide el signo con que se escribe g, y por qué ese signo no puede cambiar a mitad del problema?"
   ],
   "concepto": "<div class='concept-grid'><div class='concept-block'><strong>1 · El fenómeno (contexto de misión)</strong><p>El Saturno V en los primeros segundos de vuelo, el rover lunar acelerando sobre el regolito, la pluma y el martillo del Apollo 15: en todos ellos la velocidad cambia a ritmo constante. La gravedad terrestre da a = 9.8 m/s²; la lunar, a = 1.62 m/s² (≈ g/6). El libro de vuelo registra tres cosas: posición, velocidad y el ritmo al que cambia la velocidad.</p></div><div class='concept-block'><strong>2 · La lógica (en palabras)</strong><p>(1) Declara el eje y su sentido positivo. (2) Anota el signo de a en ese eje (g no es «más» ni «menos»: es un vector proyectado). (3) Inventa las cinco variables (x₀, x, v₀, v, a, t) y marca las conocidas. (4) Elige la ecuación que contenga lo que buscas y <i>no</i> contenga lo que no tienes. (5) Si hay etapas, la velocidad final de una es la inicial de la siguiente y la distancia total es la suma. (6) Si y₀ ≠ y_final, aparece una cuadrática: elige la raíz físicamente válida (t > 0).</p></div><div class='concept-block'><strong>3 · La matemática (Unicode)</strong><p>v = v₀ + a·t &nbsp;|&nbsp; Δx = v₀·t + ½·a·t² &nbsp;|&nbsp; v² = v₀² + 2·a·Δx &nbsp;|&nbsp; Δx = ½·(v₀ + v)·t</p><p>Caída libre (eje +y hacia arriba): y = y₀ + v₀·t − ½·g·t², con g = 9.8 m/s² (Tierra) o 1.62 m/s² (Luna).</p></div></div>",
   "recuadro": "Escribe SIEMPRE en este orden: (1) «eje +y hacia arriba; g = 9.8 m/s²» con unidades; (2) datos listados (v₀ = …, y₀ = …); (3) la ecuación elegida en símbolos; (4) sustitución con unidades entre paréntesis; (5) resultado con unidad y un renglón de control (p. ej. verifica con v² = v₀² + 2aΔx). Si obtienes dos raíces, declara cuál descartas y por qué.",
   "trampas": [
    "Cambiar el signo de g a mitad de la solución (E-SIGNG).",
    "Usar g = 9.8 m/s² en la Luna o g = 1.62 m/s² en la Tierra (E-GRAV).",
    "Aplicar el atajo t = 2v₀/g cuando la altura final ≠ altura inicial (E-SIGNG).",
    "Olvidar la ventaja (posición y velocidad ya ganadas) de la sonda que partió antes (E-CLASIF).",
    "Mezclar km/h con m/s sin convertir (E-UNID).",
    "Usar v̄ = (v₀+v)/2 en un movimiento que no es uniformemente acelerado (E-CLASIF)."
   ],
   "rango": "+120 XP · Especialista de Lanzamiento",
   "cierre": "—Controlé la cuenta regresiva sin changing el signo de g. —Houston: copiado, Especialista. La ventana se cierra, el número no."
  },
  {
   "tema": "parabolico",
   "title": "M2 — Vomit Comet: Tiro Parabólico",
   "titulo": "M2 — Vomit Comet: Tiro Parabólico",
   "briefing": "El KC-135 de la NASA sube y baja en arcos parabólicos para fabricar 20–25 segundos de ingravidez: en el tramo útil, todo dentro de la cabina cae junto con el avión, y cualquier objeto lanzado describe la parábola balística exacta que estudiarás aquí. La misma matemática gobierna la trayectoria de una cápsula en la fase balística de reentrada y el arco de una herramienta lanzada de astronauta a astronauta en la superficie lunar, donde la falta de atmósfera convierte el modelo ideal en el modelo real. La clave de fase: el movimiento se descompone en dos historias independientes — MRU en x y caída libre en y — unidas por el mismo reloj.",
   "recuperacion": [
    "¿Por qué el movimiento de un proyectil puede analizarse por separado en cada eje, y qué es lo único que comparten las dos componentes?",
    "¿Qué se anula exactamente en el punto más alto de la trayectoria y qué magnitud se conserva durante todo el vuelo?"
   ],
   "concepto": "<div class='concept-grid'><div class='concept-block'><strong>1 · El fenómeno</strong><p>Durante la parábola del KC-135 un objeto que se desprende no vuela «hacia atrás»: conserva su velocidad horizontal y simplemente cae mientras avanza. En la Luna, sin arrastre, un astronauta que lanza una herramienta traza una parábola perfecta de 12 s de vuelo; en la Tierra, la misma maniobra dura 2 s.</p></div><div class='concept-block'><strong>2 · La lógica</strong><p>Descompón v₀ en v₀x = v₀·cos θ y v₀y = v₀·sen θ. En x no hay fuerzas ⇒ a_x = 0 ⇒ x = v₀x·t (velocidad constante). En y actúa el peso ⇒ a_y = −g ⇒ ecuaciones de caída libre. El <b>reloj es compartido</b>: el t que aparece en ambas es el mismo. Condición de nivel: y(t) = y₀. Condición de aterrizaje a distinto nivel: y(t) = 0 ⇒ cuadrática ⇒ raíz positiva.</p></div><div class='concept-block'><strong>3 · La matemática (Unicode)</strong><p>x = v₀·cos θ · t &nbsp;|&nbsp; y = y₀ + v₀·sen θ · t − ½·g·t² &nbsp;|&nbsp; v_x = v₀·cos θ (constante) &nbsp;|&nbsp; v_y = v₀·sen θ − g·t</p><p>T vuelo (mismo nivel) = 2·v₀·sen θ / g &nbsp;|&nbsp; H máx = (v₀·sen θ)²/(2g) &nbsp;|&nbsp; Alcance R = v₀²·sen 2θ / g &nbsp;|&nbsp; R máx = v₀²/g en θ = 45° (solo a nivel)</p><p>Ángulos complementarios (θ y 90°−θ) dan el MISMO alcance, distinto tiempo y distinta altura.</p></div></div>",
   "recuadro": "Plantilla de vuelo: (1) descompón v₀ (escribe cos y sen por separado, con unidades); (2) declara a_x = 0, a_y = −g con el valor de g del cuerpo celeste; (3) escribe la condición de finalización como una ecuación en y (no memorices fórmulas de nivel si y₀ ≠ 0); (4) resuelve t; (5) llevalo a x; (6) para velocidades, NUNCA composed con a_x: v_x es constante y v_y = v₀y − g·t; (7) reporta |v| = √(v_x² + v_y²) y dirección con arctan(v_y / v_x) cuidando el cuadrante por el signo de v_y.",
   "trampas": [
    "Aplicar g al eje horizontal («el peso frena el avance») (E-PARA).",
    "Decir que la velocidad es cero en el vértice: solo v_y = 0, v = v₀x (E-PARA).",
    "Usar T = 2v₀y/g cuando el aterrizaje está a otra altura (E-SIGNG).",
    "Escribir sen donde va cos al proyectar (E-ANG).",
    "Usar θ = 45° como óptimo cuando y₀ ≠ 0: no lo es (E-PARA).",
    "Calcular en grados con la calculadora en radianes (E-UNID)."
   ],
   "rango": "+180 XP · Piloto de Parábolas",
   "cierre": "—Descompuse el movimiento y el reloj hizo el resto. —Houston: parábola limpia, insignia de vuelo ganada."
  },
  {
   "tema": "relativa",
   "title": "M3 — Rendezvous: Velocidad Relativa",
   "titulo": "M3 — Rendezvous: Velocidad Relativa",
   "briefing": "Gemini 6A y Gemini 7 se encontraron en órbita en 1965 con velocidades de 8 km/s respecto a la Tierra y apenas unos centímetros por segundo respecto entre sí. Ese es el corazón del rendezvous: lo que importa para acoplarse no es la velocidad absoluta sino la relativa. En esta fase aprenderás a sumar velocidades como vectores, a descubrir que el tiempo de cruce de un pasillo depende solo de la componente útil, y a apuntar no adonde está el objetivo sino adonde <i>estará</i>. La deriva de un astronauta en EVA es el escenario de examen.",
   "recuperacion": [
    "¿Cómo se escribe la relación entre la velocidad de A respecto a B, la de A respecto a un marco de referencia y la de B respecto a ese marco?",
    "¿Por qué el tiempo de cruce de un pasillo con deriva transversal depende únicamente de la componente de la velocidad a lo largo del pasillo?"
   ],
   "concepto": "<div class='concept-grid'><div class='concept-block'><strong>1 · El fenómeno</strong><p>En la aproximación final al mecanismo de acople, la cápsula avanza por el eje de docking pero además deriva lateralmente por un thruster desalineado. El astronauta en EVA empuja su MMU a lo largo del pasillo estructural, pero el venteo de la estación lo desplaza de costado. El radar de rendezvous no mide velocidades «totales»: mide la velocidad de una nave respecto a la otra.</p></div><div class='concept-block'><strong>2 · La lógica</strong><p>Las velocidades relativas se componen como vectores: v_A/tierra = v_A/B + v_B/tierra. Para restar, se suma el opuesto. Magnitud con Pitágoras: |v| = √(v_x² + v_y²); dirección con arctan(v_y/v_x) leyendo el cuadrante por los signos. Para cruzar recto por un pasillo con deriva transversal v_c, hay que apuntar aguas arriba del objetivo: sen θ = v_c / v_propia. Para interceptar un objeto a la deriva, exige que la velocidad relativa quede alineada con la línea de visión.</p></div><div class='concept-block'><strong>3 · La matemática (Unicode)</strong><p>v_AB = v_A − v_B (componente a componente) &nbsp;|&nbsp; |v| = √(v_x² + v_y²) &nbsp;|&nbsp; φ = arctan(v_y / v_x)</p><p>t cruce = d_losillo / v_∥ &nbsp;(solo la componente paralela) &nbsp;|&nbsp; deriva = v_⊥ · t &nbsp;|&nbsp; rumbo de compensación: sen θ = v_⊥/v</p><p>Intercepción: v_rel ∥ r_rel ⇒ resolver la componente transversal = 0, luego t = |r_rel| / |v_rel|.</p></div></div>",
   "recuadro": "Dibuja SIEMPRE el triángulo de velocidades con ejes nombrados (+x, +y) antes de calcular. Descompón, suma por componentes, y recién entonces magnitud (Pitágoras) y dirección (arctan con signos). Declara por separado: rapidez media = distancia_total / tiempo_total; velocidad media = desplazamiento / tiempo_total (vector). Si el móvil vuelve al punto de partida, la velocidad media es CERO, y eso no es un error.",
   "trampas": [
    "Sumar velocidades como escalares cuando son perpendiculares u oblicuas (E-REL).",
    "Usar la magnitud de la resultante para calcular el tiempo de cruce (E-REL).",
    "Promediar (v_ida + v_vuelta)/2 como rapidez media (E-VMED).",
    "Confundir rapidez media con velocidad media (E-VMED).",
    "Apuntar a la posición actual del objetivo a la deriva en vez de a la futura (E-REL).",
    "Usar arctan del cociente sin mirar los signos de las componentes (E-ANG)."
   ],
   "rango": "+220 XP · Oficial de Rendezvous",
   "cierre": "—Alineé la velocidad relativa con la línea de visión. —Houston: contacto suave, captura confirmada."
  },
  {
   "tema": "equilibrio",
   "title": "M4 — Eagle y Canadarm: Equilibrio y Torques",
   "titulo": "M4 — Eagle y Canadarm: Equilibrio y Torques",
   "briefing": "Cuando el Eagle se posa sobre el Mar de la Tranquilidad, sus cuatro patas deben repartir el peso del módulo; si el centro de masa queda fuera del polígono de apoyo, la nave vuelca. Cuando el Canadarm maneja un payload en la bahía de carga, cada articulación debe resistir torque. En esta fase el instrumento no es una ecuación de movimiento sino un <b>eje de giro</b>: elijes bien el eje, escribes Στ = 0 y ΣF = 0, y las incógnitas caen solas. Nota de vuelo: en órbita no hay peso aparente, así que estos problemas corresponden a ensayos en Tierra, a asentamiento lunar o a maniobras con aceleraciones de traslación.",
   "recuperacion": [
    "¿Cuáles son las dos condiciones de equilibrio estático y qué choice del eje de giro conviene para eliminar incógnitas?",
    "¿Qué es exactamente el brazo de una fuerza respecto a un eje, y por qué no es en general la longitud del objeto?"
   ],
   "concepto": "<div class='concept-grid'><div class='concept-block'><strong>1 · El fenómeno</strong><p>El tren de aterrizaje del Eagle, el travesaño que soporta experimentos, el segmento del Canadarm con su cable de sujeción, la escalera de servicio contra un muro liso: todos están quietos, y quieto significa que ninguna tendencia a girar ni a trasladarse sobrevive.</p></div><div class='concept-block'><strong>2 · La lógica</strong><p>Paso 1: cuerpo aislado y DCL completo (peso propio incluido, siempre en el centro de masa de un elemento uniforme). Paso 2: elige el eje de giro DONDE hay más incógnitas (normalmente un apoyo): sus reacciones tienen brazo nulo y desaparecen de la ecuación de torques. Paso 3: brazo = distancia perpendicular desde el eje a la línea de acción de la fuerza (descomón si la fuerza es oblicua). Paso 4: signo coherente (antihorario +, horario −). Paso 5: con las reacciones del eje calculadas, cierra con ΣF_x = 0 y ΣF_y = 0.</p></div><div class='concept-block'><strong>3 · La matemática (Unicode)</strong><p>Equilibrio: ΣF_x = 0, ΣF_y = 0, Στ = 0 respecto a cualquier eje.</p><p>τ = F · b, con b = brazo perpendicular. Para una fuerza oblicua a distancia L del eje, con ángulo α entre la fuerza y la línea que une el punto con el eje: τ = F·L·sen α.</p><p>Punto material con dos cuerdas a α₁ y α₂ de la vertical: F₁·sen α₁ = F₂·sen α₂ y F₁·cos α₁ + F₂·cos α₂ = W.</p></div></div>",
   "recuadro": "Estructura obligatoria en la prueba: (1) DCL rotulado; (2) «tomo torques sobre el eje que pasa por A»; (3) cada torque escrito como F·b con el brazo explícito (p. ej. N_pared·(L·sen 60°)); (4) ecuación Στ_A = 0 con los pesos de TODOS los elementos (el propio y el montado); (5) ΣF_x = 0 y ΣF_y = 0; (6) control: recalcular torques sobre el otro apoyo y verificar que da cero.",
   "trampas": [
    "Usar la longitud del elemento como brazo en vez de la distancia perpendicular (E-TORQ).",
    "Omitir el peso de la viga/brazo propio, o colocarlo en el extremo en vez del centro (E-DCL).",
    "Incluir en la suma de torques las reacciones del eje respecto al cual se toman torques (doble conteo) (E-TORQ).",
    "Escribir N = mg cuando hay componentes verticales de tensión u otras fuerzas verticales (E-NORM).",
    "Inventar fricción en el muro cuando el enunciado dice «muro liso» (E-DCL).",
    "Usar ΣF = m·a en un cuerpo en reposo (E-ESTAT)."
   ],
   "rango": "+280 XP · Ingeniero de Estructuras de Vuelo",
   "cierre": "—Elegí el eje correcto y las incógnitas se rindieron solas. —Houston: contacto. Motor de descenso apagado."
  },
  {
   "tema": "dcl_newton",
   "title": "M5 — Fuerza G: DCL y Segunda Ley",
   "titulo": "M5 — Fuerza G: DCL y Segunda Ley",
   "briefing": "En el reingreso, un astronauta del programa Apollo soportaba hasta 6–7 g: el asiento lo empuja con una fuerza equivalente a seis o siete veces su peso. En órbita, ese mismo astronauta «no pesa» pero la Tierra sigue tirando de él con casi 770 N; su aceleración y la de la nave son idénticas, y por eso el cinturón no necesita sujetarlo. Esta fase es el corazón de la PEP: aislar el cuerpo, dibujar SOLO las fuerzas externas reales, proyectar sobre ejes bien elegidos y escribir ΣF = m·a. Nada más. Y nada menos.",
   "recuperacion": [
    "¿Qué fuerzas son externas reales sobre un cuerpo y por qué ni «ma» ni «la fuerza del movimiento» deben aparecer en el DCL?",
    "¿En qué casos la fuerza normal NO es igual al peso, y cómo se determina a partir de la segunda ley?"
   ],
   "concepto": "<div class='concept-grid'><div class='concept-block'><strong>1 · El fenómeno</strong><p>El astronauta aplastado contra el asiento en la reentrada; el técnico que empuja un contenedor de muestras; la caja que resbala en la rampa de descarga; los contrapesos del simulador de ingravidez. En cada caso el cuerpo cambia su velocidad porque algo lo empuja: contacto, cuerda, gravedad.</p></div><div class='concept-block'><strong>2 · La lógica (método DCL)</strong><p>(1) Aísla UN cuerpo. (2) Dibuja el peso (siempre, vertical ↓, mg). (3) Agrega normales ⊥ a cada superficie de contacto, tensiones a lo largo de cada cuerda, fricción solo si hay contacto y tendencia/deslizamiento. (4) NO dibujes: «fuerza del movimiento», ma, reacciones de la 3ª ley que actúan sobre OTRO cuerpo, ni componentes como si fueran fuerzas nuevas. (5) Elige ejes: uno a lo largo de la aceleración (rampas: uno sobre el plano). (6) Escribe ΣF_x = m·a_x y ΣF_y = 0 (o m·a_y). (7) Fricción estática: f ≤ μs·N (desigualdad); cinética: f = μk·N.</p></div><div class='concept-block'><strong>3 · La matemática (Unicode)</strong><p>ΣF = m·a &nbsp;|&nbsp; Izado con aceleración: T − mg = m·a ⇒ T = m(g + a) &nbsp;|&nbsp; Descenso frenado: T = m(g − a)</p><p>Plano inclinado (sin fuerza aplicada): a = g(sen θ − μk·cos θ); N = m·g·cos θ</p><p>Fuerza G aparente: N = m(g + a) para desaceleración «hacia arriba»; N/mg = número de g.</p><p>Polea ideal: a = m_B·g/(m_A + m_B); T = m_A·a = m_B(g − a).</p></div></div>",
   "recuadro": "Nunca escribas números antes del DCL. Orden ganador: DCL rotulado → ejes dibujados → ΣF_x = m·a, ΣF_y = 0 → despejar en símbolos → sustituir con unidades → control dimensional mental (N = kg·m/s²). Si el problema pregunta «¿desliza?», compara f_max = μs·N con la fuerza requerida m·a_req ANTES de suponer movimiento. En fuerza G, aclara si te piden la fuerza del asiento (N) o el número de g (N/mg).",
   "trampas": [
    "Omitir el peso del DCL (E-DCL).",
    "Escribir N = mg por reflejo cuando hay fuerzas verticales adicionales o plano inclinado (E-NORM).",
    "Dibujar «ma» o «la fuerza del movimiento» como fuerza del DCL (E-DCL).",
    "Poner la reacción de la 3ª ley en el mismo cuerpo (E-DCL).",
    "Signos de a: la aceleración no siempre tiene el sentido del movimiento (E-SIGNG).",
    "Usar μs·N como igualdad cuando el cuerpo aún no desliza (E-NORM)."
   ],
   "rango": "+350 XP · Comandante de Vuelo",
   "cierre": "—Aislé el cuerpo, dibujé solo fuerzas reales y la segunda ley hizo el resto. —Houston: restauración de comunicaciones. Bienvenido a casa."
  },
  {
   "tema": "trabajo_energia",
   "title": "M6 — Motor de Energía: Trabajo, Energía y Conservación",
   "titulo": "M6 — Motor de Energía: Trabajo, Energía y Conservación",
   "briefing": "El Saturno V quemó su primer escalón en 168 segundos haciendo un trabajo colosal; el módulo lunar Eagle descendió a régimen constante gastando retro-empuje exactamente igual al trabajo que el peso le regalaba; y en la reentrada, la cápsula convirtió 3×10¹¹ julios de energía cinética en calor y plasma en unos minutos. Energía no es «otra fórmula»: es la contabilidad de la misión. En esta fase aprendes a llevar ese libro de cuentas: cuánto trabajo entra, cuánto se almacena como cinética o potencial, y cuánto se pierde irremediablemente en el rozamiento. La regla de oro: el trabajo NETO cambia la cinética; el trabajo NO conservativo cambia la energía mecánica total.",
   "recuperacion": [
    "¿Por qué el trabajo del peso no depende de la trayectoria, pero el trabajo de la fricción sí?",
    "¿Qué significa físicamente que el trabajo neto sobre el Eagle en descenso a régimen constante sea cero?",
    "¿Cuándo es legítimo escribir «la energía se conserva» y qué ecuación se usa cuando NO lo es?"
   ],
   "concepto": "<div class='concept-grid'><div class='concept-block'><strong>1 · El fenómeno</strong><p>El astronauta del Apollo 15 suelta martillo y pluma: la energía potencial mgh se convierte íntegra en ½mv² (no hay fricción en el vacío lunar). El telescopio Hubble fue capturado y después soltado: el Canadarm hizo trabajo contra y a favor de la gravedad. La cápsula al reentrar frena brutalmente: algo absorbe 3×10¹¹ J, y ese algo es la atmósfera.</p></div><div class='concept-block'><strong>2 · La lógica (contabilidad)</strong><p>(1) Define el sistema y el instante inicial y final. (2) Clasifica cada fuerza: <i>conservativa</i> (peso, resorte) ⇒ se contabiliza como ΔU; <i>no conservativa</i> (fricción, empuje de un motor, tensión externa) ⇒ se contabiliza como W_nc. (3) Escribe una sola ecuación maestra y despeja en símbolos. (4) Control cruzado con unidades (1 J = 1 N·m = 1 kg·m²/s²).</p></div><div class='concept-block'><strong>3 · La matemática</strong><p>Trabajo de fuerza constante: W = F·d·cosθ (θ entre F y d). Cinética: K = ½·m·v². Potencial gravitatoria: U_g = m·g·h. Potencial elástica: U_e = ½·k·x². Teorema trabajo–energía: W_neto = ΔK = ½mv₁² − ½mv₀². Ecuación maestra con no conservativas: K₀ + U₀ + W_nc = K₁ + U₁. Potencia: P = W/t = F·v.</p></div></div>",
   "recuadro": "Antes de sustituir un solo número, haz tres preguntas: (1) ¿Mi sistema está aislado de fuerzas no conservativas? Si sí, conservación K₀+U₀ = K₁+U₁. Si no, K₀+U₀+W_nc = K₁+U₁ con W_nc = −f·d para fricción. (2) ¿Me piden la velocidad o la DISTANCIA hasta detenerse? Para detenerse usa 0 − ½mv₀² = −f·d ⇒ d = v₀²/(2μg), que es la versión energética de «el trabajo de la fricción se come la cinética». (3) ¿En qué planeta? El peso (y por tanto la fricción y U = mgh) usan g del lugar; la masa y la inercia no cambian nunca. Fíjate también que en W = F d cosθ el θ es el ángulo entre la FUERZA y el DESPLAZAMIENTO, no el ángulo del plano.",
   "trampas": [
    "Usar el trabajo de UNA fuerza como si fuera ΔK: solo el trabajo NETO cambia la cinética (E-ENERG).",
    "Escribir «se conserva la energía» en un problema con fricción (E-CONSERV): la mecánica NO se conserva, se conserva la TOTAL y la diferencia es calor.",
    "Olvidar cosθ en W = F·d·cosθ, sobre todo cuando la fuerza es perpendicular al movimiento (W = 0) (E-ENERG).",
    "Signos: el trabajo del peso es +mgh al BAJAR y −mgh al SUBIR; el trabajo de la fricción sobre un cuerpo que se mueve es SIEMPRE negativo (E-SIGNG).",
    "Usar g = 9.8 m/s² para el peso o la fricción en un escenario lunar (E-GRAV).",
    "Confundir ½·k·x² con k·x, o medir x desde una posición que no es la de equilibrio.",
    "Mezclar unidades de energía: 1 J = 1 N·m = 1 kg·m²/s²; 1 kWh ≠ 1 kJ (E-UNID)."
   ],
   "rango": "+400 XP · Oficial de Energía",
   "cierre": "—Llevé la contabilidad: trabajo neto, potencial, cinética, pérdida. —Houston: presupuesto de energía verificado. Green board."
  },
  {
   "tema": "colisiones",
   "title": "M7 — Contacto y Acople: Cantidad de Movimiento",
   "titulo": "M7 — Contacto y Acople: Cantidad de Movimiento",
   "briefing": "El 16 de marzo de 1966 el Gemini 8 se acopló al Agena y, minutos después, un thruster atascado puso la pareja en rotación; Armstrong tuvo que separarse y abortar. Lo que salvó la misión fue entender que en un acople no se «suma» energía sino momento: la cantidad de movimiento p = m·v se conserva en el contacto aunque la cinética se deshaga. En esta fase manejas la única magnitud que sobrevive a un choque: eliges sistema, encierras las fuerzas internas, proyectas sobre ejes y dejas que Σp se mantenga. Y cuando el enunciado dice «quedan pegados», ya sabes que vas a perder energía — eso no es un error del cálculo, es la física.",
   "recuperacion": [
    "¿Qué se conserva en un choque y qué no, y cómo lo distingues de la palabra clave del enunciado?",
    "¿Por qué en un acople perfecto la energía cinética final es SIEMPRE menor que la inicial?",
    "¿Qué significa e = 1, e = 0 y 0 < e < 1, y cómo se usa el coeficiente de restitución junto con la conservación de p?"
   ],
   "concepto": "<div class='concept-grid'><div class='concept-block'><strong>1 · El fenómeno</strong><p>Docking blando (Soyuz–ISS a 0,1 m/s) y docking duro; el empujón entre dos astronautas en EVA, que los separa para siempre; el impacto de un micrometeorito de medio gramo a 300 m/s sobre un casco; lacascade de escombros de Kessler. Todos son intercambios de momento en tiempos tan cortos que las fuerzas externas (gravedad incluida) no alcanzan a cambiar a p.</p></div><div class='concept-block'><strong>2 · La lógica (elige el sistema)</strong><p>(1) Dibuja ANTES y DESPUÉS, no durante. (2) Define el sistema = los dos cuerpos: las fuerzas de contacto son internas y se cancelan por la 3ª ley. (3) Fija el sentido positivo y asigna signos a TODAS las velocidades (E-CANTMOV). (4) Escribe Σp_antes = Σp_después en cada eje por separado. (5) Clasifica el choque y añade la ecuación que falta: elástica ⇒ K también se conserva; perfectamente inelástico ⇒ v₁' = v₂'; intermedio ⇒ e = (v₂'−v₁')/(v₁−v₂).</p></div><div class='concept-block'><strong>3 · La matemática</strong><p>p = m·v (vector). Impulso: J = F̄·Δt = Δp. Conservación 1D: m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'. Elástico 1D: v₁' = [(m₁−m₂)v₁ + 2m₂v₂]/(m₁+m₂), v₂' = [(m₂−m₁)v₂ + 2m₁v₁]/(m₁+m₂). Perfectamente inelástico: v' = (m₁v₁+m₂v₂)/(m₁+m₂). Pérdida de energía: ΔK = K_f − K_i ≤ 0. Restitución: e = |v_rel'|/|v_rel|.</p></div></div>",
   "recuadro": "Traduce el lenguaje del enunciado a física antes de calcular: «se acoplan / quedan pegados / se mueven juntos» ⇒ perfectamente inelástico, UNA velocidad final, K NO se conserva (E-PERDIDA). «choque elástico» ⇒ DOS ecuaciones: Σp y ΣK. «rebota y se separan a v relativa…» ⇒ usa e. En 2D, la conservación se aplica por componentes y nunca junte módulos con suma ridícula: |v_A| + |v_B| ≠ |p_total| (E-CANTMOV). Chequeo obligatorio al final: (i) Σp antes = Σp después con signos; (ii) K_f ≤ K_i; (iii) en un choque elástico, |v_rel| es igual antes y después. Si K_f > K_i, cometiste un error de signo.",
   "trampas": [
    "Aplicar conservación de la ENERGÍA en un choque inelástico (E-PERDIDA): sólo la cantidad de movimiento está garantizada.",
    "Tratar p como escalar y sumar módulos sin signos ni componentes (E-CANTMOV).",
    "Incluir en el «sistema» fuerzas externas o momentos externos: si hay un thruster encendido durante el choque, Σp NO se conserva.",
    "Olvidar que en un choque perfectamente inelástico la masa final es m₁+m₂.",
    "Despejar mal la fórmula elástica y obtener v' > v (imposible sin energía externa).",
    "Usar e fuera de rango: 0 ≤ e ≤ 1; e > 1 señala error de signos."
   ],
   "rango": "+450 XP · Director de Encuentro",
   "cierre": "—Encerré el sistema, conservé el momento y liquidé la energía perdida con una sola resta. —Houston: contacto y captura confirmados. Buen trabajo."
  }
 ],
 "ejemplos_fase": [
  {
   "tema": "mrua",
   "F1": [
    "Enunciado: un cohete sonda asciende verticalmente desde el reposo con aceleración constante a = 3.20 m/s² (arrastre despreciado). Halla v y altura h a los t = 12.0 s.",
    "Elige eje +y hacia arriba (sentido del movimiento) ⇒ a = +3.20 m/s²; parte del reposo ⇒ v₀ = 0.",
    "Busco v y no tengo distancia: uso v = v₀ + a·t = 0 + (3.20 m/s²)(12.0 s) = 38.4 m/s.",
    "Busco h sin conocer v final en la fórmula de la posición: h = v₀·t + ½·a·t² = 0 + ½(3.20)(12.0²) = ½·3.20·144 = 230.4 m.",
    "Control cruzado con v² = v₀² + 2aΔx: (38.4)² = 1474.6 y 2(3.20)(230.4) = 1474.6 ✔.",
    "Respuesta: v = 38.4 m/s (≈138 km/h); h = 230.4 m."
   ],
   "F2": [
    "Enunciado: una pieza se suelta (v₀ = 0) desde 78.4 m en la Tierra, g = 9.8 m/s². Halla t de caída y v de impacto.",
    "Eje +y hacia abajo simplifica: a = +9.8 m/s², v₀ = 0, Δy = +78.4 m.",
    "Con v₀ = 0: Δy = ½·g·t² ⇒ t = √(2Δy/g) = √(___/9.8) = ___ s.",
    "v = g·t = (9.8)(___) = ___ m/s.",
    "Control: v = √(2gh) = √(2·9.8·78.4) = ___ m/s (mismo valor ✔)."
   ],
   "F3": "Un modelo a escala del descensor del Eagle se deja caer desde 20.0 m sobre el regolito lunar (g_L = 1.62 m/s²). Halla t y v de impacto, y repite en la Tierra. Explica por qué el impacto lunar es más lento aunque la masa sea la misma."
  },
  {
   "tema": "parabolico",
   "F1": [
    "Enunciado: en la fase de recuperación de un vuelo parabólico del KC-135, un paquete se lanza desde el piso a v₀ = 30.0 m/s con θ = 40° (g = 9.8 m/s², mismo nivel). Halla T, R y H máx.",
    "Descompongo: v₀x = 30.0·cos40° = 30.0(0.7660) = 22.98 m/s; v₀y = 30.0·sen40° = 30.0(0.6428) = 19.28 m/s.",
    "En x no hay fuerzas ⇒ a_x = 0 ⇒ x = 22.98·t (velocidad horizontal constante).",
    "En y: a_y = −9.8 m/s². En el vértice v_y = 0 ⇒ t_sub = 19.28/9.8 = 1.968 s.",
    "T = 2·t_sub = 3.936 s (porque aterriza al mismo nivel del que partió).",
    "R = v₀x·T = 22.98 × 3.936 = 90.5 m.",
    "H = v₀y²/(2g) = (19.28)²/(19.6) = 371.9/19.6 = 18.97 m.",
    "Control: R = v₀²·sen2θ/g = 900(0.9848)/9.8 = 90.5 m ✔."
   ],
   "F2": [
    "Enunciado: v₀ = 25.0 m/s con θ = 30°, mismo nivel, g = 9.8 m/s².",
    "v₀x = 25.0·cos30° = ___ m/s; v₀y = 25.0·sen30° = ___ m/s.",
    "t_sub = v₀y/g = ___ s; T = 2·t_sub = ___ s.",
    "R = v₀x·T = ___ m (verifica con v₀²·sen60°/9.8).",
    "H = v₀y²/(2g) = ___ m; en el vértice la velocidad es ___ m/s y su dirección es ___."
   ],
   "F3": "En la Luna (g_L = 1.62 m/s², sin atmósfera) un astronauta lanza una herramienta a 20.0 m/s con 30°. Halla T, R y H, y compara con los valores terrestres. Justifica con una frase por qué el alcance lunar es ~6 veces mayor."
  },
  {
   "tema": "relativa",
   "F1": [
    "Enunciado: la cápsula Gemini se acerca al Agena con 8.0 cm/s en +x y 6.0 cm/s en +y respecto al marco de aproximación. Halla la magnitud y dirección de la velocidad relativa de aproximación.",
    "Las componentes ya están dadas: v_x = 8.0, v_y = 6.0 (cm/s).",
    "Magnitud: |v| = √(8.0² + 6.0²) = √(64+36) = √100 = 10.0 cm/s.",
    "Dirección: φ = arctan(v_y/v_x) = arctan(6/8) = arctan(0.75) = 36.87° sobre +x (primer cuadrante: ambas componentes positivas).",
    "Esto es la velocidad de cierre según el radar de rendezvous: 10 cm/s a 37°."
   ],
   "F2": [
    "Enunciado: un astronauta en EVA cruza un pasillo estructural de 150 m; su MMU lo impulsa a 5.0 m/s a lo largo del pasillo (+y) y el venteo de la estación lo arrastra a 3.0 m/s en +x.",
    "Magnitud de la velocidad respecto a la estación: |v| = √(5.0² + 3.0²) = ___ m/s a ___° de +y.",
    "Tiempo de cruce: depende SOLO de la componente a lo largo del pasillo ⇒ t = 150/___ = ___ s.",
    "Deriva lateral acumulada: x = 3.0 × ___ = ___ m.",
    "Observa: si usaras |v| para el tiempo obtendrías un valor menor e incorrecto."
   ],
   "F3": "Un vehículo de rescate debe interceptar a un astronauta que está 400 m adelante (+x) y deriva a 2.0 m/s en −y; el vehículo hace 5.0 m/s. Halla el rumbo (ángulo) y el tiempo de intercepción, imponiendo que la velocidad relativa quede sobre la línea de visión."
  },
  {
   "tema": "equilibrio",
   "F1": [
    "Enunciado: en el ensayo de izaje en Tierra, un módulo de 1500 kg cuelga en reposo de dos cuerdas simétricas que forman 60° entre sí (30° cada una con la vertical). Halla la tensión.",
    "DCL del módulo: peso W = mg = 1500(9.8) = 14700 N ↓; T₁ y T₂ a 30° de la vertical, hacia arriba a los lados.",
    "ΣF_y = 0: T₁·cos30° + T₂·cos30° − W = 0.",
    "Simetría ⇒ T₁ = T₂ = T ⇒ 2T·cos30° = 14700.",
    "T = 14700/(2·0.8660) = 14700/1.7321 = 8487 N ≈ 8.49 kN.",
    "Control ΣF_x = 0: T·sen30° a cada lado, iguales y opuestas ✔. Nota: T > W/2 porque las cuerdas tiran oblicuo."
   ],
   "F2": [
    "Enunciado: un travesaño horizontal uniforme de 6.0 m y 100 kg se apoya en A y B (extremos); un experimento de 200 kg cuelga a 1.5 m de A.",
    "Torque sobre A (las reacciones en A tienen brazo nulo y desaparecen): Στ_A = 0.",
    "R_B·(6.0) = W_viga·(3.0) + W_exp·(1.5) = (980)(3.0) + (1960)(1.5) = ___ N·m.",
    "R_B = ___/6.0 = ___ N.",
    "ΣF_y = 0 ⇒ R_A = (980 + 1960) − R_B = ___ N. Verifica tomando torques sobre B."
   ],
   "F3": "El segmento del Canadarm (3.0 m, 240 N, uniforme) está pivoteado en un extremo y sostenido por un cable horizontal en el otro, con un payload de 600 N colgando a 2.0 m del pivote. Halla la tensión del cable y las componentes de la reacción en el pivote."
  },
  {
   "tema": "dcl_newton",
   "F1": [
    "Enunciado: durante el ascenso, un astronauta de 90 kg soporta una aceleración vertical hacia arriba de 3g. ¿Con qué fuerza lo empuja el asiento? ¿A cuántos g «aparentes» equivale?",
    "DCL del astronauta: N (asiento) ↑, W = mg = 882 N ↓. La aceleración es hacia arriba ⇒ a > 0.",
    "ΣF = m·a: N − mg = m·a con a = 3g = 29.4 m/s².",
    "N = m(g + a) = 90(9.8 + 29.4) = 90(39.2) = 3528 N.",
    "g aparentes: N/(mg) = 3528/882 = 4.0 g (3 g de aceleración + 1 g de peso propio).",
    "Control dimensional: kg·m/s² = N ✔."
   ],
   "F2": [
    "Enunciado: una caja de 40 kg sobre piso horizontal es arrastrada por una fuerza horizontal de 200 N; μk = 0.30.",
    "DCL: W = 392 N ↓, N ↑, F = 200 N →, f = μk·N ←.",
    "ΣF_y = 0 (a_y = 0) ⇒ N = mg = ___ N.",
    "f = μk·N = 0.30(___)= ___ N.",
    "ΣF_x = m·a ⇒ a = (200 − ___)/40 = ___ m/s²."
   ],
   "F3": "Durante la reentrada una cápsula desacelera verticalmente a 8.0 g (aceleración dirigida hacia arriba). Para un astronauta de 80 kg, halla la fuerza del asiento, los g aparentes y compáralos con la situación en caída libre orbital (donde N = 0 pero el peso gravitatorio NO es cero)."
  },
  {
   "tema": "trabajo_energia",
   "F1": [
    "Enunciado: un técnico empuja un contenedor de muestras por el piso horizontal del hangar con una fuerza de 50 N dirigida a 60° sobre la horizontal, durante 12 m de desplazamiento horizontal. ¿Cuánto trabajo realiza la fuerza del técnico?",
    "Clasifico la fuerza: es constante, y su punto de aplicación se desplaza d = 12 m horizontal.",
    "El ángulo θ en W = F·d·cosθ es el ángulo entre la FUERZA y el DESPLAZAMIENTO ⇒ θ = 60°.",
    "W = (50 N)(12 m)(cos 60°) = 600 × 0.5 = 300 J.",
    "La componente vertical de la fuerza (50·sen60° = 43.3 N) disminuye la normal, pero su trabajo es cero porque es perpendicular al desplazamiento.",
    "Respuesta: W = 300 J."
   ],
   "F2": [
    "Enunciado: un rover de prueba de 1000 kg pasa de 10 a 20 m/s sobre piso horizontal. ¿Trabajo neto realizado? Si la fuerza motriz es 5000 N, ¿qué distancia recorre?",
    "Teorema trabajo–energía: W_neto = ΔK = ½m(v₁² − v₀²).",
    "ΔK = ½(1000)(400 − 100) = 500 × 300 = 150 000 J.",
    "Con W = F·d ⇒ d = 150000/5000 = 30 m.",
    "Control: ese trabajo neto NO es el trabajo del motor si hay fricción; aquí el enunciado dice fuerza neta = 5000 N.",
    "Respuesta: W_neto = 1,5×10⁵ J; d = 30 m."
   ],
   "F3": [
    "Enunciado: sobre la Luna (g_L = 1.62 m/s²) una sonda de 20 kg desliza por el regolito con v₀ = 6 m/s y una fuerza de fricción constante de 4 N. ¿Velocidad tras 30 m?",
    "Fuerzas: normal y peso perpendiculares al movimiento ⇒ W = 0; fricción ⇒ W_f = −f·d = −(4)(30) = −120 J.",
    "Solo actúa fricción ⇒ W_neto = −120 J = ΔK.",
    "K₀ = ½(20)(36) = 360 J ⇒ K_f = 360 − 120 = 240 J.",
    "v = √(2K_f/m) = √(2·240/20) = √24 = 4.90 m/s.",
    "Control con cinemática: a = −f/m = −0.2 m/s²; v² = 36 − 2(0.2)(30) = 36 − 12 = 24 ⇒ v = 4.90 m/s ✔ (nota: g_L no aparece, la masa sí).",
    "Respuesta: v = 4.90 m/s."
   ]
  },
  {
   "tema": "colisiones",
   "F1": [
    "Enunciado: en EVA, una astronauta de 60 kg empuja a un colega de 80 kg inicialmente en reposo, quedando ella con 1.5 m/s en dirección contraria. ¿Velocidad del colega? ¿Se conserva K?",
    "Sistema = ambos; el empujón es interno ⇒ Σp se conserva. Inicialmente p = 0.",
    "Tomando +x hacia la astronauta: p_f = (60)(+1.5) + (80)v_B = 0 ⇒ v_B = −90/80 = −1.125 m/s (dirección opuesta).",
    "K_i = 0; K_f = ½(60)(1.5²) + ½(80)(1.125²) = 67.5 + 50.6 = 118.1 J.",
    "La energía NO se conservó: provino del trabajo metabólico (fuerza interna con fuentes químicas). Σp sí, intacto.",
    "Respuesta: v_B = 1.125 m/s en sentido opuesto; K aumentó de 0 a 118 J por energía química."
   ],
   "F2": [
    "Enunciado: un contenedor de 2 kg a 5 m/s golpea y queda pegado a otro de 3 kg en reposo (acople duro en riel de pruebas). ¿v final y ΔK?",
    "Perfectamente inelástico ⇒ v' = (m₁v₁ + m₂v₂)/(m₁+m₂).",
    "v' = (2·5 + 3·0)/5 = 2 m/s.",
    "K_i = ½(2)(25) = 25 J; K_f = ½(5)(4) = 10 J.",
    "ΔK = 10 − 25 = −15 J ⇒ se disipó el 60 % de la energía en deformación y calor. Esto es FÍSICA, no un error de cálculo.",
    "Control de p: p_i = 10 kg·m/s = p_f = 5×2 ✔.",
    "Respuesta: v' = 2 m/s; se pierden 15 J (60 %)."
   ],
   "F3": [
    "Enunciado: antes de un contacto, dos cargas se acercan con v₁ = +8 m/s y v₂ = −4 m/s; después se separan con v₁' = −1 m/s y v₂' = +5 m/s. ¿Coeficiente de restitución? ¿Qué tipo de contacto es?",
    "e = (v₂' − v₁')/(v₁ − v₂) con los sentidos ya asignados.",
    "Numerador: 5 − (−1) = 6; denominador: 8 − (−4) = 12.",
    "e = 6/12 = 0.5 ⇒ choque INELÁSTICO (0 < e < 1).",
    "Comprueba con K: K_i = ½m₁(64) + ½m₂(16); K_f = ½m₁(1) + ½m₂(25) ⇒ siempre K_f < K_i cuando e < 1.",
    "Respuesta: e = 0.5, choque inelástico."
   ]
  }
 ],
 "plantados": [
  {
   "tema": "mrua",
   "error_code": "E-SIGNG",
   "pista": "Solución de vuelo ya escrita. Un paso olvidó un dato de la maniobra (¿v₀?).",
   "paso_error_idx": 3,
   "solucion": [
    "Enunciado: un objeto es lanzado verticalmente hacia abajo a 5.0 m/s desde 45.0 m (g = 9.8 m/s²).",
    "Eje +y hacia arriba ⇒ v₀ = −5.0 m/s, y₀ = 45.0 m, a = −9.8 m/s².",
    "y(t) = 45 − 5.0·t − 4.9·t²; y = 0 ⇒ 4.9t² + 5t − 45 = 0 ⇒ t = (−5 + √907)/9.8 = 2.563 s.",
    "Velocidad de impacto: v = g·t = (9.8)(2.563) = 25.1 m/s.",
    "Respuesta: t = 2.56 s; v = 25.1 m/s hacia abajo."
   ],
   "corregido": [
    "El paso 4 usó v = g·t, que corresponde a una caída desde el REPOSO (v₀ = 0); aquí v₀ = −5.0 m/s.",
    "Correcto: v = v₀ + a·t = −5.0 − 9.8(2.563) = −30.1 m/s.",
    "Control con v² = v₀² + 2aΔy: (−5)² + 2(−9.8)(−45) = 25 + 882 = 907 ⇒ |v| = √907 = 30.1 m/s ✔.",
    "Respuesta: t = 2.56 s; v = 30.1 m/s hacia abajo (E-SIGNG: nunca borres v₀)."
   ]
  },
  {
   "tema": "mrua",
   "error_code": "E-CLASIF",
   "pista": "En un encuentro (persecución) falta contabilizar lo que el primero ya ganó.",
   "paso_error_idx": 2,
   "solucion": [
    "Enunciado: la sonda A pasa por la baliza a 8.0 m/s con a = 2.0 m/s²; 3.0 s después la sonda B pasa por la baliza desde el reposo con a = 4.0 m/s².",
    "Sea t el tiempo desde que B arranca. Posición de B: x_B = ½(4.0)t² = 2t².",
    "Posición de A desde la baliza: x_A = 8.0t + ½(2.0)t² = 8t + t².",
    "2t² = 8t + t² ⇒ t² − 8t = 0 ⇒ t = 8.0 s.",
    "Distancia: x = 2(8.0²) = 128 m."
   ],
   "corregido": [
    "A lleva 3.0 s de ventaja: en ese lapso ganó x₀ = 8.0(3) + ½(2.0)(3²) = 24 + 9 = 33 m y velocidad v₀A = 8.0 + 2.0(3) = 14 m/s.",
    "Posición de A: x_A = 33 + 14t + ½(2.0)t² = 33 + 14t + t².",
    "2t² = 33 + 14t + t² ⇒ t² − 14t − 33 = 0 ⇒ t = 7 + √82 = 16.06 s (raíz positiva).",
    "x = 2(16.06²) = 515.6 m (E-CLASIF: el movimiento previo no se borra)."
   ]
  },
  {
   "tema": "parabolico",
   "error_code": "E-PARA",
   "pista": "Un paso le puso aceleración al eje equivocado.",
   "paso_error_idx": 1,
   "solucion": [
    "Enunciado: en el KC-135 un objeto sale con v₀ = 25.0 m/s a 40°. Halla su velocidad 2.00 s después.",
    "v₀x = 25.0cos40° = 19.15 m/s; v₀y = 25.0sen40° = 16.07 m/s.",
    "La gravedad frena también el avance: a_x = −9.8 m/s².",
    "v_x(2) = 19.15 − 9.8(2.00) = −0.45 m/s; v_y(2) = 16.07 − 19.6 = −3.53 m/s.",
    "|v| = √(0.45² + 3.53²) = 3.56 m/s."
   ],
   "corregido": [
    "En x NO actúa ninguna fuerza (despreciando el arrastre) ⇒ a_x = 0 ⇒ v_x = 19.15 m/s constante.",
    "v_y(2) = 16.07 − 9.8(2.00) = −3.53 m/s (negativa ⇒ ya desciende; t_subida = 16.07/9.8 = 1.64 s).",
    "|v| = √(19.15² + 3.53²) = √379.2 = 19.47 m/s.",
    "Dirección: φ = arctan(−3.53/19.15) = −10.4° (10.4° bajo la horizontal) (E-PARA)."
   ]
  },
  {
   "tema": "parabolico",
   "error_code": "E-PARA",
   "pista": "En el punto más alto se exageró lo que se anula.",
   "paso_error_idx": 1,
   "solucion": [
    "Enunciado: en la Luna se lanza una herramienta a 20.0 m/s con 30° (g_L = 1.62 m/s²). ¿Velocidad en el vértice?",
    "v₀x = 17.32 m/s; v₀y = 10.0 m/s.",
    "En el punto más alto la velocidad del proyectil es cero.",
    "Respuesta: v = 0."
   ],
   "corregido": [
    "En el vértice se anula SOLO la componente vertical: v_y = 0.",
    "La componente horizontal no tiene aceleración ⇒ v_x = 17.32 m/s se conserva.",
    "v = v_x = 17.32 m/s, horizontal (E-PARA: «v = 0 en el vértice» es el error clásico)."
   ]
  },
  {
   "tema": "relativa",
   "error_code": "E-REL",
   "pista": "Dos velocidades perpendiculares fueron sumadas como si fueran colineales.",
   "paso_error_idx": 1,
   "solucion": [
    "Enunciado: un astronauta cruza un pasillo de 120 m con 4.0 m/s a lo largo del pasillo; la deriva transversal es 2.0 m/s.",
    "Velocidades: 4.0 m/s y 2.0 m/s.",
    "Velocidad total = 4.0 + 2.0 = 6.0 m/s.",
    "t = 120/6.0 = 20 s.",
    "Deriva = 2.0(20) = 40 m."
   ],
   "corregido": [
    "Son perpendiculares ⇒ Pitágoras: |v| = √(4.0² + 2.0²) = 4.47 m/s a arctan(2/4) = 26.6° del eje del pasillo.",
    "El tiempo de cruce usa SOLO la componente a lo largo del pasillo: t = 120/4.0 = 30 s.",
    "Deriva = 2.0(30) = 60 m (E_REL: la deriva no acorta el pasillo)."
   ]
  },
  {
   "tema": "relativa",
   "error_code": "E-VMED",
   "pista": "Se promedió la rapidez de ida y vuelta en lugar de calcular con la definición.",
   "paso_error_idx": 2,
   "solucion": [
    "Enunciado: un vehículo de servicio recorre 8.0 km hacia un módulo y regresa; su velocidad propia es 24 km/h y la deriva del corredor es 4.0 km/h.",
    "Contra la deriva: 24 − 4 = 20 km/h; a favor: 24 + 4 = 28 km/h.",
    "t_ida = 8/20 = 0.400 h; t_vuelta = 8/28 = 0.2857 h; t_total = 0.6857 h.",
    "Rapidez media = (20 + 28)/2 = 24 km/h.",
    "Respuesta: 24 km/h."
   ],
   "corregido": [
    "Rapidez media = distancia_total / tiempo_total = 16 km / 0.6857 h = 23.33 km/h (armónica, no aritmética).",
    "t_ida = 24.0 min, t_vuelta = 17.14 min, t_total = 41.14 min.",
    "Velocidad media VECTORIAL = desplazamiento/t = 0 (vuelve al punto de partida) (E-VMED)."
   ]
  },
  {
   "tema": "equilibrio",
   "error_code": "E-TORQ",
   "pista": "Se usó una longitud donde iba una distancia perpendicular.",
   "paso_error_idx": 1,
   "solucion": [
    "Enunciado: escalera uniforme de 5.00 m y 200 N a 60° con el suelo, muro liso; un técnico de 600 N a 4.00 m medida sobre la escalera. Halla N_pared.",
    "Tomo torques sobre el pie de la escalera.",
    "Brazo de N_pared = 5.00 m (longitud de la escalera).",
    "N_pared·5.00 = 200(2.5cos60°) + 600(4cos60°) = 250 + 1200 = 1450 N·m.",
    "N_pared = 290 N."
   ],
   "corregido": [
    "N_pared es horizontal ⇒ su brazo es la ALTURA del punto de contacto: 5.00·sen60° = 4.330 m.",
    "N_pared·4.330 = 1450 ⇒ N_pared = 334.9 N.",
    "ΣF_x = 0 ⇒ f_piso = 334.9 N; ΣF_y = 0 ⇒ N_piso = 800 N; μ_min = 334.9/800 = 0.419 (E-TORQ)."
   ]
  },
  {
   "tema": "equilibrio",
   "error_code": "E-DCL",
   "pista": "Falta una fuerza en el balance de torques (la del propio elemento).",
   "paso_error_idx": 1,
   "solucion": [
    "Enunciado: travesaño uniforme de 8.00 m y 200 kg sobre apoyos A y B; experimento de 300 kg a 2.00 m de A.",
    "Στ_A = 0.",
    "R_B·(8.00) = (300·9.8)(2.00) = 5880 N·m.",
    "R_B = 735 N.",
    "R_A = 2940 − 735 = 2205 N."
   ],
   "corregido": [
    "El travesaño tiene su propio peso: W_v = 200(9.8) = 1960 N actuando en el centro (4.00 m de A).",
    "R_B(8.00) = 1960(4.00) + 2940(2.00) = 7840 + 5880 = 13720 N·m ⇒ R_B = 1715 N.",
    "R_A = (1960 + 2940) − 1715 = 3185 N.",
    "Control sobre B: R_A(8) = 3185(8) = 25480 = 1960(4) + 2940(6) = 7840 + 17640 ✔ (E-DCL)."
   ]
  },
  {
   "tema": "dcl_newton",
   "error_code": "E-NORM",
   "pista": "La normal se escribió por reflejo, sin mirar el DCL.",
   "paso_error_idx": 1,
   "solucion": [
    "Enunciado: se empuja un contenedor de 60.0 kg con 250 N a 30° bajo la horizontal; μk = 0.25.",
    "DCL: W = 588 N ↓, N ↑, F = 250 N a 30° bajo la horizontal, f ←.",
    "N = mg = 588 N.",
    "f = 0.25(588) = 147 N.",
    "a = (250cos30° − 147)/60 = (216.5 − 147)/60 = 1.16 m/s²."
   ],
   "corregido": [
    "ΣF_y = 0 (no hay aceleración vertical): N − W − F·sen30° = 0.",
    "N = 588 + 250(0.500) = 588 + 125 = 713 N (empujar hacia abajo aumenta la normal).",
    "f = 0.25(713) = 178.25 N.",
    "a = (216.5 − 178.25)/60 = 0.638 m/s² (E-NORM: N = mg solo si no hay otras fuerzas verticales)."
   ]
  },
  {
   "tema": "dcl_newton",
   "error_code": "E-DCL",
   "pista": "Se aplicó equilibrio a un cuerpo que acelera.",
   "paso_error_idx": 1,
   "solucion": [
    "Enunciado: una cápsula de 2000 kg es izada con aceleración de 1.50 m/s² hacia arriba. Halla la tensión.",
    "DCL: T ↑, W = 19600 N ↓.",
    "Está colgada ⇒ T = W = 19600 N.",
    "Respuesta: T = 19.6 kN."
   ],
   "corregido": [
    "No está en equilibrio: a = 1.50 m/s² ⇒ ΣF = m·a.",
    "T − mg = m·a ⇒ T = m(g + a) = 2000(9.8 + 1.5) = 2000(11.3) = 22600 N = 22.6 kN.",
    "Control: a = (T − mg)/m = (22600 − 19600)/2000 = 1.50 m/s² ✔ (E-DCL/E-ESTAT)."
   ]
  },
  {
   "tema": "trabajo_energia",
   "error_code": "E-CONSERV",
   "pista": "Solución de vuelo ya escrita. Alguien declaró una conservación que el piso del hangar no respeta.",
   "paso_error_idx": 2,
   "solucion": [
    "Enunciado: un contenedor de 10 kg desliza por el piso horizontal con v₀ = 8.0 m/s y μ_k = 0.25. ¿A qué distancia se detiene?",
    "Fuerzas sobre el contenedor: peso y normal perpendiculares al movimiento; fricción opuesta al movimiento. No hay cambio de altura.",
    "No hay fuerzas externas visibles ⇒ la energía mecánica se conserva: K_i + U_i = K_f + U_f.",
    "Como U_i = U_f, entonces ½(10)(8²) = ½(10)v_f² ⇒ v_f² = 64 ⇒ v_f = 8.0 m/s.",
    "Respuesta: el contenedor no se detiene; sigue a 8.0 m/s indefinidamente."
   ],
   "corregido": [
    "El paso 3 declaró conservación de la energía MECÁNICA, pero la fricción es una fuerza NO conservativa: la mecánica no se conserva (E-CONSERV). Lo que se conserva es la energía TOTAL, y la diferencia se va en calor.",
    "Correcto: usar la ecuación con trabajo no conservativo, 0 − ½(10)(8²) = −f·d, con f = μ_k m g = 0.25(10)(9.8) = 24.5 N.",
    "320 J = 24.5·d ⇒ d = 13.06 m.",
    "Atajo: d = v₀²/(2μ_k g) = 64/(2·0.25·9.8) = 64/4.90 = 13.1 m.",
    "Control cinemático: a = −μ_k g = −2.45 m/s²; d = v₀²/(2|a|) = 64/4.90 = 13.06 m ✔ (dos vías, un número)."
   ]
  },
  {
   "tema": "trabajo_energia",
   "error_code": "E-ENERG",
   "pista": "Solución de vuelo ya escrita. Falta restar una cuenta que la gravedad pasa silenciosamente.",
   "paso_error_idx": 3,
   "solucion": [
    "Enunciado: un brazo de izaje del hangar eleva 200 kg desde el reposo con aceleración constante 1.5 m/s² durante los primeros 10 m. ¿Energía cinética al final del tramo?",
    "DCL: T − mg = ma ⇒ T = m(g + a) = 200(9.8 + 1.5) = 2260 N.",
    "Trabajo de la tensión: W_T = T·d = 2260 × 10 = 22 600 J.",
    "Teorema trabajo–energía ⇒ K = W_T = 22 600 J.",
    "Respuesta: K = 22 600 J."
   ],
   "corregido": [
    "El paso 4 igualó K al trabajo de UNA sola fuerza (E-ENERG): el teorema trabajo–energía exige el trabajo NETO de TODAS las fuerzas.",
    "Trabajo del peso al subir: W_g = −m g h = −200(9.8)(10) = −19 600 J.",
    "W_neto = 22 600 − 19 600 = 3000 J ⇒ K = 3000 J (no 22 600 J).",
    "De paso: v = √(2K/m) = √(2·3000/200) = √30 = 5.48 m/s.",
    "Control cinemático: v² = 2 a d = 2(1.5)(10) = 30 ⇒ v = 5.48 m/s ✔; el 89 % del trabajo del motor se quedó como energía potencial."
   ]
  },
  {
   "tema": "colisiones",
   "error_code": "E-PERDIDA",
   "pista": "Solución de vuelo ya escrita. Se exigió a la energía cinética algo que solo la cantidad de movimiento puede prometer.",
   "paso_error_idx": 1,
   "solucion": [
    "Enunciado: un contenedor de 1000 kg a 6.0 m/s choca y queda pegado a otro contenedor idéntico en reposo. ¿Velocidad final?",
    "En todo choque se conserva la cantidad de movimiento Y la energía cinética.",
    "K_i = ½(1000)(6.0²) = 18 000 J.",
    "K se conserva: ½(2000)v² = 18 000 ⇒ v² = 18 ⇒ v = 4.24 m/s.",
    "Respuesta: v = 4.24 m/s."
   ],
   "corregido": [
    "El paso 2 supuso que K se conserva en todo choque (E-PERDIDA): en un sistema aislado SOLO Σp está garantizada; K se conserva únicamente si el choque es elástico (e = 1).",
    "«Queda pegado» ⇒ perfectamente inelástico, masa final 2000 kg, UNA velocidad:",
    "v' = (1000·6.0 + 1000·0)/2000 = 3.0 m/s.",
    "K_f = ½(2000)(9.0) = 9000 J: se disipan 9000 J, el 50 % exacto (resultado clásico para masas iguales con una en reposo).",
    "Control de p: p_i = 6000 kg·m/s = p_f = 2000(3.0) ✔; y K_f < K_i ✔."
   ]
  },
  {
   "tema": "colisiones",
   "error_code": "E-CANTMOV",
   "pista": "Solución de vuelo ya escrita. Un vector se trató como si fuera un número.",
   "paso_error_idx": 1,
   "solucion": [
    "Enunciado: en un riel sin fricción, el carro A (2.0 kg) viaja a 4.0 m/s y el B (3.0 kg) viaja a 4.0 m/s en sentido OPUESTO. Chocan y quedan pegados. ¿Velocidad final?",
    "p_i = m_A v_A + m_B v_B = 2.0(4.0) + 3.0(4.0) = 20 kg·m/s.",
    "Se conserva p: (2.0 + 3.0)v' = 20 ⇒ v' = 4.0 m/s.",
    "Respuesta: 4.0 m/s en el sentido del carro A."
   ],
   "corregido": [
    "El paso 2 sumó MÓDULOS sin asignar signos (E-CANTMOV): la cantidad de movimiento es un vector y en 1D el signo ES la dirección.",
    "Fijando +x hacia A: v_A = +4.0 m/s, v_B = −4.0 m/s ⇒ p_i = 2(+4.0) + 3(−4.0) = 8 − 12 = −4 kg·m/s.",
    "v' = −4/5.0 = −0.80 m/s: el signo negativo indica que el conjunto se mueve en el sentido de B (la masa mayor), a 0.80 m/s.",
    "Control de energía: K_i = ½(2)(16) + ½(3)(16) = 16 + 24 = 40 J; K_f = ½(5)(0.64) = 1.6 J ⇒ se disipan 38.4 J (96 %) ✔ coherente con e = 0.",
    "Moraleja: p_i pequeño (casi se cancelan) pero K_i enorme ⇒ choque devastador. Exactamente por eso las velocidades relativas de acople se miden en milímetros por segundo."
   ]
  }
 ],
 "ejercicios": [
  {
   "id": "mrua-01",
   "tema": "mrua",
   "nivel": 1,
   "enunciado": "🟢 En la prueba en Tierra del rover lunar (g = 9.8 m/s²), el vehículo parte del reposo y acelera uniformemente a 1.20 m/s² durante 8.0 s. Halla su velocidad final (en m/s y km/h) y la distancia recorrida.",
   "pasos": [
    {
     "hizo": "Identifico el modelo: aceleración constante, movimiento rectilíneo ⇒ MRUA. Velocidad inicial v₀ = 0.",
     "porque": "Todos los datos (a, t, v₀) son constantes en el tiempo; si a variara habría que integrar o usar etapas."
    },
    {
     "hizo": "Elijo eje +x en el sentido del movimiento ⇒ a = +1.20 m/s².",
     "porque": "Fijar el sentido positivo antes de sustituir elimina el error de signo (E-SIGNG)."
    },
    {
     "hizo": "Uso v = v₀ + a·t = 0 + (1.20 m/s²)(8.0 s) = 9.6 m/s.",
     "porque": "Me sirve porque conozco a y t, y no necesito la distancia."
    },
    {
     "hizo": "Convierto: 9.6 m/s × 3.6 = 34.6 km/h.",
     "porque": "1 m/s = 3.6 km/h exacto; el 3.6 sale de 3600 s/h ÷ 1000 m/km (E-UNID)."
    },
    {
     "hizo": "Uso Δx = v₀t + ½at² = 0 + ½(1.20)(8.0²) = ½·1.20·64 = 38.4 m.",
     "porque": "Con v₀ = 0 queda Δx = ½at²; el t² es 64 s², no 16."
    },
    {
     "hizo": "Control: v² = 2aΔx → 2(1.20)(38.4) = 92.16 = (9.6)² ✔.",
     "porque": "Verificación cruzada barata que detecta errores de potencia o de mitad."
    }
   ],
   "resp": "9.6 m/s y 38.4 m",
   "resp_alt": [
    "9,6 m/s y 38,4 m",
    "9.6 y 38.4",
    "v=9.6 m/s, x=38.4 m",
    "34.6 km/h y 38.4 m"
   ],
   "err": "E-UNID",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "mrua-02",
   "tema": "mrua",
   "nivel": 1,
   "enunciado": "🟢 APOLLO 15: David Scott suelta el martillo geológico y la pluma de halcón desde 1.30 m sobre el regolito lunar (g_L = 1.62 m/s², sin atmósfera). Halla el tiempo de caída y la velocidad de impacto. Repite en la Tierra (g = 9.8 m/s²) y compara.",
   "pasos": [
    {
     "hizo": "Modelo: caída libre (solo gravedad) desde el reposo ⇒ v₀ = 0, a = g_L = 1.62 m/s².",
     "porque": "Sin atmósfera lunar no hay arrastre: el MRUA ideal es exacto, por eso pluma y martillo caen juntas."
    },
    {
     "hizo": "Eje +y hacia abajo ⇒ Δy = +1.30 m y a = +1.62 m/s².",
     "porque": "Elegir el eje en el sentido del movimiento evita signos negados."
    },
    {
     "hizo": "Δy = ½·g_L·t² ⇒ t = √(2Δy/g_L) = √(2·1.30/1.62) = √1.6049 = 1.267 s.",
     "porque": "Con v₀ = 0, la ecuación de posición se reduce a ½gt²."
    },
    {
     "hizo": "v = g_L·t = 1.62 × 1.267 = 2.05 m/s.",
     "porque": "Equivalentemente v = √(2g_LΔy) = √4.20 = 2.05 m/s ✔."
    },
    {
     "hizo": "En la Tierra: t = √(2·1.30/9.8) = √0.2653 = 0.515 s y v = 5.05 m/s.",
     "porque": "Misma fórmula, solo cambia g: la ratio de tiempos es √(g_T/g_L) = √6.05 = 2.46."
    },
    {
     "hizo": "Conclusión: en la Luna tarda ~2.5 veces más y golpea ~2.5 veces más despacio, con la misma masa.",
     "porque": "El tiempo de caída no depende de la masa, solo de g (E-GRAV)."
    }
   ],
   "resp": "t = 1.27 s, v = 2.05 m/s (Luna); t = 0.515 s, v = 5.05 m/s (Tierra)",
   "resp_alt": [
    "1.267 s y 2.05 m/s",
    "1.27 s y 2.05",
    "0.515 s y 5.05 m/s"
   ],
   "err": "E-GRAV",
   "fuente": "Banco Apolo (Apollo 15, hammer & feather) · verificado sympy"
  },
  {
   "id": "mrua-03",
   "tema": "mrua",
   "nivel": 2,
   "enunciado": "🟡 En la aproximación final al mecanismo de acople, una cápsula reduce su velocidad relativa de 25 m/s a 0 en una distancia de 62.5 m con retropropulsión constante. Halla la aceleración y el tiempo, y estima la distancia de frenado si la velocidad inicial fuera 50 m/s con la misma aceleración.",
   "pasos": [
    {
     "hizo": "Datos: v₀ = 25 m/s, v = 0, Δx = 62.5 m (con la aceleración y el tiempo desconocidos).",
     "porque": "Cuando faltan t y no lo piden, conviene la ecuación sin t."
    },
    {
     "hizo": "Uso v² = v₀² + 2aΔx: 0 = (25)² + 2a(62.5) ⇒ 0 = 625 + 125a ⇒ a = −5.0 m/s².",
     "porque": "El signo negativo indica que la aceleración se opone al movimiento (frenado), no que sea «un error»."
    },
    {
     "hizo": "t = (v − v₀)/a = (0 − 25)/(−5.0) = 5.0 s.",
     "porque": "Negativo entre negativo da positivo: t > 0 ✔."
    },
    {
     "hizo": "A 50 m/s: 0 = 50² + 2(−5.0)Δx ⇒ Δx = 2500/10 = 250 m.",
     "porque": "La distancia de frenada crece con el CUADRADO de la velocidad: duplicar v la cuadruplica."
    },
    {
     "hizo": "Ratio de control: (50/25)² = 4 y 4 × 62.5 = 250 m ✔.",
     "porque": "Regla operativa: la maniobra de frenado debe iniciarse mucho antes de lo que sugiere la intuición."
    }
   ],
   "resp": "a = -5.0 m/s², t = 5.0 s, 250 m",
   "resp_alt": [
    "a=-5 m/s2, t=5 s, 250 m",
    "-5.0 m/s² y 5.0 s",
    "250 m"
   ],
   "err": "E-SIGNG",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "mrua-04",
   "tema": "mrua",
   "nivel": 2,
   "enunciado": "🟡 Perfil de aproximación en tres etapas de un módulo de carga hacia la ISS: (1) acelera desde el reposo a 0.40 m/s² durante 10 s; (2) mantiene la velocidad alcanzada durante 15 s; (3) frena a −0.50 m/s² hasta detenerse (holding). Halla la velocidad al fin de la etapa 1, la distancia de cada etapa, la distancia total y el tiempo total.",
   "pasos": [
    {
     "hizo": "Etapa 1: v₁ = a·t = 0.40 × 10 = 4.0 m/s; Δx₁ = ½(0.40)(10²) = 20 m.",
     "porque": "Con v₀ = 0, ambas fórmulas se simplifican."
    },
    {
     "hizo": "Etapa 2: MRU (a = 0) ⇒ Δx₂ = v₁·t = 4.0 × 15 = 60 m.",
     "porque": "Cambio de modelo: la aceleración cambió, por eso hay que partir el problema (E-CLASIF)."
    },
    {
     "hizo": "Etapa 3: v₀₃ = 4.0 m/s (heredada), v = 0, a = −0.50 m/s².",
     "porque": "La velocidad final de una etapa es la inicial de la siguiente: este es el «eslabón» del encadenamiento."
    },
    {
     "hizo": "0 = (4.0)² + 2(−0.50)Δx₃ ⇒ Δx₃ = 16/1.0 = 16 m; t₃ = 4.0/0.50 = 8.0 s.",
     "porque": "Otra vez la ecuación sin t para la distancia, y luego la definición de aceleración para el tiempo."
    },
    {
     "hizo": "Totales: Δx = 20 + 60 + 16 = 96 m; t = 10 + 15 + 8 = 33 s.",
     "porque": "Las distancias se suman (escalar) y los tiempos también, porque el movimiento es siempre en el mismo sentido."
    },
    {
     "hizo": "Control de rapidez media: 96/33 = 2.91 m/s, razonable entre 0 y 4 m/s ✔.",
     "porque": "Un resultado fuera del rango [0, v_máx] delataría un error de concatenación."
    }
   ],
   "resp": "4.0 m/s; 20 m, 60 m, 16 m; 96 m en 33 s",
   "resp_alt": [
    "96 m y 33 s",
    "96 m, 33 s",
    "4.0 m/s, 96 m, 33 s"
   ],
   "err": "E-CLASIF",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "mrua-05",
   "tema": "mrua",
   "nivel": 3,
   "enunciado": "🔴 Durante una prueba de eyección, un módulo de escape sale verticalmente hacia arriba a 24.5 m/s desde una plataforma a 19.6 m sobre el nivel del suelo (g = 9.8 m/s², despreciando el arrastre). Halla el tiempo hasta tocar el suelo y la velocidad de impacto. (Trampa: el atajo «tiempo de vuelo = 2v₀/g» no aplica).",
   "pasos": [
    {
     "hizo": "Eje +y hacia arriba ⇒ y₀ = +19.6 m, v₀ = +24.5 m/s, a = −9.8 m/s²; el suelo está en y = 0.",
     "porque": "La altura inicial NO es cero: por eso el atajo simétrico está prohibido."
    },
    {
     "hizo": "y(t) = y₀ + v₀t − ½gt² = 19.6 + 24.5t − 4.9t².",
     "porque": "Escribo y = 0 porque impacta el suelo, no porque vuelva a la altura de partida."
    },
    {
     "hizo": "0 = 4.9t² − 24.5t − 19.6 ⇒ divido por 4.9: t² − 5t − 4 = 0.",
     "porque": "Simplificar a coeficientes enteros reduce errores aritméticos."
    },
    {
     "hizo": "t = [5 ± √(25 + 16)]/2 = [5 ± √41]/2 ⇒ t = (5 + 6.403)/2 = 5.70 s (raíz negativa −0.70 s se descarta).",
     "porque": "El tiempo físico debe ser positivo: declarar cuál raíz se descarta vale puntos."
    },
    {
     "hizo": "v = v₀ + at = 24.5 − 9.8(5.7016) = 24.5 − 55.88 = −31.4 m/s (hacia abajo).",
     "porque": "El signo negativo es información: indica sentido, no error."
    },
    {
     "hizo": "Control: v² = v₀² + 2aΔy = 600.25 + 2(9.8)(19.6) = 600.25 + 384.16 = 984.4 ⇒ |v| = 31.4 m/s ✔.",
     "porque": "Verificación independiente sin usar t."
    },
    {
     "hizo": "El atajo 2v₀/g = 5.0 s daría un impacto a solo 24.5 − 9.8(5) = −24.5 m/s, contradiciendo el paso 6.",
     "porque": "Mostrar explícitamente por qué el atajo falla consolida la regla (E-SIGNG)."
    }
   ],
   "resp": "t = 5.70 s, v = -31.4 m/s",
   "resp_alt": [
    "5.70 s y 31.4 m/s",
    "t=5.70 s; |v|=31.4 m/s",
    "5.70 s, -31.4 m/s"
   ],
   "err": "E-SIGNG",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "mrua-06",
   "tema": "mrua",
   "nivel": 3,
   "enunciado": "🔴 Dos sondas recorren la misma recta de vuelo. La sonda A pasa por la baliza con v = 8.0 m/s y aceleración 2.0 m/s²; 3.0 s después la sonda B pasa por la misma baliza desde el reposo con aceleración 4.0 m/s². ¿Al cabo de cuánto tiempo (medido desde la salida de B) lo alcanza, y a qué distancia de la baliza?",
   "pasos": [
    {
     "hizo": "Calculo la ventaja de A durante los 3.0 s previos: x₀A = v₀t + ½at² = 8.0(3) + ½(2.0)(9) = 24 + 9 = 33 m.",
     "porque": "Ignorar esta ventaja es EL error típico: A ya está adelantada y ya lleva velocidad (E-CLASIF)."
    },
    {
     "hizo": "Velocidad de A al momento de partir B: v₀A = 8.0 + (2.0)(3) = 14 m/s.",
     "porque": "La aceleración previa también modificó su velocidad."
    },
    {
     "hizo": "Con t desde la salida de B: x_A = 33 + 14t + ½(2.0)t² = 33 + 14t + t².",
     "porque": "Misma aceleración de A que antes; solo cambia el origen de tiempos."
    },
    {
     "hizo": "x_B = ½(4.0)t² = 2t².",
     "porque": "B parte del reposo en la baliza."
    },
    {
     "hizo": "2t² = 33 + 14t + t² ⇒ t² − 14t − 33 = 0 ⇒ t = 7 + √82 = 7 + 9.055 = 16.06 s.",
     "porque": "Descarto t = 7 − √82 < 0."
    },
    {
     "hizo": "x = 2(16.055)² = 2(257.8) = 515.6 m (y para A: 33 + 14(16.055) + 257.8 = 515.6 m ✔).",
     "porque": "Verificar que AMBAS posiciones coinciden es el control real del encuentro, no solo resolver la ecuación."
    }
   ],
   "resp": "t = 16.06 s, x = 515.6 m",
   "resp_alt": [
    "16.06 s y 515.6 m",
    "t=16.1 s; x=516 m",
    "16.06 s, 515.6 m"
   ],
   "err": "E-CLASIF",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "par-01",
   "tema": "parabolico",
   "nivel": 1,
   "enunciado": "🟢 Durante un vuelo parabólico del KC-135 («Vomit Comet»), en la fase de recuperación con gravedad plena, un objeto se desliza fuera de una repisa a 5.00 m del piso con velocidad horizontal de 3.0 m/s. Halla el tiempo de caída, el alcance horizontal y la velocidad de impacto (magnitud y dirección).",
   "pasos": [
    {
     "hizo": "Modelo: lanzamiento horizontal ⇒ v₀y = 0, v₀x = 3.0 m/s, a_y = −9.8 m/s², a_x = 0.",
     "porque": "El movimiento se descompone en dos historias independientes con un reloj común (E-PARA)."
    },
    {
     "hizo": "Vertical: h = ½gt² ⇒ t = √(2h/g) = √(2·5.00/9.8) = √1.0204 = 1.010 s.",
     "porque": "El tiempo de caída NO depende de la velocidad horizontal."
    },
    {
     "hizo": "Horizontal: x = v₀x·t = 3.0 × 1.010 = 3.03 m.",
     "porque": "Como a_x = 0, es MRU: x = v·t."
    },
    {
     "hizo": "v_y(impacto) = −g·t = −9.8(1.010) = −9.90 m/s; v_x sigue siendo 3.0 m/s.",
     "porque": "La componente horizontal nunca cambia; la vertical crece linealmente con t."
    },
    {
     "hizo": "|v| = √(3.0² + 9.90²) = √(9 + 98.0) = √107.0 = 10.34 m/s.",
     "porque": "Pitágoras sobre las componentes."
    },
    {
     "hizo": "φ = arctan(9.90/3.0) = arctan(3.30) = 73.1° bajo la horizontal.",
     "porque": "Se reporta «bajo la horizontal» porque v_y < 0 (cuadrante leído por los signos, E-ANG)."
    }
   ],
   "resp": "t = 1.01 s, x = 3.03 m, |v| = 10.34 m/s a 73.1° bajo la horizontal",
   "resp_alt": [
    "1.01 s, 3.03 m, 10.34 m/s",
    "t=1.010 s; x=3.03 m",
    "10.34 m/s"
   ],
   "err": "E-PARA",
   "fuente": "Banco Apolo (KC-135) · verificado sympy"
  },
  {
   "id": "par-02",
   "tema": "parabolico",
   "nivel": 1,
   "enunciado": "🟢 En la superficie lunar (g_L = 1.62 m/s², sin atmósfera) un astronauta lanza una herramienta a su compañero con v₀ = 20.0 m/s y θ = 30° sobre la horizontal, desde el nivel del regolito. Halla v₀x, v₀y, el tiempo de vuelo, el alcance y la altura máxima; compara con la Tierra.",
   "pasos": [
    {
     "hizo": "v₀x = 20.0cos30° = 20.0(0.8660) = 17.32 m/s (constante); v₀y = 20.0sen30° = 20.0(0.500) = 10.0 m/s.",
     "porque": "cos para el eje del ángulo (x), sen para el perpendicular (y) — el error clásico es invertirlos (E-ANG)."
    },
    {
     "hizo": "En x: a_x = 0. En y: a_y = −1.62 m/s² (LUNA, no 9.8).",
     "porque": "Usar la gravedad correcta del cuerpo celeste es un punto de la rúbrica (E-GRAV)."
    },
    {
     "hizo": "T = 2v₀y/g_L = 2(10.0)/1.62 = 12.35 s (aterrizaje al mismo nivel).",
     "porque": "Simetría: el tiempo de subida es igual al de bajada cuando y₀ = y_final."
    },
    {
     "hizo": "R = v₀x·T = 17.32 × 12.35 = 213.8 m; control R = v₀²sen2θ/g_L = 400(0.8660)/1.62 = 213.8 m ✔.",
     "porque": "Dos caminos independientes que coinciden."
    },
    {
     "hizo": "H = v₀y²/(2g_L) = 100/3.24 = 30.9 m.",
     "porque": "En el vértice v_y = 0 pero v = v₀x = 17.32 m/s (no cero)."
    },
    {
     "hizo": "En la Tierra: T = 2.04 s, R = 35.4 m, H = 5.10 m ⇒ R_L/R_T = g_T/g_L = 6.05.",
     "porque": "A igual v₀, el alcance es inversamente proporcional a g: 6 veces más largo en la Luna."
    }
   ],
   "resp": "v0x=17.32, v0y=10.0, T=12.35 s, R=213.8 m, H=30.9 m",
   "resp_alt": [
    "17.32 m/s, 10.0 m/s, 12.35 s, 213.8 m, 30.9 m",
    "T=12.35 s; R=213.8 m",
    "213.8 m"
   ],
   "err": "E-GRAV",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "par-03",
   "tema": "parabolico",
   "nivel": 2,
   "enunciado": "🟡 En la fase de gravedad plena de un vuelo parabólico, un paquete médico es lanzado desde 2.00 m sobre el piso con v₀ = 15.0 m/s y θ = 55° (g = 9.8 m/s²). ¿A qué distancia horizontal toca el piso?",
   "pasos": [
    {
     "hizo": "v₀x = 15.0cos55° = 15.0(0.5736) = 8.60 m/s; v₀y = 15.0sen55° = 15.0(0.8192) = 12.29 m/s.",
     "porque": "Descomposición previa obligatoria."
    },
    {
     "hizo": "Condición de fin: y = 0 con y₀ = 2.00 m ⇒ 0 = 2.00 + 12.29t − 4.9t².",
     "porque": "NO puedo usar T = 2v₀y/g porque aterriza 2.00 m más abajo de donde partió (E-SIGNG)."
    },
    {
     "hizo": "Reordeno: 4.9t² − 12.29t − 2.00 = 0; discriminante = 12.29² + 4(4.9)(2.00) = 151.0 + 39.2 = 190.2.",
     "porque": "Cuidar el signo del discriminante: c es negativa ⇒ −4ac suma."
    },
    {
     "hizo": "t = [12.29 + √190.2]/9.8 = (12.29 + 13.79)/9.8 = 2.661 s (raíz positiva).",
     "porque": "La otra raíz es negativa y se descarta."
    },
    {
     "hizo": "x = v₀x·t = 8.60 × 2.661 = 22.9 m.",
     "porque": "El alcance sale solo de la componente horizontal y del TIEMPO real de vuelo."
    },
    {
     "hizo": "Control: si hubiera partido del piso, T = 2(12.29)/9.8 = 2.51 s y R = 21.6 m < 22.9 m ✔ (cae desde más arriba, vuela más).",
     "porque": "Este control cualitativo detecta errores de raciocinio además de aritméticos."
    }
   ],
   "resp": "22.9 m",
   "resp_alt": [
    "22.89 m",
    "22.9",
    "x = 22.9 m",
    "22,9 m"
   ],
   "err": "E-SIGNG",
   "fuente": "Banco Apolo (KC-135) · verificado sympy"
  },
  {
   "id": "par-04",
   "tema": "parabolico",
   "nivel": 2,
   "enunciado": "🟡 Un lanzador de cuñas de anclaje dispara a v₀ = 22.0 m/s en terreno nivel (g = 9.8 m/s²). ¿Con qué ángulos debe dispararse para enganchar un anclaje a 35.0 m? ¿Podría alcanzar uno situado a 60.0 m? Justifica.",
   "pasos": [
    {
     "hizo": "Mismo nivel ⇒ uso la fórmula de alcance R = v₀²·sen2θ/g.",
     "porque": "Válida solo si y₀ = y_final; si no, hay que resolver la cuadrática."
    },
    {
     "hizo": "Despejo sen2θ = R·g/v₀² = (35.0)(9.8)/484 = 343/484 = 0.7087.",
     "porque": "El argumento 2θ aparece porque la parábola alcanza el mismo nivel dos veces: subiendo y bajando."
    },
    {
     "hizo": "2θ = arcsen(0.7087) = 45.12° o 2θ = 180° − 45.12° = 134.88°.",
     "porque": "El seno tiene dos soluciones en [0°, 180°]; quedarse con una sola es el error típico."
    },
    {
     "hizo": "θ₁ = 22.6° y θ₂ = 67.4° (complementarios).",
     "porque": "Ángulos complementarios dan el mismo alcance: 90° − 22.6° = 67.4°."
    },
    {
     "hizo": "Alcance máximo: R_máx = v₀²/g = 484/9.8 = 49.4 m en θ = 45°.",
     "porque": "Como sen2θ ≤ 1, ningún ángulo supera v₀²/g."
    },
    {
     "hizo": "60.0 m > 49.4 m ⇒ imposible con esa velocidad inicial.",
     "porque": "Justificar la imposibilidad con R_máx es la respuesta completa; «no se puede» a secas no puntúa."
    }
   ],
   "resp": "22.6° y 67.4°; 60.0 m es imposible (R máx = 49.4 m)",
   "resp_alt": [
    "22.6 y 67.4 grados",
    "22.56° y 67.44°",
    "imposible, Rmax=49.4 m"
   ],
   "err": "E-PARA",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "par-05",
   "tema": "parabolico",
   "nivel": 3,
   "enunciado": "🔴 Al salir de una parábola del KC-135, un objeto lleva v₀ = 25.0 m/s a 40° sobre la horizontal (g = 9.8 m/s²). Halla su velocidad (magnitud y dirección) 2.00 s después, e indica si en ese instante sube o baja.",
   "pasos": [
    {
     "hizo": "v₀x = 25.0cos40° = 25.0(0.7660) = 19.15 m/s; v₀y = 25.0sen40° = 25.0(0.6428) = 16.07 m/s.",
     "porque": "Separar componentes es el paso que habilita todo lo demás."
    },
    {
     "hizo": "Tiempo hasta el vértice: t_sub = v₀y/g = 16.07/9.8 = 1.64 s.",
     "porque": "Comparar t con t_sub decide el signo de v_y sin ambigüedad."
    },
    {
     "hizo": "Como 2.00 s > 1.64 s, el objeto YA ESTÁ DESCENDIENDO.",
     "porque": "Asumir que sigue subiendo es la trampa central del ítem."
    },
    {
     "hizo": "v_x(2) = 19.15 m/s (constante, a_x = 0).",
     "porque": "Aplicarle g a v_x es el error E-PARA clásico."
    },
    {
     "hizo": "v_y(2) = 16.07 − 9.8(2.00) = 16.07 − 19.60 = −3.53 m/s.",
     "porque": "El signo negativo confirma el descenso."
    },
    {
     "hizo": "|v| = √(19.15² + 3.53²) = √(366.7 + 12.5) = √379.2 = 19.47 m/s.",
     "porque": "Pitágoras."
    },
    {
     "hizo": "φ = arctan(−3.53/19.15) = −10.4° (10.4° bajo la horizontal).",
     "porque": "Reportar el signo/dirección con la magnitud es parte de la respuesta."
    }
   ],
   "resp": "19.47 m/s a 10.4° bajo la horizontal (descendiendo)",
   "resp_alt": [
    "19.47 m/s, -10.4°",
    "19.5 m/s descendiendo",
    "19.47 m/s a -10.4 grados"
   ],
   "err": "E-PARA",
   "fuente": "Banco Apolo (KC-135) · verificado sympy"
  },
  {
   "id": "par-06",
   "tema": "parabolico",
   "nivel": 3,
   "enunciado": "🔴 En un ejercicio de señalización se lanzan dos balizas idénticas desde el mismo punto y nivel con v₀ = 28.0 m/s, la primera a 30° y la segunda a 60° (g = 9.8 m/s²). ¿Cuál llega más lejos? ¿Cuál llega primero? ¿Cuál sube más? Justifica sin calcular todo de nuevo.",
   "pasos": [
    {
     "hizo": "30° y 60° son complementarios: suman 90° ⇒ sen(2·30°) = sen60° = sen(2·60°) = sen120°.",
     "porque": "Por tanto ambos tienen el MISMO alcance sin necesidad de números."
    },
    {
     "hizo": "R = v₀²sen2θ/g = 784(0.8660)/9.8 = 678.9/9.8 = 69.3 m para ambas.",
     "porque": "Verificación numérica de la afirmación previa."
    },
    {
     "hizo": "T₁ = 2v₀sen30°/g = 2(14.0)/9.8 = 2.857 s; T₂ = 2v₀sen60°/g = 2(24.25)/9.8 = 4.949 s.",
     "porque": "El tiempo y la altura dependen de v₀y, no de v₀x: la de 60° tiene mayor v₀y."
    },
    {
     "hizo": "H₁ = v₀y²/2g = 196/19.6 = 10.0 m; H₂ = 588/19.6 = 30.0 m.",
     "porque": "La trayectoria más alta dura más: arco más alto = más tiempo en el aire."
    },
    {
     "hizo": "Conclusión: igual alcance (69.3 m); la de 30° llega primero (2.86 s vs 4.95 s) pero sube menos (10.0 m vs 30.0 m).",
     "porque": "Decir «ambas llegan igual» sin comparar T y H responde solo un tercio de la pregunta."
    }
   ],
   "resp": "mismo alcance 69.3 m; la de 30° llega primero (2.86 s vs 4.95 s) y sube menos (10.0 m vs 30.0 m)",
   "resp_alt": [
    "igual alcance 69.3 m",
    "69.3 m ambas; 30° llega antes",
    "mismo R=69.3 m"
   ],
   "err": "E-PARA",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "rel-01",
   "tema": "relativa",
   "nivel": 1,
   "enunciado": "🟢 En el rendezvous final, la cápsula Gemini se acerca al Agena con 12 cm/s en la dirección +x y 5 cm/s en la dirección +y, respecto al marco de aproximación. Halla la magnitud y la dirección de su velocidad de aproximación.",
   "pasos": [
    {
     "hizo": "Componentes dadas: v_x = 12 cm/s, v_y = 5 cm/s (ejes ortogonales).",
     "porque": "Al ser ortogonales NO se suman como escalares (E-REL)."
    },
    {
     "hizo": "|v| = √(12² + 5²) = √(144 + 25) = √169 = 13 cm/s.",
     "porque": "Pitágoras: 5-12-13 es el triángulo clásico."
    },
    {
     "hizo": "φ = arctan(v_y/v_x) = arctan(5/12) = 22.6° sobre el eje +x.",
     "porque": "Ambas componentes positivas ⇒ primer cuadrante: no hay ambigüedad de cuadrante."
    },
    {
     "hizo": "Lectura de misión: la velocidad de cierre según el radar es 13 cm/s a 22.6° del eje de приближación.",
     "porque": "En rendezvous lo que se controla es la velocidad RELATIVA, no la de 8 km/s respecto a la Tierra."
    }
   ],
   "resp": "13 cm/s a 22.6° de +x",
   "resp_alt": [
    "13 cm/s, 22.6 grados",
    "13 cm/s",
    "13 cm/s a 22.6°"
   ],
   "err": "E-REL",
   "fuente": "Banco Apolo (Gemini-Agena) · verificado sympy"
  },
  {
   "id": "rel-02",
   "tema": "relativa",
   "nivel": 1,
   "enunciado": "🟢 Un astronauta en EVA cruza un pasillo estructural de 120 m con su MMU, que le imprime 4.0 m/s a lo largo del pasillo (+y); el venteo de la estación lo arrastra a 2.0 m/s en la dirección transversal (+x). Halla el tiempo de cruce, la deriva lateral y la velocidad resultante respecto a la estación.",
   "pasos": [
    {
     "hizo": "El tiempo de cruce depende SOLO de la componente a lo largo del pasillo: t = 120/4.0 = 30 s.",
     "porque": "La componente transversal no ayuda ni estorba para avanzar por el pasillo: este es el concepto clave (E-REL)."
    },
    {
     "hizo": "Deriva lateral: x = v_x·t = 2.0 × 30 = 60 m.",
     "porque": "Consecuencia directa de que la deriva actúa durante TODO el tiempo de cruce."
    },
    {
     "hizo": "Velocidad resultante: |v| = √(4.0² + 2.0²) = √20 = 4.47 m/s.",
     "porque": "Se calcula al final, no al principio: primero se responde la pregunta, después la caracterización."
    },
    {
     "hizo": "Dirección: φ = arctan(2.0/4.0) = 26.6° del eje del pasillo.",
     "porque": "Reporta el ángulo respecto a un eje nombrado."
    },
    {
     "hizo": "Control: si se usara |v| para el tiempo se obtendría 120/4.47 = 26.8 s, un valor incorrecto.",
     "porque": "Verificar la coherencia del método, no solo la aritmética."
    }
   ],
   "resp": "t = 30 s, deriva = 60 m, |v| = 4.47 m/s a 26.6°",
   "resp_alt": [
    "30 s, 60 m, 4.47 m/s",
    "30 s y 60 m",
    "4.47 m/s"
   ],
   "err": "E-REL",
   "fuente": "Banco Apolo (EVA/MMU) · verificado sympy"
  },
  {
   "id": "rel-03",
   "tema": "relativa",
   "nivel": 2,
   "enunciado": "🟡 Para llegar exactamente al punto de acople, un astronauta debe compensar con su MMU una deriva transversal de 3.0 m/s (dirección +x) disponiendo de una velocidad propia máxima de 5.0 m/s respecto a la estación. ¿Qué rumbo debe tomar (ángulo respecto al eje del pasillo +y) y cuánto tarda en cruzar un pasillo de 200 m?",
   "pasos": [
    {
     "hizo": "Condición de trayectoria recta: la componente en +x de la velocidad total debe anularse.",
     "porque": "Si no se anula, deriva y no llega al mecanismo de acople."
    },
    {
     "hizo": "sen θ = v_deriva/v_MMU = 3.0/5.0 = 0.600 ⇒ θ = 36.87° del eje +y, apuntando hacia −x.",
     "porque": "Apunta «contra» la deriva: el triángulo 3-4-5."
    },
    {
     "hizo": "Componente útil de avance: v_∥ = v_MMU·cos θ = 5.0(0.800) = 4.0 m/s.",
     "porque": "Coseno porque θ se mide desde el eje del pasillo (E-ANG)."
    },
    {
     "hizo": "t = 200/4.0 = 50 s.",
     "porque": "Nuevamente, solo la componente paralela determina el tiempo."
    },
    {
     "hizo": "Control: componente transversal = 5.0sen36.87° = 3.0 m/s que cancela exactamente la deriva ✔.",
     "porque": "Verificar que la componente transversal se anula es la comprobación del rumbo."
    }
   ],
   "resp": "36.9° hacia el lado contrario de la deriva; t = 50 s",
   "resp_alt": [
    "36.87 grados, 50 s",
    "36.9° y 50 s",
    "t = 50 s"
   ],
   "err": "E-REL",
   "fuente": "Banco Apolo (EVA/docking) · verificado sympy"
  },
  {
   "id": "rel-04",
   "tema": "relativa",
   "nivel": 2,
   "enunciado": "🟡 En aproximación final, una cápsula avanza a 6.0 m/s a lo largo del eje de acople, pero un thruster desalineado le imprime una deriva lateral de 2.5 m/s. La distancia de aproximación es de 300 m. Halla la velocidad resultante (magnitud y dirección), el tiempo de aproximación y la deriva acumulada.",
   "pasos": [
    {
     "hizo": "Magnitud: |v| = √(6.0² + 2.5²) = √(36 + 6.25) = √42.25 = 6.5 m/s.",
     "porque": "El número sale exacto: 6-2.5-6.5."
    },
    {
     "hizo": "Dirección: φ = arctan(2.5/6.0) = 22.6° del eje de acople.",
     "porque": "Ambas componentes positivas ⇒ primer cuadrante."
    },
    {
     "hizo": "Tiempo de aproximación: t = 300/6.0 = 50 s (solo la componente sobre el eje).",
     "porque": "Usar 6.5 daría 46.2 s, incorrecto (E-REL)."
    },
    {
     "hizo": "Deriva acumulada: 2.5 × 50 = 125 m.",
     "porque": "Cifra operativamente crítica: esa deriva debe corregirse con el RCS de traslación."
    },
    {
     "hizo": "Comprobación: la deriva también se obtiene como 300·tan22.6° = 300(0.4167) = 125 m ✔.",
     "porque": "Dos caminos concordantes."
    }
   ],
   "resp": "6.5 m/s a 22.6°, t = 50 s, deriva = 125 m",
   "resp_alt": [
    "6.5 m/s, 50 s, 125 m",
    "50 s y 125 m",
    "6.5 m/s a 22.6°"
   ],
   "err": "E-REL",
   "fuente": "Banco Apolo (docking) · verificado sympy"
  },
  {
   "id": "rel-05",
   "tema": "relativa",
   "nivel": 3,
   "enunciado": "🔴 Un vehículo de servicio recorre un corredor de 8.0 km hasta un módulo de carga remoto y regresa al punto de partida. Su velocidad propia es 24 km/h y el corredor impone una deriva constante de 4.0 km/h en la dirección del recorrido. Halla el tiempo de cada tramo, el tiempo total, la rapidez media del viaje completo y la velocidad media vectorial.",
   "pasos": [
    {
     "hizo": "Contra la deriva: v_ida = 24 − 4 = 20 km/h; a favor: v_vuelta = 24 + 4 = 28 km/h.",
     "porque": "Colineales: ahora SÍ se suman algebraicamente. Cambia el caso, no la ecuación."
    },
    {
     "hizo": "t_ida = 8.0/20 = 0.400 h = 24.0 min; t_vuelta = 8.0/28 = 0.2857 h = 17.14 min.",
     "porque": "Conversión h→min ×60; el decimal 0.2857 h es 17.14 min, no «17 min 29 h»."
    },
    {
     "hizo": "t_total = 0.6857 h = 41.14 min.",
     "porque": "Sumar tiempos, no promediarlos."
    },
    {
     "hizo": "Rapidez media = distancia_total/tiempo_total = 16.0 km/0.6857 h = 23.33 km/h.",
     "porque": "Es la media ARMÓNICA, no (20+28)/2 = 24 (E-VMED). Se viaja más tiempo en el tramo lento."
    },
    {
     "hizo": "Velocidad media VECTORIAL = desplazamiento/tiempo = 0 (vuelve al punto de partida).",
     "porque": "Rapidez media ≠ 0 y velocidad media = 0: ambas respuestas son correctas y distintas."
    }
   ],
   "resp": "24.0 min y 17.14 min; total 41.14 min; rapidez media 23.33 km/h; velocidad media vectorial 0",
   "resp_alt": [
    "41.14 min, 23.33 km/h, 0",
    "41.14 min y 23.33 km/h",
    "23.33 km/h"
   ],
   "err": "E-VMED",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "rel-06",
   "tema": "relativa",
   "nivel": 3,
   "enunciado": "🔴 RESCATE: un astronauta a la deriva está a 500 m de la esclusa en la dirección +x, con una deriva de 1.5 m/s en la dirección −y. El vehículo de rescate alcanza 4.0 m/s respecto a la estación (estación quieta en este marco). ¿En qué dirección debe apuntar y cuánto tarda en interceptarlo?",
   "pasos": [
    {
     "hizo": "Condición de intercepción: la velocidad RELATIVA del vehículo respecto al astronauta debe quedar alineada con la línea de visión (que apunta en +x).",
     "porque": "Apuntar a la posición ACTUAL del astronauta falla: él se mueve (E-REL)."
    },
    {
     "hizo": "Escribo v_rescate/astro = (4cosθ, 4senθ) − (0, −1.5) = (4cosθ, 4senθ + 1.5).",
     "porque": "Resta de vectores por componentes: sumar el opuesto."
    },
    {
     "hizo": "Exijo componente transversal nula: 4senθ + 1.5 = 0 ⇒ senθ = −0.375.",
     "porque": "Si la componente en y no es cero, el rescate pasa de largo."
    },
    {
     "hizo": "θ = arcsen(−0.375) = −22.0° ⇒ apuntar 22.0° al SUR del este (hacia donde el astronauta va a derivar).",
     "porque": "Trigonometría con los ejes ya definidos; el signo negativo indica «bajo +x»."
    },
    {
     "hizo": "Componente de cierre: 4cos22.0° = 4(0.927) = 3.708 m/s ⇒ t = 500/3.708 = 134.8 s = 2.25 min.",
     "porque": "El tiempo usa solo la componente sobre la línea de visión."
    },
    {
     "hizo": "Control: en 134.8 s el astronauta deriva 1.5(134.8) = 202 m hacia −y; el vehículo baja 4sen(−22°)(134.8) = −202 m ✔.",
     "porque": "Las posiciones coinciden: la intercepción está verificada, no solo calculada."
    }
   ],
   "resp": "22.0° hacia el lado de la deriva (bajo +x); t = 134.8 s",
   "resp_alt": [
    "-22.0°, 134.8 s",
    "134.8 s",
    "22 grados y 134.8 s"
   ],
   "err": "E-REL",
   "fuente": "Banco Apolo (rescate EVA) · verificado sympy"
  },
  {
   "id": "equ-01",
   "tema": "equilibrio",
   "nivel": 1,
   "enunciado": "🟢 En el ensayo de izaje en Tierra, el Canadarm sostiene un payload de 1200 kg mediante dos eslingas simétricas que forman 30° con la vertical. Halla la tensión en cada eslinga (g = 9.8 m/s²).",
   "pasos": [
    {
     "hizo": "DCL del payload: W = mg = 1200(9.8) = 11760 N ↓; T₁ y T₂ simétricas a 30° de la vertical.",
     "porque": "Cuerpo aislado + todas las fuerzas externas. El peso es SIEMPRE una de ellas (E-DCL)."
    },
    {
     "hizo": "Reposo ⇒ ΣF = 0 (equilibrio, no ΣF = ma).",
     "porque": "Clasificar la ley antes de escribir ecuaciones es el paso 1 real (E-ESTAT)."
    },
    {
     "hizo": "ΣF_x = 0: T₁sen30° = T₂sen30° ⇒ T₁ = T₂ = T (simetría).",
     "porque": "La componente horizontal de una tensión la cancela la de la otra."
    },
    {
     "hizo": "ΣF_y = 0: 2T·cos30° = W = 11760 ⇒ T = 11760/(2·0.8660) = 11760/1.73205 = 6789.6 N.",
     "porque": "Como cos30° < 1, cada tensión es MAYOR que W/2: las eslingas oblicuas trabajan más."
    },
    {
     "hizo": "T = 6790 N ≈ 6.79 kN; control: 2(6789.6)(0.8660) = 11760 N ✔.",
     "porque": "Verificar cerrando la ecuación de la que salió el resultado."
    }
   ],
   "resp": "6790 N (6.79 kN) en cada eslinga",
   "resp_alt": [
    "6789.6 N",
    "6.79 kN",
    "6790 Newton",
    "6789.6"
   ],
   "err": "E-DCL",
   "fuente": "Banco Apolo (Canadarm) · verificado sympy"
  },
  {
   "id": "equ-02",
   "tema": "equilibrio",
   "nivel": 1,
   "enunciado": "🟢 Una lámpara de inspección de la cabina pesa 40.0 N y cuelga de dos cuerdas que forman 90° entre sí, simétricas respecto a la vertical. Halla la tensión en cada cuerda.",
   "pasos": [
    {
     "hizo": "DCL: W = 40.0 N ↓, dos tensiones simétricas a 45° de la vertical (90°/2).",
     "porque": "Con 90° entre las cuerdas, cada una está a 45° de la vertical."
    },
    {
     "hizo": "Simetría ⇒ T₁ = T₂ = T.",
     "porque": "Igual ángulo ⇒ igual módulo."
    },
    {
     "hizo": "ΣF_y = 0: 2T·cos45° = 40.0 ⇒ T = 40.0/(2·0.7071) = 40.0/1.4142 = 28.28 N.",
     "porque": "cos45° = √2/2, por eso aparece el √2."
    },
    {
     "hizo": "Observación: a 90° las tensiones (28.28 N) ya superan W/2 = 20 N en un factor √2.",
     "porque": "Cuanto más «planas» estén las cuerdas, mayor es la tensión: regla de los aparejos."
    }
   ],
   "resp": "28.28 N en cada cuerda",
   "resp_alt": [
    "28.28 N",
    "28.3 N",
    "28.28 Newton"
   ],
   "err": "E-ESTAT",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "equ-03",
   "tema": "equilibrio",
   "nivel": 2,
   "enunciado": "🟡 En la prueba estructural en Tierra, un travesaño horizontal uniforme de 8.00 m y 200 kg se apoya en sus extremos A y B. Un experimento de 300 kg se monta a 2.00 m de A. Halla las reacciones en A y en B (g = 9.8 m/s²).",
   "pasos": [
    {
     "hizo": "Pesos: W_viga = 200(9.8) = 1960 N (en el centro, 4.00 m de A); W_exp = 300(9.8) = 2940 N (a 2.00 m de A).",
     "porque": "El peso de una pieza uniforme actúa en su centro de masa: omitirlo es el error estrella (E-DCL)."
    },
    {
     "hizo": "Elijo eje de torques en A ⇒ R_A tiene brazo nulo y desaparece de Στ.",
     "porque": "Elegir el eje donde hay más incógnitas elimina variables: es una decisión estratégica, no cosmética."
    },
    {
     "hizo": "Στ_A = 0 (antihorario +): R_B(8.00) − 1960(4.00) − 2940(2.00) = 0.",
     "porque": "Todos los pesos producen torque horario (−) y R_B antihorario (+): coherencia de signos."
    },
    {
     "hizo": "R_B(8.00) = 7840 + 5880 = 13720 ⇒ R_B = 1715 N.",
     "porque": "Brazos horizontales porque las fuerzas son verticales."
    },
    {
     "hizo": "ΣF_y = 0: R_A + R_B = 1960 + 2940 = 4900 ⇒ R_A = 4900 − 1715 = 3185 N.",
     "porque": "La reacción total siempre debe igualar el peso total: control rápido."
    },
    {
     "hizo": "Control: Στ_B = 0 ⇒ R_A(8.00) = 1960(4.00) + 2940(6.00) = 7840 + 17640 = 25480 ⇒ R_A = 3185 N ✔.",
     "porque": "Recalcular sobre el otro apoyo confirma el resultado con una ecuación independiente."
    }
   ],
   "resp": "R_A = 3185 N, R_B = 1715 N",
   "resp_alt": [
    "3185 N y 1715 N",
    "R_A=3185 N; R_B=1715 N",
    "3185, 1715"
   ],
   "err": "E-DCL",
   "fuente": "Banco Apolo (ensayo estructural) · verificado sympy"
  },
  {
   "id": "equ-04",
   "tema": "equilibrio",
   "nivel": 2,
   "enunciado": "🟡 Un segmento horizontal del Canadarm, uniforme, de 4.00 m y 300 N, está pivoteado en el extremo A; en el extremo B cuelga un payload de 800 N, y un cable de sujeción anclado por encima y a un lado forma 35° con el brazo. Halla la tensión del cable y las componentes de la reacción en el pivote.",
   "pasos": [
    {
     "hizo": "DCL del brazo: reacción del pivote (R_Ax, R_Ay), peso propio 300 N en el centro (2.00 m), peso del payload 800 N en B (4.00 m), tensión T a 35° sobre el brazo hacia el anclaje.",
     "porque": "Cuatro agentes: no dibujar el peso propio (300 N) es el error más frecuente."
    },
    {
     "hizo": "Tomo torques en A: las componentes de la reacción en A tienen brazo nulo.",
     "porque": "Solo T_y contribuye del lado del cable, porque T_x pasa por la línea del eje."
    },
    {
     "hizo": "Componente vertical de T: T_y = T·sen35°; su brazo es 4.00 m ⇒ T·sen35°·(4.00) = 800(4.00) + 300(2.00) = 3200 + 600 = 3800 N·m.",
     "porque": "El brazo de una fuerza oblicua se obtiene proyectando: por eso entra sen35°."
    },
    {
     "hizo": "T·sen35° = 950.0 ⇒ T = 950/0.5736 = 1656 N.",
     "porque": "El 950 aparece limpio: buen control intermedio."
    },
    {
     "hizo": "ΣF_x = 0: R_Ax + T·cos35° = 0 ⇒ R_Ax = −1656(0.8192) = −1357 N (hacia el lado opuesto del anclaje).",
     "porque": "El pivote tira en contra del cable: el signo negativo es físico."
    },
    {
     "hizo": "ΣF_y = 0: R_Ay + T·sen35° − 800 − 300 = 0 ⇒ R_Ay = 1100 − 950 = +150 N (hacia arriba).",
     "porque": "El pivote completa lo que falta verticalmente."
    },
    {
     "hizo": "|R_A| = √(1357² + 150²) = √(1.841e6 + 2.25e4) = 1365 N, dirigida casi horizontalmente.",
     "porque": "El resultado total también se puede pedir: dejarlo armado evita sorpresas."
    }
   ],
   "resp": "T = 1656 N; R_Ax = 1357 N (opuesto al cable), R_Ay = 150 N (arriba), |R_A| = 1365 N",
   "resp_alt": [
    "T=1656 N, R_Ax=-1357 N, R_Ay=150 N",
    "1656 N; 1357 N; 150 N",
    "T = 1656 N"
   ],
   "err": "E-TORQ",
   "fuente": "Banco Apolo (Canadarm) · verificado sympy"
  },
  {
   "id": "equ-05",
   "tema": "equilibrio",
   "nivel": 3,
   "enunciado": "🔴 En el mantenimiento de la torre de servicio, una escalera uniforme de 5.00 m y 200 N se apoya a 60° con el suelo contra un muro LISO (sin fricción en el muro); un técnico de 600 N sube hasta 4.00 m medidos a lo largo de la escalera. Halla N_piso, N_pared, la fricción en el piso y el coeficiente de fricción estática mínimo para que no deslice.",
   "pasos": [
    {
     "hizo": "DCL: N_pared (horizontal, ⊥ muro, empuja), W_esc = 200 N en 2.50 m sobre la escalera, W_tec = 600 N a 4.00 m, N_piso (vertical ↑), f_piso (horizontal, hacia el muro).",
     "porque": "«Muro liso» ⇒ NO hay fricción en el muro. Inventarla es E-DCL. La fricción del piso apunta HACIA el muro (impide que el pie escape)."
    },
    {
     "hizo": "ΣF_y = 0 ⇒ N_piso = 200 + 600 = 800 N.",
     "porque": "Sin otras fuerzas verticales, aquí sí N = peso total."
    },
    {
     "hizo": "ΣF_x = 0 ⇒ f_piso = N_pared.",
     "porque": "Las dos únicas fuerzas horizontales se cancelan."
    },
    {
     "hizo": "Στ_pie = 0. Brazo de N_pared = 5.00·sen60° = 4.330 m (ALTURA, no longitud de la escalera).",
     "porque": "Usar 5.00 m como brazo es EL error de este ítem (E-TORQ): el brazo es la distancia perpendicular."
    },
    {
     "hizo": "Brazos horizontales de los pesos: 2.50·cos60° = 1.25 m y 4.00·cos60° = 2.00 m.",
     "porque": "Los pesos son verticales ⇒ su brazo es horizontal."
    },
    {
     "hizo": "N_pared(4.330) = 200(1.25) + 600(2.00) = 250 + 1200 = 1450 ⇒ N_pared = 334.9 N; f_piso = 334.9 N.",
     "porque": "Torque antihorario de N_pared equilibra los horarios de los pesos."
    },
    {
     "hizo": "μ_min = f/N_piso = 334.9/800 = 0.419.",
     "porque": "Estática: se pide el mínimo, luego se usa la condición f ≤ μsN, no la igualdad a ciegas."
    }
   ],
   "resp": "N_piso = 800 N, N_pared = 334.9 N, f = 334.9 N, μ_min = 0.419",
   "resp_alt": [
    "800 N, 334.9 N, 334.9 N, 0.419",
    "N_pared=334.9 N; μ=0.419",
    "0.419"
   ],
   "err": "E-TORQ",
   "fuente": "Banco Apolo (torre de servicio) · verificado sympy"
  },
  {
   "id": "equ-06",
   "tema": "equilibrio",
   "nivel": 3,
   "enunciado": "🔴 El Canadarm suspende un payload de 900 kg de dos eslingas no simétricas: la primera a 25° de la vertical y la segunda a 40° de la vertical, a lados opuestos. Halla la tensión en cada eslinga y explica por qué no vale T₁ = T₂ = mg/2.",
   "pasos": [
    {
     "hizo": "W = 900(9.8) = 8820 N. DCL: W ↓, T₁ a 25° de la vertical, T₂ a 40° de la vertical.",
     "porque": "Asumir igual tensión es el error diseñado del ítem: la simetría se rompió al desigualar los ángulos."
    },
    {
     "hizo": "ΣF_x = 0: T₁sen25° = T₂sen40° ⇒ T₁ = T₂(0.6428/0.4226) = 1.5208·T₂.",
     "porque": "Relación entre incógnitas que reduce el sistema a una sola."
    },
    {
     "hizo": "ΣF_y = 0: T₁cos25° + T₂cos40° = 8820.",
     "porque": "Las componentes verticales sostienen el peso; cos porque el ángulo es con la vertical."
    },
    {
     "hizo": "Sustituyo: 1.5208·T₂(0.9063) + T₂(0.7660) = 8820 ⇒ (1.3783 + 0.7660)T₂ = 2.1443T₂ = 8820.",
     "porque": "Mantener 4 decimales en las razones trigonométricas evita deriva numérica."
    },
    {
     "hizo": "T₂ = 4112.8 N; T₁ = 1.52097(4112.8) = 6255.5 N.",
     "porque": "La eslinga MÁS VERTICAL (25°) carga más: 6257 N vs 4113 N."
    },
    {
     "hizo": "Control: 6257(0.9063) + 4113(0.7660) = 5670 + 3151 = 8821 ≈ 8820 N ✔; y mg/2 = 4410 N NO es ninguna de las dos.",
     "porque": "El control numérico cierra la suma vertical; la comparación con 4410 N cuantifica la trampa."
    }
   ],
   "resp": "T₁(25°) = 6255 N, T₂(40°) = 4113 N",
   "resp_alt": [
    "6255 N y 4113 N",
    "6255.5 N y 4112.8 N",
    "6257 N y 4113 N",
    "T1=6257 N; T2=4113 N",
    "6256.5, 4113.2"
   ],
   "err": "E-NORM",
   "fuente": "Banco Apolo (Canadarm) · verificado sympy"
  },
  {
   "id": "dcl-01",
   "tema": "dcl_newton",
   "nivel": 1,
   "enunciado": "🟢 En la bahía de recuperación, un polipasto iza una cápsula de 2000 kg con aceleración constante de 1.50 m/s² hacia arriba. Halla la tensión del cable y compárala con la tensión a velocidad constante (g = 9.8 m/s²).",
   "pasos": [
    {
     "hizo": "DCL de la cápsula: T ↑, W = mg = 2000(9.8) = 19600 N ↓.",
     "porque": "Solo dos fuerzas porque el cable es el único elemento de unión y el peso es la única acción a distancia."
    },
    {
     "hizo": "No hay equilibrio: a = +1.50 m/s² ⇒ uso ΣF = m·a (no ΣF = 0).",
     "porque": "Clasificar la ley es el paso decisivo: «colgado» no implica «en equilibrio» (E-ESTAT)."
    },
    {
     "hizo": "Eje +y hacia arriba: T − mg = m·a.",
     "porque": "La resultante apunta hacia arriba porque la aceleración apunta hacia arriba."
    },
    {
     "hizo": "T = m(g + a) = 2000(9.8 + 1.5) = 2000(11.3) = 22600 N = 22.6 kN.",
     "porque": "El factor (g+a) es la fórmula de la fuerza G en ascenso."
    },
    {
     "hizo": "A velocidad constante (a = 0): T = mg = 19600 N = 19.6 kN; diferencia = 3000 N = m·a ✔.",
     "porque": "La diferencia entre ambas tensiones es exactamente m·a: control conceptual barato."
    },
    {
     "hizo": "Control dimensional: kg·m/s² = N ✔.",
     "porque": "Unidades cerradas en cada línea de números."
    }
   ],
   "resp": "22600 N (22.6 kN); 19600 N a velocidad constante",
   "resp_alt": [
    "22600 N y 19600 N",
    "22.6 kN",
    "T=22600 N"
   ],
   "err": "E-ESTAT",
   "fuente": "Banco Apolo (recuperación de cápsula) · verificado sympy"
  },
  {
   "id": "dcl-02",
   "tema": "dcl_newton",
   "nivel": 1,
   "enunciado": "🟢 En el laboratorio de recepción de muestras, un técnico empuja horizontalmente un contenedor de 250 kg con una fuerza de 750 N; el coeficiente de fricción cinética entre el contenedor y el piso es μk = 0.20. Halla la normal, la fricción y la aceleración.",
   "pasos": [
    {
     "hizo": "DCL: W = 250(9.8) = 2450 N ↓, N ↑, F = 750 N →, f = μk·N ←.",
     "porque": "Fuerzas de contacto: normal (⊥) y fricción (∥, opuesta al deslizamiento)."
    },
    {
     "hizo": "ΣF_y = 0 (a_y = 0, el contenedor no despega ni se hunde): N − W = 0 ⇒ N = 2450 N.",
     "porque": "Aquí no hay fuerzas verticales extra, así que N = mg SÍ vale (pero por la ecuación, no por reflejo)."
    },
    {
     "hizo": "f = μk·N = 0.20(2450) = 490 N.",
     "porque": "Fricción CINÉTICA: igualdad, porque ya está deslizando."
    },
    {
     "hizo": "ΣF_x = m·a ⇒ a = (750 − 490)/250 = 260/250 = 1.04 m/s².",
     "porque": "Resultante = fuerza aplicada − fricción; el signo positivo confirma que avanza."
    },
    {
     "hizo": "Control: 490/750 < 1 ⇒ el operador sí logra moverlo; a = 1.04 m/s² coherente con masas y fuerzas dadas.",
     "porque": "Un control de orden de magnitud al final evita errores de coma."
    }
   ],
   "resp": "N = 2450 N, f = 490 N, a = 1.04 m/s²",
   "resp_alt": [
    "2450 N, 490 N, 1.04",
    "N=2450 N; f=490 N; a=1.04 m/s2",
    "1.04 m/s²"
   ],
   "err": "E-NORM",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "dcl-03",
   "tema": "dcl_newton",
   "nivel": 2,
   "enunciado": "🟡 Una caja de muestras de 500 kg se desliza hacia abajo por la rampa de descarga del avión de recuperación, inclinada 20°, con μk = 0.30. Halla la normal, la fricción y la aceleración de la caja (g = 9.8 m/s²).",
   "pasos": [
    {
     "hizo": "DCL: W = mg ↓, N ⊥ al plano, f ↑ del plano (se opone al descenso).",
     "porque": "Tres fuerzas. Nada de «fuerza de lanzamiento» ni ma en el diagrama (E-DCL)."
    },
    {
     "hizo": "Ejes rotados: x a lo largo del plano (positivo hacia abajo de la pendiente), y perpendicular al plano.",
     "porque": "Alinear ejes con la aceleración elimina las components cruzadas."
    },
    {
     "hizo": "Proyección: W_x = mg·sen20° = 4900(0.3420) = 1675.9 N; W_y = mg·cos20° = 4900(0.9397) = 4604.5 N.",
     "porque": "sen para la componente a lo largo del plano (el ángulo está entre W y el eje y) — cuidado con sen/cos (E-ANG)."
    },
    {
     "hizo": "ΣF_y = 0 ⇒ N = W_y = 4604.5 N.",
     "porque": "N = mgcosθ, NO mg (E-NORM)."
    },
    {
     "hizo": "f = μkN = 0.30(4604.5) = 1381.4 N.",
     "porque": "Fricción cinética porque ya desliza."
    },
    {
     "hizo": "ΣF_x = m·a ⇒ a = (1675.9 − 1381.4)/500 = 294.5/500 = 0.589 m/s² hacia abajo del plano.",
     "porque": "Desliza, pero frenada: la aceleración es pequeña porque μk está cerca de tan20° = 0.364."
    },
    {
     "hizo": "Nota de control: si μk > tan θ la a saldría negativa y la caja no deslizaría sola; aquí 0.30 < 0.364 ✔ desliza.",
     "porque": "Este es el criterio físico general para rampas: comparar μ con tanθ."
    }
   ],
   "resp": "N = 4604.5 N, f = 1381.4 N, a = 0.589 m/s² bajando",
   "resp_alt": [
    "4604.5 N, 1381.4 N, 0.589 m/s²",
    "N=4604.5; f=1381.4; a=0.589",
    "0.589 m/s²"
   ],
   "err": "E-NORM",
   "fuente": "Banco Apolo (rampa de descarga) · verificado sympy"
  },
  {
   "id": "dcl-04",
   "tema": "dcl_newton",
   "nivel": 2,
   "enunciado": "🟡 En el banco del simulador de ingravidez, dos bloques están conectados por un cable ideal sobre una polea ideal: el bloque A (800 kg) sobre una superficie horizontal LISA, y el bloque B (200 kg) colgando. Halla la aceleración del sistema y la tensión del cable.",
   "pasos": [
    {
     "hizo": "Polea y cable ideales ⇒ misma aceleración en módulo para ambos cuerpos y misma tensión en todo el cable.",
     "porque": "Hipótesis estándar que debe declararse; si no, hay que sumar masas de polea/cable."
    },
    {
     "hizo": "DCL de A (eje +x hacia la polea): T = m_A·a.",
     "porque": "Una sola fuerza horizontal porque la superficie es lisa."
    },
    {
     "hizo": "DCL de B (eje +y hacia abajo): m_B·g − T = m_B·a.",
     "porque": "El peso excede la tensión, y esa diferencia es lo que acelera a B."
    },
    {
     "hizo": "Despejo T de la primera: T = 800a; sustituyo: 200(9.8) − 800a = 200a ⇒ 1960 = 1000a ⇒ a = 1.96 m/s².",
     "porque": "Dos ecuaciones, dos incógnitas: nunca suponer T = mg ni T = m_A g."
    },
    {
     "hizo": "T = 800(1.96) = 1568 N.",
     "porque": "Control con el otro cuerpo: T = 200(9.8 − 1.96) = 200(7.84) = 1568 N ✔."
    },
    {
     "hizo": "Fórmula general equivalente: a = m_B g/(m_A + m_B) = 1960/1000 = 1.96 m/s² ✔.",
     "porque": "Buen atajo verificado: la aceleración es la del «sistema» con el peso motriz de B."
    }
   ],
   "resp": "a = 1.96 m/s², T = 1568 N",
   "resp_alt": [
    "1.96 m/s² y 1568 N",
    "a=1.96; T=1568 N",
    "1568 N"
   ],
   "err": "E-DCL",
   "fuente": "Banco Apolo (simulador de ingravidez) · verificado sympy"
  },
  {
   "id": "dcl-05",
   "tema": "dcl_newton",
   "nivel": 3,
   "enunciado": "🔴 Un técnico empuja un contenedor de 60.0 kg con una fuerza de 250 N dirigida a 30° BAJO la horizontal; μk = 0.25 sobre el piso del hangar (g = 9.8 m/s²). Halla la normal, la fricción y la aceleración.",
   "pasos": [
    {
     "hizo": "DCL: W = 588 N ↓, N ↑, F = 250 N a 30° bajo la horizontal, f ←.",
     "porque": "Cuatro fuerzas; la descomposición de F es inevitable."
    },
    {
     "hizo": "F_x = 250cos30° = 250(0.8660) = 216.5 N (hacia adelante); F_y = 250sen30° = 250(0.5) = 125 N (HACIA ABAJO).",
     "porque": "Como el empuje apunta hacia abajo, su componente vertical comprime al contenedor contra el piso."
    },
    {
     "hizo": "ΣF_y = 0: N − W − F_y = 0 ⇒ N = 588 + 125 = 713 N.",
     "porque": "Aquí N ≠ mg: escribir N = 588 N es exactamente el error plantado en la vida real (E-NORM)."
    },
    {
     "hizo": "f = μkN = 0.25(713) = 178.25 N.",
     "porque": "Con N mal calculada, f saldría 147 N y la a sería errónea."
    },
    {
     "hizo": "ΣF_x = m·a ⇒ a = (216.5 − 178.25)/60 = 38.25/60 = 0.638 m/s².",
     "porque": "Empujar «hacia abajo» es ineficiente: gran parte de la fuerza se convierte en fricción extra."
    },
    {
     "hizo": "Comparación: si empujara horizontal, a = (250 − 0.25·588)/60 = (250 − 147)/60 = 1.72 m/s², casi el triple.",
     "porque": "Cuantificar la diferencia convierte el resultado en una conclusión física, no solo un número."
    }
   ],
   "resp": "N = 713 N, f = 178.25 N, a = 0.638 m/s²",
   "resp_alt": [
    "713 N, 178.25 N, 0.638 m/s²",
    "N=713; f=178.25; a=0.638",
    "0.638 m/s²"
   ],
   "err": "E-NORM",
   "fuente": "Banco Apolo · verificado sympy"
  },
  {
   "id": "dcl-06",
   "tema": "dcl_newton",
   "nivel": 3,
   "enunciado": "🔴 REENTRADA: durante la fase de desaceleración máxima, una cápsula frena su descenso con una aceleración vertical hacia arriba de 8.0g. Para un astronauta de 80 kg, halla la fuerza que el asiento ejerce sobre él y los «g aparentes». Luego analiza el caso orbital (caída libre): ¿cuánto vale la fuerza del asiento y cuánto vale su peso gravitatorio a 400 km?",
   "pasos": [
    {
     "hizo": "DCL del astronauta en reentrada: N (asiento) ↑, W = mg = 80(9.8) = 784 N ↓.",
     "porque": "Solo dos fuerzas: contacto + gravedad. Nada de «fuerza centrífuga» ni «fuerza de reentrada» (E-DCL)."
    },
    {
     "hizo": "La aceleración es hacia ARRIBA ⇒ a = +8.0g = 78.4 m/s².",
     "porque": "El sentido de la aceleración no coincide con el del movimiento (baja pero frena): este es el punto insidioso (E-SIGNG)."
    },
    {
     "hizo": "ΣF = m·a: N − mg = m(8g) ⇒ N = m(g + 8g) = 9mg = 9(80)(9.8) = 7056 N.",
     "porque": "El asiento empuja con 9 veces el peso: 8 g de frenado + 1 g de sostener el peso real."
    },
    {
     "hizo": "g aparentes = N/(mg) = 7056/784 = 9.0 g.",
     "porque": "Definición: número de g = fuerza de contacto/peso normal, no = a/g."
    },
    {
     "hizo": "En caída libre orbital: a = g' (ambos caen juntos) ⇒ N − mg' = m·g' ⇒ N = 0: el asiento no lo empuja, por eso flota.",
     "porque": "«Ingravidez» no es «ausencia de gravedad» sino ausencia de fuerza de contacto."
    },
    {
     "hizo": "Peso gravitatorio a 400 km: W' = mg' con g' = g·(R/(R+h))² = 9.8(6371/6771)² = 8.68 m/s² ⇒ W' ≈ 694 N, casi el 88,5% del terrestre.",
     "porque": "El astronauta «no pesa» en la báscula pero la Tierra sigue tirando con ~700 N: la trampa conceptual más famosa de la mecánica."
    },
    {
     "hizo": "En el cinturón: la tensión del arnés es N = 0 en caída libre (no lo sujeta) y N = 9mg en reentrada.",
     "porque": "Conecta el DCL con la pregunta original del enunciado."
    }
   ],
   "resp": "N = 7056 N (= 9 g aparentes); en órbita N = 0 y W' ≈ 695 N",
   "resp_alt": [
    "7056 N, 9 g",
    "N=7056 N (9g); N orbital = 0",
    "7056 N y 0 N"
   ],
   "err": "E-SIGNG",
   "fuente": "Banco Apolo (reentrada / caída libre orbital) · verificado sympy"
  },
  {
   "id": "ene-01",
   "tema": "trabajo_energia",
   "nivel": 1,
   "enunciado": "🟢 Un técnico empuja un carro de muestras lunares de 150 kg sobre piso horizontal liso, con una fuerza horizontal constante de 60 N, desde el reposo, a lo largo de 25 m. (a) ¿Trabajo de la fuerza? (b) Velocidad final. (c) Potencia media si el empuje dura 8.0 s.",
   "pasos": [
    {
     "hizo": "Defino el sistema y el tramo: fuerza constante F = 60 N, desplazamiento horizontal d = 25 m, misma dirección y sentido ⇒ cosθ = cos 0° = 1.",
     "porque": "W = F·d·cosθ exige el ángulo entre fuerza y desplazamiento; introducirlo evita el error de usar |F| siempre."
    },
    {
     "hizo": "W = (60 N)(25 m)(1) = 1500 J.",
     "porque": "Unidades: N·m = J ✔ (control dimensional directo)."
    },
    {
     "hizo": "Piso liso ⇒ no hay fricción; normal y peso son perpendiculares al desplazamiento ⇒ su trabajo es CERO.",
     "porque": "Fuerza perpendicular al desplazamiento no trabaja: W = F d cos 90° = 0 (trampa E-ENERG)."
    },
    {
     "hizo": "Teorema trabajo–energía con v₀ = 0: W_neto = ΔK = ½ m v² ⇒ 1500 = ½(150)v² ⇒ v² = 20.",
     "porque": "El trabajo NETO (aquí solo el de la fuerza) es el que cambia la cinética, no el trabajo parcial."
    },
    {
     "hizo": "v = √20 = 4.47 m/s.",
     "porque": "Magnitud positiva; el sentido es el del empuje."
    },
    {
     "hizo": "Potencia media: P = W/t = 1500/8.0 = 187.5 W.",
     "porque": "La potencia media no exige conocer la fuerza instantánea."
    }
   ],
   "resp": "W = 1500 J; v = 4.47 m/s; P_med = 187.5 W",
   "resp_alt": [
    "1500 J",
    "4.47 m/s",
    "√20 = 4.47",
    "187.5 W"
   ],
   "err": "E-ENERG",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "ene-02",
   "tema": "trabajo_energia",
   "nivel": 1,
   "enunciado": "🟢 El módulo lunar Eagle (m = 15 200 kg) desciende en la última fase a velocidad CONSTANTE durante 100 m, frenado por su motor de descenso. (a) ¿Trabajo del peso? (b) ¿Trabajo del retro-empuje? (c) ΔK.",
   "pasos": [
    {
     "hizo": "Identifico el régimen: velocidad constante ⇒ a = 0 ⇒ ΣF = 0 ⇒ T = mg.",
     "porque": "Equilibrio de traslación antes que energía: define el signo."
    },
    {
     "hizo": "Trabajo del peso al BAJAR h = 100 m: W_g = +m·g·h = (15200)(9.8)(100) = 1.4896×10⁷ J ≈ 14.9 MJ.",
     "porque": "El trabajo del peso es +mgh cuando el cuerpo desciende (fuerza y desplazamiento del mismo sentido); usar −mgh aquí es el error E-SIGNG."
    },
    {
     "hizo": "ΔK = ½m(v² − v₀²) = 0 porque v no cambia.",
     "porque": "Teorema trabajo–energía: a velocidad constante la cinética no cambia."
    },
    {
     "hizo": "W_neto = 0 ⇒ W_retro = −W_g = −1.4896×10⁷ J.",
     "porque": "El motor RETIRA exactamente lo que la gravedad aporta: el descenso a régimen constante es una cesión neta de energía nula."
    },
    {
     "hizo": "El balance no es «nada ocurre»: 14.9 MJ de energía potencial se convierten en calor y flujo del escape, no en cinética.",
     "porque": "Interpretación física del resultado: el libro de cuentas cierra, pero hay flujo de energía."
    }
   ],
   "resp": "W_peso = +1.4896×10⁷ J; W_retro = −1.4896×10⁷ J; ΔK = 0",
   "resp_alt": [
    "1.49×10⁷ J",
    "14.9 MJ",
    "14 896 000 J",
    "W_retro = −14.9 MJ",
    "ΔK = 0"
   ],
   "err": "E-ENERG",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "ene-03",
   "tema": "trabajo_energia",
   "nivel": 2,
   "enunciado": "🟡 Una caja de carga de 40 kg se desliza por el piso de la estación con v₀ = 4.0 m/s y μ_k = 0.30. ¿Qué distancia recorre hasta detenerse, y qué trabajo hace la fricción?",
   "pasos": [
    {
     "hizo": "Fuerzas: peso y normales perpendiculares al movimiento ⇒ W = 0; solo la fricción trabaja.",
     "porque": "Clasificar fuerzas antes de escribir energía: es el paso que evita E-CONSERV."
    },
    {
     "hizo": "N = mg (no hay fuerzas verticales extra) ⇒ f_k = μ_k N = 0.30(40)(9.8) = 117.6 N.",
     "porque": "Fricción cinética siempre con μ_k cuando ya desliza."
    },
    {
     "hizo": "Trabajo de la fricción: W_f = −f·d (siempre negativo, se opone al desplazamiento).",
     "porque": "El signo negativo es laclave: la fricción extrae energía mecánica del sistema."
    },
    {
     "hizo": "NO puedo usar conservación de la energía mecánica (E-CONSERV): hay una fuerza no conservativa. Uso 0 − ½mv₀² = −f·d.",
     "porque": "Ecuación maestra con W_nc: K₀ + W_nc = K₁, con W_nc = −f·d."
    },
    {
     "hizo": "½(40)(4.0²) = 320 J ⇒ d = 320/117.6 = 2.72 m.",
     "porque": "Despeje en símbolos primero: d = v₀²/(2μg) = 16/(2·0.30·9.8) = 16/5.88."
    },
    {
     "hizo": "Control cinemático: a = −f/m = −2.94 m/s²; d = v₀²/(2|a|) = 16/5.88 = 2.72 m ✔.",
     "porque": "Doble vía (energía y cinemática) es el control cruzado obligatorio en este bloque."
    }
   ],
   "resp": "d = 2.72 m; W_f = −117.6 × 2.72 = −320 J",
   "resp_alt": [
    "2.72 m",
    "320 J",
    "d = v₀²/(2μg) = 2.72 m",
    "−320 J",
    "117.6 N"
   ],
   "err": "E-CONSERV",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "ene-04",
   "tema": "trabajo_energia",
   "nivel": 2,
   "enunciado": "🟡 Un paquete de 60 kg parte del reposo por una rampa de carga lisa de altura h = 5.0 m. (a) ¿Energía potencial inicial respecto a la base? (b) ¿Velocidad al llegar abajo? (c) ¿A qué altura lleva exactamente la mitad de esa velocidad final?",
   "pasos": [
    {
     "hizo": "Rampa lisa ⇒ sin fricción ⇒ solo actúa el peso (conservativa) ⇒ la energía MECÁNICA se conserva. Sí es legítimo aquí.",
     "porque": "Primero se justifica SI se puede conservar; esta justificación es lo que falla en E-CONSERV."
    },
    {
     "hizo": "U₀ = m g h = (60)(9.8)(5.0) = 2940 J, K₀ = 0.",
     "porque": "Referencia de alturas: la base, h = 0."
    },
    {
     "hizo": "K₁ = U₀ ⇒ ½·60·v² = 2940 ⇒ v² = 98 ⇒ v = 9.90 m/s.",
     "porque": "La masa CANCELA: v = √(2gh) = √(2·9.8·5) = √98 — la velocidad final no depende de la masa, como el martillo y la pluma del Apollo 15."
    },
    {
     "hizo": "Punto (c): v(h) = √(2g(5.0 − h)) y quiero v = ½ v_f = 4.949 m/s.",
     "porque": "Planteo por proporción en vez de resolver de nuevo: v² ∝ (5 − h)."
    },
    {
     "hizo": "2g(5−h) = ¼(2g·5) ⇒ 5−h = 1.25 ⇒ h = 3.75 m. En ese punto U = 60(9.8)(3.75) = 2205 J y K = 735 J.",
     "porque": "Control: K + U = 2940 J ✔ se conserva la suma."
    }
   ],
   "resp": "U₀ = 2940 J; v = 9.90 m/s (√98); altura = 3.75 m",
   "resp_alt": [
    "2940 J",
    "9.90 m/s",
    "√98 = 9.899",
    "3.75 m",
    "v = √(2gh)"
   ],
   "err": "E-CONSERV",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "ene-05",
   "tema": "trabajo_energia",
   "nivel": 3,
   "enunciado": "🔴 En la Luna (g_L = 1.62 m/s²) un amortiguador de lanzamiento comprime un resorte k = 2.0×10⁴ N/m en x = 0.15 m y dispara horizontalmente una sonda de 5.0 kg sobre el regolito con μ_k = 0.20. La sonda recorre 10 m. ¿Velocidad al final del tramo?",
   "pasos": [
    {
     "hizo": "Energía almacenada: U_e = ½·k·x² = ½(2.0×10⁴)(0.15²) = ½(20000)(0.0225) = 225 J.",
     "porque": "Siempre ½kx² con x medido desde la posición natural del resorte; confundirlo con k·x es la trampa clásica."
    },
    {
     "hizo": "Fuerza normal y peso NO trabajan (perpendicular al desplazamiento horizontal), pero la NORMAL determina la fricción: N = m·g_L = 5.0(1.62) = 8.1 N.",
     "porque": "En la Luna la fricción usa g_L, no 9.8: usar 9.8 aquí es el error E-GRAV y cambia el resultado."
    },
    {
     "hizo": "f_k = μ_k N = 0.20(8.1) = 1.62 N; W_f = −f·d = −(1.62)(10) = −16.2 J.",
     "porque": "Trabajo no conservativo negativo que sale de la energía mecánica."
    },
    {
     "hizo": "Ecuación maestra: K₀ + U₀ + W_nc = K₁ ⇒ 0 + 225 − 16.2 = K₁ = 208.8 J.",
     "porque": "El resorte ya está suelto al final del tramo ⇒ U_e,final = 0. Declarar esto explícitamente evita contarlo dos veces."
    },
    {
     "hizo": "K₁ = ½(5.0)v² ⇒ v² = 2(208.8)/5.0 = 83.52 ⇒ v = 9.14 m/s.",
     "porque": "Magnitud final; el planteo es el mismo en la Tierra salvo g en el peso."
    },
    {
     "hizo": "Control comparativo: si se usara g = 9.8 (error), N = 49 N, f = 9.8 N, W_f = −98 J, K = 127 J ⇒ v = √(2·127/5) = 7.13 m/s: 2.0 m/s de diferencia por una sola constante.",
     "porque": "Este control cuantifica el costo del error E-GRAV."
    }
   ],
   "resp": "v = 9.14 m/s",
   "resp_alt": [
    "9.14 m/s",
    "√83.52 = 9.139",
    "208.8 J",
    "225 J",
    "9.1 m/s"
   ],
   "err": "E-GRAV",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "ene-06",
   "tema": "trabajo_energia",
   "nivel": 3,
   "enunciado": "🔴 Un componente de 150 kg resbala por un tobogán de descarga de 20 m de largo cuya cima está 6.0 m sobre la base, con μ_k = 0.20. Parte del reposo. (a) ¿Velocidad al pie? (b) ¿Qué porcentaje de la energía disponible se pierde en fricción?",
   "pasos": [
    {
     "hizo": "Triángulo: sinθ = h/L = 6/20 = 0.30; cosθ = √(1 − 0.09) = 0.954.",
     "porque": "El cosθ sale del propio triángulo; no hace falta el ángulo en grados."
    },
    {
     "hizo": "Normal en el plano inclinado: N = m g cosθ = 150(9.8)(0.954) = 1402.3 N.",
     "porque": "N ≠ mg en un plano inclinado (E-NORM)."
    },
    {
     "hizo": "f_k = μ_k N = 0.20(1402.3) = 280.5 N; W_f = −f·L = −(280.5)(20) = −5609 J.",
     "porque": "El desplazamiento sobre el plano es L, no h: usar h aquí es un error típico."
    },
    {
     "hizo": "Energía disponible: U₀ = m g h = 150(9.8)(6.0) = 8820 J. No hay K inicial ni U final ni resorte.",
     "porque": "El trabajo del peso se computa como mgh sin importar la forma de la rampa: el peso es conservativo."
    },
    {
     "hizo": "Ecuación maestra: 8820 − 5609 = K₁ = 3210.8 J ⇒ ½(150)v² = 3210.8 ⇒ v² = 42.81 ⇒ v = 6.54 m/s.",
     "porque": "Nota que v < √(2gh) = 10.8 m/s: la fricción cobra su parte."
    },
    {
     "hizo": "Fracción perdida: 5609/8820 = 0.636 ⇒ 63.6 % (llega como cinética solo el 36.4 %).",
     "porque": "El porcentaje es independiente de la masa (f ∝ m y U ∝ m): buen control conceptual."
    },
    {
     "hizo": "Control cruzado por dinámica: a = g(sinθ − μ_k cosθ) = 9.8(0.30 − 0.19079) = 1.070 m/s²; v = √(2aL) = √(42.81) = 6.543 m/s ✔.",
     "porque": "Dos vías independientes que coinciden: requisito de la Casa."
    }
   ],
   "resp": "v = 6.54 m/s; se pierde 63.6 % de la energía en fricción",
   "resp_alt": [
    "6.54 m/s",
    "63.6 %",
    "3210.8 J",
    "6.5 m/s",
    "5609 J"
   ],
   "err": "E-CONSERV",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "col-01",
   "tema": "colisiones",
   "nivel": 1,
   "enunciado": "🟢 Una cápsula de 4000 kg se acerca a la estación a 0.100 m/s y ejecuta un acople DURO (queda pegada) con la estación de 100 000 kg que está en reposo respecto a ella. (a) Velocidad común final. (b) Energía cinética inicial y final, y energía disipada. (c) Impulso sobre la cápsula.",
   "pasos": [
    {
     "hizo": "Palabra clave: «acople duro / queda pegada» ⇒ choque PERFECTAMENTE INELÁSTICO, una sola velocidad final, la energía cinética NO se conserva.",
     "porque": "Esta clasificación es el 80 % del problema; confundirla dispara E-PERDIDA."
    },
    {
     "hizo": "Conservación de p (sistema = cápsula + estación; el contacto es interno y cancela por 3ª ley): m₁v₁ + m₂v₂ = (m₁+m₂)v'.",
     "porque": "La masa final es la SUMA: es la marca del choque perfectamente inelástico."
    },
    {
     "hizo": "4000(0.100) + 0 = (104 000)v' ⇒ v' = 400/104000 = 3.85×10⁻³ m/s = 3.85 mm/s.",
     "porque": "Magnitud positiva: la pareja sigue en el sentido de aproximación."
    },
    {
     "hizo": "K_i = ½(4000)(0.100²) = 20.0 J. K_f = ½(104000)(3.846×10⁻³)² = 0.769 J.",
     "porque": "Cálculo corto pero revelador: la mayor parte de la cinética desaparece."
    },
    {
     "hizo": "Energía disipada: ΔK = 0.769 − 20.0 = −19.2 J (96.2 % se va en deformación de los amortiguadores de acople).",
     "porque": "K_f < K_i siempre en un choque inelástico: si te da K_f > K_i, hay error de signos."
    },
    {
     "hizo": "Impulso sobre la cápsula: J = Δp₁ = m₁(v' − v₁) = 4000(0.003846 − 0.100) = −384.6 N·s.",
     "porque": "El impulso se calcula por cuerpo, no por sistema: p del sistema sí se conserva, p de cada cuerpo no."
    }
   ],
   "resp": "v' = 3.85 mm/s; K_i = 20.0 J, K_f = 0.77 J, se disipan 19.2 J (96 %); J_cápsula = −385 N·s",
   "resp_alt": [
    "3.85 mm/s",
    "0.00385 m/s",
    "19.2 J",
    "0.769 J",
    "384.6 N·s",
    "96%"
   ],
   "err": "E-PERDIDA",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "col-02",
   "tema": "colisiones",
   "nivel": 1,
   "enunciado": "🟢 En EVA, el propulsor de rescate (SAFER) de un astronauta de 70 kg entrega una fuerza media de 180 N durante 3.0 s partiendo del reposo. (a) Impulso. (b) Δv. (c) Velocidad y energía cinética al apagarse. (d) Desplazamiento en esos 3 s.",
   "pasos": [
    {
     "hizo": "El impulso–momento es la versión de la 2ª ley útil para fuerzas de corta duración: J = F̄·Δt = Δp.",
     "porque": "Cuando el tiempo es dato y la distancia no, impulso; cuando la distancia es dato, energía. Elegir bien la herramienta evita E-CANTMOV."
    },
    {
     "hizo": "J = (180 N)(3.0 s) = 540 N·s.",
     "porque": "Unidades: N·s = kg·m/s, mismas que p ✔."
    },
    {
     "hizo": "Δp = m·Δv ⇒ Δv = 540/70 = 7.71 m/s.",
     "porque": "Como parte del reposo y la fuerza es constante en dirección, |v_f| = 7.71 m/s en la dirección de la fuerza: p es VECTOR."
    },
    {
     "hizo": "K = ½(70)(7.714²) = ½(70)(59.51) = 2083 J.",
     "porque": "La energía no es proporcional al impulso: depende de v²."
    },
    {
     "hizo": "Desplazamiento con a = F/m = 180/70 = 2.571 m/s²: x = ½at² = ½(2.571)(9.0) = 11.6 m.",
     "porque": "Movimiento uniformemente acelerado durante el empuje; después, movimiento rectilíneo (inercia)."
    },
    {
     "hizo": "Control cruzado por energía: W = F·x = 180(11.571) = 2083 J = K ✔.",
     "porque": "El trabajo de la fuerza coincide con la cinética ganada: dos vías, un número."
    }
   ],
   "resp": "J = 540 N·s; Δv = 7.71 m/s; K = 2083 J; x = 11.6 m",
   "resp_alt": [
    "540 N·s",
    "7.71 m/s",
    "2083 J",
    "11.6 m",
    "2.57 m/s²"
   ],
   "err": "E-CANTMOV",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "col-03",
   "tema": "colisiones",
   "nivel": 2,
   "enunciado": "🟡 En un riel de pruebas sin fricción, un carro de 2.0 kg a 6.0 m/s choca ELÁSTICAMENTE con un carro de 4.0 kg en reposo. (a) Velocidades finales. (b) Demuestra que K se conserva. (c) Coeficiente de restitución.",
   "pasos": [
    {
     "hizo": "Choque ELÁSTICO en 1D ⇒ DOS ecuaciones: Σp y ΣK. En un riel sin fricción no hay fuerzas horizontales externas.",
     "porque": "Con dos incógnitas necesito dos ecuaciones: esta es la razón formal de la segunda condición."
    },
    {
     "hizo": "Σp: 2.0(6.0) + 0 = 2.0v₁' + 4.0v₂' ⇒ 12 = 2v₁' + 4v₂'.",
     "porque": "Signo + para todo lo que vaya en el sentido elegido (+x)."
    },
    {
     "hizo": "Solución cerrada: v₁' = [(m₁−m₂)v₁ + 2m₂v₂]/(m₁+m₂) = [(2−4)(6) + 0]/6 = −2.0 m/s; v₂' = [(m₂−m₁)v₂ + 2m₁v₁]/(m₁+m₂) = [0 + 2(2)(6)]/6 = +4.0 m/s.",
     "porque": "El carro ligero REBOTA (v₁' < 0): física de choque elástico contra una masa mayor."
    },
    {
     "hizo": "Verificación de p: 2(−2.0) + 4(4.0) = −4 + 16 = 12 kg·m/s ✔.",
     "porque": "Control obligatorio 1."
    },
    {
     "hizo": "Verificación de K: K_i = ½(2)(36) = 36 J; K_f = ½(2)(4) + ½(4)(16) = 4 + 32 = 36 J ✔.",
     "porque": "Control obligatorio 2; en elástico la energía cinética queda íntegra."
    },
    {
     "hizo": "e = (v₂' − v₁')/(v₁ − v₂) = (4 − (−2))/6 = 1.0 ✔ elástico.",
     "porque": "Control obligatorio 3: |velocidad relativa| se conserva."
    }
   ],
   "resp": "v₁' = −2.0 m/s (rebota); v₂' = +4.0 m/s; K = 36 J conservada; e = 1",
   "resp_alt": [
    "−2.0 m/s",
    "4.0 m/s",
    "v1 = −2 m/s, v2 = 4 m/s",
    "36 J",
    "e = 1"
   ],
   "err": "E-PERDIDA",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "col-04",
   "tema": "colisiones",
   "nivel": 2,
   "enunciado": "🟡 Dos cargas en un túnel de pruebas se acercan de frente: m₁ = 5.0 kg con v₁ = +8.0 m/s y m₂ = 3.0 kg con v₂ = −2.0 m/s. El coeficiente de restitución es e = 0.50. Halla v₁', v₂' y la energía perdida.",
   "pasos": [
    {
     "hizo": "Asigno signos según +x: v₁ = +8, v₂ = −2. Se acercan de frente ⇒ v₁ > v₂ ✔ coherente.",
     "porque": "No asignar signos es EXACTAMENTE el error E-CANTMOV: p es vector incluso en 1D."
    },
    {
     "hizo": "Σp antes = 5.0(8.0) + 3.0(−2.0) = 40 − 6 = 34 kg·m/s. Esta cantidad NO cambia.",
     "porque": "El sistema (ambas cargas) está aislado horizontalmente durante el instante del choque."
    },
    {
     "hizo": "Ecuación 1: 5v₁' + 3v₂' = 34.",
     "porque": "Conservación de p."
    },
    {
     "hizo": "Ecuación 2 (restitución): v₂' − v₁' = e(v₁ − v₂) = 0.50(8 − (−2)) = 5.0 m/s.",
     "porque": "e se define con las velocidades de SEPARACIÓN sobre las de APROXIMACIÓN, ambas con signo."
    },
    {
     "hizo": "Resuelvo: v₂' = v₁' + 5 ⇒ 5v₁' + 3v₁' + 15 = 34 ⇒ 8v₁' = 19 ⇒ v₁' = +2.375 m/s, v₂' = +7.375 m/s.",
     "porque": "Ambas quedan positivas: la carga pesada fue frenada pero no detenida; la ligera sale disparada."
    },
    {
     "hizo": "K_i = ½(5)(64) + ½(3)(4) = 160 + 6 = 166 J. K_f = ½(5)(5.6406) + ½(3)(54.3906) = 14.10 + 81.59 = 95.69 J.",
     "porque": "K_f < K_i ✔ coherente con e < 1."
    },
    {
     "hizo": "Energía perdida: ΔK = 95.69 − 166 = −70.3 J (42 %): deformación, sonido y calor.",
     "porque": "Nunca positivo en un choque real; si sale positivo hay error de signos."
    }
   ],
   "resp": "v₁' = +2.38 m/s; v₂' = +7.38 m/s; se pierden 70.3 J (42 %)",
   "resp_alt": [
    "2.375 m/s",
    "7.375 m/s",
    "2.38 y 7.38",
    "70.3 J",
    "95.7 J",
    "e = 0.5"
   ],
   "err": "E-CANTMOV",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "col-05",
   "tema": "colisiones",
   "nivel": 3,
   "enunciado": "🔴 Dos satélites de comunicaciones colisionan y quedan enlazados (eclipse de tipo Kessler). El A (1000 kg) traía 6.0 m/s según +x; el B (1500 kg) traía 4.0 m/s según +y. Halla el vector velocidad del conjunto, su módulo y dirección, la energía cinética inicial y final, y la fracción disipada.",
   "pasos": [
    {
     "hizo": "Dibujo ANTES y DESPUÉS en 2D. No hay fuerzas externas horizontales apreciables durante el instante del impacto ⇒ Σp se conserva POR COMPONENTES.",
     "porque": "En 2D no se puede «sumar las velocidades»: la conservación es vectorial (E-CANTMOV)."
    },
    {
     "hizo": "Componentes de p: p_x = 1000(6.0) + 1500(0) = 6000 kg·m/s; p_y = 1000(0) + 1500(4.0) = 6000 kg·m/s.",
     "porque": "Cada eje se trata por separado con su propio signo."
    },
    {
     "hizo": "Perfectamente inelástico ⇒ masa total 2500 kg: v'_x = 6000/2500 = 2.40 m/s; v'_y = 6000/2500 = 2.40 m/s.",
     "porque": "Una sola velocidad final común, un solo vector."
    },
    {
     "hizo": "Módulo: |v'| = √(2.40² + 2.40²) = 2.40√2 = 3.39 m/s, a 45° entre +x y +y (arctan(2.40/2.40) = 45°).",
     "porque": "El módulo solo se obtiene del vector, nunca sumando los módulos de las velocidades originales."
    },
    {
     "hizo": "K_i = ½(1000)(36) + ½(1500)(16) = 18 000 + 12 000 = 30 000 J.",
     "porque": "Cinética por cuerpo, con su propia velocidad."
    },
    {
     "hizo": "K_f = ½(2500)(|v'|²) = ½(2500)(11.52) = 14 400 J.",
     "porque": "|v'|² = 11.52 m²/s² es el cuadrado del MÓDULO."
    },
    {
     "hizo": "Fracción disipada: (30000 − 14400)/30000 = 0.52 ⇒ 52 %. La mitad de la energía se fue en destrozos.",
     "porque": "Control: K_f < K_i ✔, y 52 % es exactamente lo que se espera de un acople a 45°."
    }
   ],
   "resp": "v' = (2.40, 2.40) m/s, |v'| = 3.39 m/s a 45°; K_i = 30 kJ, K_f = 14.4 kJ, se disipa 52 %",
   "resp_alt": [
    "3.39 m/s",
    "2.40 m/s",
    "45°",
    "14 400 J",
    "15 600 J perdidos",
    "52%"
   ],
   "err": "E-CANTMOV",
   "fuente": "Banco Apolo · original verificado"
  },
  {
   "id": "col-06",
   "tema": "colisiones",
   "nivel": 3,
   "enunciado": "🔴 Un módulo de 2000 kg se aproxima a 5.0 m/s a una plataforma de 8000 kg en reposo. Compara tres escenarios: (a) acople duro (e = 0), (b) contacto amortiguado con e = 0.40, (c) rebote perfectamente elástico (e = 1). Para cada uno: velocidades finales y fracción de K perdida.",
   "pasos": [
    {
     "hizo": "Marco los tres casos con la MISMA ecuación de p: 2000v₁' + 8000v₂' = 2000(5.0) = 10 000 kg·m/s, es decir v₁' + 4v₂' = 5.0.",
     "porque": "Σp es la única cantidad que se conserva en los tres casos: eso da la ecuación común."
    },
    {
     "hizo": "(a) e = 0 ⇒ v₁' = v₂' = v ⇒ 5v = 5.0 ⇒ v = 1.0 m/s.",
     "porque": "Perfectamente inelástico: una velocidad común y masa total 10 000 kg."
    },
    {
     "hizo": "(a) K_i = ½(2000)(25) = 25 000 J; K_f = ½(10 000)(1²) = 5000 J ⇒ pérdida 20 000 J = 80 %.",
     "porque": "El acople duro es el más destructivo en términos relativos: es el caso límite de E-PERDIDA si se pretendiera conservar K."
    },
    {
     "hizo": "(b) e = 0.40 ⇒ v₂' − v₁' = 0.40(5.0) = 2.0. Junto con v₁' + 4v₂' = 5.0: sustituyo v₂' = v₁' + 2.0 ⇒ 5v₁' + 8.0 = 5.0 ⇒ v₁' = −0.60 m/s, v₂' = +1.40 m/s.",
     "porque": "El módulo REBOTA levemente; un e intermedio reparte mejor el impulso."
    },
    {
     "hizo": "(b) Control p: 2000(−0.60) + 8000(1.40) = −1200 + 11 200 = 10 000 ✔. K_f = ½(2000)(0.36) + ½(8000)(1.96) = 360 + 7840 = 8200 J ⇒ pérdida 16 800 J = 67 %.",
     "porque": "Doble control en cada escenario."
    },
    {
     "hizo": "(c) e = 1 ⇒ v₁' = [(m₁−m₂)/(m₁+m₂)]v₁ = [(2000−8000)/10 000](5.0) = −3.0 m/s; v₂' = 2m₁v₁/(m₁+m₂) = 2(2000)(5.0)/10 000 = +2.0 m/s.",
     "porque": "Fórmulas del choque elástico 1D, válidas porque v₂ = 0."
    },
    {
     "hizo": "(c) K_f = ½(2000)(9) + ½(8000)(4) = 9000 + 16 000 = 25 000 J = K_i ⇒ pérdida 0 %. Control p: −6000 + 16 000 = 10 000 ✔.",
     "porque": "Todo cierra: p idéntico en los tres casos, K perdida 80 % > 67 % > 0 %, monótona en e."
    },
    {
     "hizo": "Lectura de misión: por eso los mecanismos de acople llevan amortiguadores: subir e de 0 a 0.4 reduce un 13 % la energía disipada y, sobre todo, evita el rebote loco de e = 1.",
     "porque": "Cierre interpretativo: conectar el número con la ingeniería."
    }
   ],
   "resp": "(a) v' = 1.0 m/s, 80 % perdido; (b) v₁' = −0.60 y v₂' = +1.40 m/s, 67 % perdido; (c) v₁' = −3.0 y v₂' = +2.0 m/s, 0 % perdido",
   "resp_alt": [
    "1.0 m/s y 80%",
    "−0.60 y 1.40 m/s",
    "8200 J",
    "−3.0 y 2.0 m/s",
    "25000 J",
    "67%"
   ],
   "err": "E-PERDIDA",
   "fuente": "Banco Apolo · original verificado"
  }
 ],
 "micro": [
  {
   "err": "E-SIGNG",
   "enunciado": "Se lanza una piedra verticalmente hacia abajo a 5.0 m/s. Si tomas +y hacia abajo, ¿vale a = +9.8 o −9.8 m/s²?",
   "resp": "+9.8 m/s²",
   "solucion_corta": "a debe proyectarse sobre TU eje: con +y hacia abajo, g → +9.8 y v₀ → +5.0. El signo no es intrínseco de g."
  },
  {
   "err": "E-SIGNG",
   "enunciado": "Un cohete asciende con a = −5.0 m/s² (eje +arriba) y v₀ = 40 m/s. ¿v a los 4.0 s?",
   "resp": "20 m/s",
   "solucion_corta": "v = v₀ + at = 40 − 5(4) = 20 m/s; sigue subiendo pero cada vez más lento."
  },
  {
   "err": "E-GRAV",
   "enunciado": "¿Cuánto vale g en la Luna y cómo se compara con el terrestre?",
   "resp": "1.62 m/s² (≈ g/6)",
   "solucion_corta": "g_L = 1.62 m/s²; t_L/t_T = √(g_T/g_L) ≈ 2.46; R_L/R_T = g_T/g_L ≈ 6."
  },
  {
   "err": "E-UNID",
   "enunciado": "Convierte 72 km/h a m/s y 10 m/s a km/h.",
   "resp": "20 m/s y 36 km/h",
   "solucion_corta": "÷3.6 para pasar a m/s, ×3.6 para volver (3.6 = 3600/1000)."
  },
  {
   "err": "E-CLASIF",
   "enunciado": "Un móvil tiene v⁰ = 0 y a = 2 m/s². ¿Qué ecuación NO puedes usar para Δx?",
   "resp": "v² = v₀² + 2aΔx sí; Δx = ½(v₀+v)t requiere v",
   "solucion_corta": "Elige la ecuación que contenga lo que buscas y NO lo que desconoces: con v₀=0 usa Δx = ½at²."
  },
  {
   "err": "E-CLASIF",
   "enunciado": "El movimiento cambió de aceleración a mitad del recorrido. ¿Una sola ecuación de MRUA sirve?",
   "resp": "No: hay que partir en etapas",
   "solucion_corta": "Encadena etapas: la v final de una es la v inicial de la siguiente; las distancias y tiempos se suman."
  },
  {
   "err": "E-PARA",
   "enunciado": "¿Cuál es la aceleración horizontal de un proyectil (sin arrastre)?",
   "resp": "cero",
   "solucion_corta": "No hay fuerza horizontal ⇒ a_x = 0 ⇒ v_x = v₀cosθ constante durante todo el vuelo."
  },
  {
   "err": "E-PARA",
   "enunciado": "En el vértice de la trayectoria, ¿qué se anula: v, v_y o a?",
   "resp": "solo v_y",
   "solucion_corta": "v_y = 0 pero v = v₀x ≠ 0; y a sigue valiendo g hacia abajo."
  },
  {
   "err": "E-ANG",
   "enunciado": "Una fuerza de 10 N forma 60° con la horizontal. ¿Su componente horizontal es 10sen60° o 10cos60°?",
   "resp": "10cos60° = 5 N",
   "solucion_corta": "cos va con el eje respecto al cual se mide el ángulo (aquí, x); sen con el perpendicular."
  },
  {
   "err": "E-REL",
   "enunciado": "Un astronauta avanza a 3.0 m/s en +x y deriva a 4.0 m/s en +y. |v| y dirección.",
   "resp": "5.0 m/s a 53.1° de +x",
   "solucion_corta": "|v| = √(9+16) = 5 m/s; φ = arctan(4/3) = 53.1°. Nunca 3+4 = 7."
  },
  {
   "err": "E-REL",
   "enunciado": "Al cruzar un pasillo con deriva transversal, ¿qué componente determina el tiempo de cruce?",
   "resp": "la componente a lo largo del pasillo",
   "solucion_corta": "t = d/v_∥; la transversal solo produce deriva = v_⊥·t."
  },
  {
   "err": "E-VMED",
   "enunciado": "Ida a 20 km/h y vuelta a 30 km/h sobre la misma distancia. ¿Rapidez media?",
   "resp": "24 km/h",
   "solucion_corta": "Media armónica: 2·20·30/(20+30) = 1200/50 = 24 km/h; NO (20+30)/2 = 25."
  },
  {
   "err": "E-DCL",
   "enunciado": "¿Se dibuja el peso en el DCL de un cuerpo en caída libre? ¿Y la fuerza «ma»?",
   "resp": "el peso sí; ma no",
   "solucion_corta": "ma es la resultante (ΣF), no una fuerza; el peso mg es una fuerza real de interacción a distancia."
  },
  {
   "err": "E-DCL",
   "enunciado": "Un cuerpo de 100 kg en un plano inclinado de 30°, sin otras fuerzas. ¿N?",
   "resp": "848.7 N",
   "solucion_corta": "N = mgcos30° = 100(9.8)(0.866) = 848.7 N; N = mg SOLO en plano horizontal sin fuerzas verticales extra."
  },
  {
   "err": "E-NORM",
   "enunciado": "Sobre una caja de 10 kg empujas hacia abajo con 50 N a 30° bajo la horizontal. ¿N?",
   "resp": "122.5 N",
   "solucion_corta": "N = mg + Fsen30° = 98 + 25 = 123 N. Empujar hacia abajo aumenta N y por lo tanto la fricción."
  },
  {
   "err": "E-TORQ",
   "enunciado": "Una fuerza de 10 N vertical actúa a 2.0 m horizontal del pivote. ¿τ? ¿Y si la fuerza fuera radial (a lo largo de los 2.0 m)?",
   "resp": "20 N·m; 0 N·m",
   "solucion_corta": "τ = F·b con b = distancia PERPENDICULAR; si la fuerza pasa por la línea del pivote, b = 0."
  },
  {
   "err": "E-ENERG",
   "enunciado": "Un transbordador de pruebas de 2000 kg frena de 20 m/s hasta el reposo en 50 m con fuerza neta constante. ¿Trabajo neto?",
   "resp": "−4.0×10⁵ J",
   "solucion_corta": "W_neto = ΔK = 0 − ½(2000)(400) = −4.0×10⁵ J. Control: F = W/d = 8000 N; a = F/m = 4 m/s²; 2ad = 400 ✔."
  },
  {
   "err": "E-CONSERV",
   "enunciado": "¿Se conserva la energía mecánica de una cápsula Apollo durante la reentrada atmosférica?",
   "resp": "No",
   "solucion_corta": "La fricción aerodinámica es no conservativa: ~3×10¹¹ J de cinética se convierten en calor y plasma. Se conserva la energía TOTAL, no la mecánica."
  },
  {
   "err": "E-ENERG",
   "enunciado": "Una astronauta sostiene inmóvil una maleta de 20 kg durante 60 s (g = 9.8 m/s²). ¿Cuánto trabajo mecánico realiza sobre la maleta?",
   "resp": "0 J",
   "solucion_corta": "W = F·d·cosθ con d = 0 ⇒ W = 0. La fatiga es bioquímica, no trabajo mecánico; pero el impulso de la fuerza sobre el tiempo no es cero."
  },
  {
   "err": "E-SIGNG",
   "enunciado": "Un contenedor sube 3.0 m y luego baja 3.0 m. ¿Trabajo TOTAL del peso en el viaje completo?",
   "resp": "0 J",
   "solucion_corta": "W_g = −mgh (subida) + mgh (bajada) = 0: el peso es conservativo, su trabajo solo depende del desnivel neto."
  },
  {
   "err": "E-PERDIDA",
   "enunciado": "Dos masas iguales chocan perfectamente inelásticamente, una en reposo. ¿Qué fracción de la energía cinética se pierde?",
   "resp": "50 %",
   "solucion_corta": "v' = v/2; K_f/K_i = (2m)(v/2)²/(m v²) = ½. Nunca apliques conservación de K cuando quedan pegados."
  },
  {
   "err": "E-CANTMOV",
   "enunciado": "Dos módulos idénticos se acercan de frente, cada uno a 3.0 m/s, y quedan acoplados. ¿Velocidad final?",
   "resp": "0 m/s",
   "solucion_corta": "Con signos: p_i = m(+3) + m(−3) = 0 ⇒ v' = 0. Toda la cinética (2×½m·9) se disipa."
  },
  {
   "err": "E-PERDIDA",
   "enunciado": "Un contacto tiene e = 0. ¿Qué significa para la velocidad relativa después del contacto?",
   "resp": "Cero: quedan con velocidad común (pegados)",
   "solucion_corta": "e = |v_rel'|/|v_rel| = 0 ⇒ v_rel' = 0. Choque perfectamente inelástico; K mínima posible compatible con la conservación de p."
  },
  {
   "err": "E-CANTMOV",
   "enunciado": "Un astronauta de 80 kg en reposo lanza una herramienta de 2.0 kg a 6.0 m/s. ¿Velocidad de retroceso del astronauta?",
   "resp": "0.15 m/s en sentido opuesto",
   "solucion_corta": "p_i = 0 ⇒ 80v + 2(+6.0) = 0 ⇒ v = −0.15 m/s. K_total = ½(80)(0.0225) + ½(2)(36) = 36.9 J, aportada por su metabolismo."
  }
 ],
 "aduanero": [
  {
   "id": "fis-adu-01",
   "integral": "Un cohete sonda parte del reposo y acelera a 12 m/s² durante 30 s. ¿Qué velocidad alcanza?",
   "clasif": "cinematica",
   "explicacion_corta": "Solo hay a, t y velocidad; no intervienen fuerzas ni masas."
  },
  {
   "id": "fis-adu-02",
   "integral": "Se suelta un martillo desde 1.30 m sobre el regolito lunar. ¿Tiempo de caída?",
   "clasif": "cinematica",
   "explicacion_corta": "Caída libre con v₀ = 0: piden t y hay g; no hace falta ninguna fuerza por nombre."
  },
  {
   "id": "fis-adu-03",
   "integral": "Un astronauta lanza una herramienta a 20 m/s y 30° en la Luna. ¿Alcance?",
   "clasif": "parabolico",
   "explicacion_corta": "Movimiento compuesto: MRU en x + caída libre en y con reloj común."
  },
  {
   "id": "fis-adu-04",
   "integral": "Durante la reentrada la cápsula desacelera a 8g. ¿Fuerza del asiento sobre un astronauta de 80 kg?",
   "clasif": "newton2",
   "explicacion_corta": "Hay aceleración y fuerza de contacto: ΣF = m·a da N = m(g + 8g)."
  },
  {
   "id": "fis-adu-05",
   "integral": "El Canadarm sostiene un payload inmóvil con dos eslingas. ¿Tensión en cada una?",
   "clasif": "equilibrio",
   "explicacion_corta": "a = 0 ⇒ ΣF_x = ΣF_y = 0 (aunque el problema «cuelgue»)."
  },
  {
   "id": "fis-adu-06",
   "integral": "La cápsula se acerca a 12 cm/s en +x y 5 cm/s en +y respecto al Agena. ¿Velocidad de aproximación?",
   "clasif": "relativa",
   "explicacion_corta": "Composición vectorial de velocidades en dos marcos."
  },
  {
   "id": "fis-adu-07",
   "integral": "El módulo lunar Eagle reposa inmóvil sobre su tren de aterrizaje. ¿Fuerza total en las patas?",
   "clasif": "equilibrio",
   "explicacion_corta": "Reposo ⇒ ΣF = 0; las patas entregan en conjunto mg lunar."
  },
  {
   "id": "fis-adu-08",
   "integral": "Un objeto sale horizontalmente a 3.0 m/s desde 5.00 m de altura. ¿Dónde impacta?",
   "clasif": "parabolico",
   "explicacion_corta": "v₀ horizontal: a_x = 0, a_y = −g; se pide el alcance del proyectil."
  },
  {
   "id": "fis-adu-09",
   "integral": "La cápsula reduce su velocidad relativa de 25 m/s a 0 en 62.5 m. ¿Aceleración?",
   "clasif": "cinematica",
   "explicacion_corta": "v² = v₀² + 2aΔx: pura cinemática aun en contexto de propulsión."
  },
  {
   "id": "fis-adu-10",
   "integral": "Un vehículo de rescate debe interceptar a un astronauta que deriva lateralmente. ¿Rumbo?",
   "clasif": "relativa",
   "explicacion_corta": "Impone alinear la velocidad relativa con la línea de visión."
  },
  {
   "id": "fis-adu-11",
   "integral": "Una caja de 500 kg se desliza por una rampa de 20° con μk = 0.30. ¿Aceleración?",
   "clasif": "newton2",
   "explicacion_corta": "Hay fricción y normal: DCL + ΣF = m·a sobre ejes rotados."
  },
  {
   "id": "fis-adu-12",
   "integral": "Una escalera de 5.00 m contra un muro liso con un técnico encima. ¿μ_min para no deslizar?",
   "clasif": "equilibrio",
   "explicacion_corta": "Inmóvil ⇒ ΣF = 0 y Στ = 0: dos condiciones de equilibrio estático."
  },
  {
   "id": "fis-adu-13",
   "integral": "Una cápsula de 2000 kg es izada con a = 1.50 m/s². ¿Tensión del cable?",
   "clasif": "newton2",
   "explicacion_corta": "No es equilibrio: T − mg = m·a."
  },
  {
   "id": "fis-adu-14",
   "integral": "¿Con qué ángulos lanzar a 22.0 m/s para alcanzar un blanco a 35.0 m en nivel?",
   "clasif": "parabolico",
   "explicacion_corta": "R = v₀²sen2θ/g con y₀ = y_final: dos ángulos complementarios."
  },
  {
   "id": "fis-adu-15",
   "integral": "Dos sondas en la misma recta, una con ventaja temporal. ¿Cuándo se encuentran?",
   "clasif": "cinematica",
   "explicacion_corta": "Igualar posiciones en función del tiempo; sin fuerzas identificables."
  },
  {
   "id": "fis-adu-16",
   "integral": "Un travesaño de 8.00 m con un experimento a 2.00 m del apoyo A. ¿Reacciones?",
   "clasif": "equilibrio",
   "explicacion_corta": "Apoyos + peso + reposo ⇒ Στ = 0 y ΣF = 0."
  },
  {
   "id": "fis-adu-17",
   "integral": "Un contenedor de 250 kg es empujado con 750 N sobre piso con μk = 0.20. ¿a?",
   "clasif": "newton2",
   "explicacion_corta": "Fricción cinética identificada + aceleración ⇒ ΣF = ma."
  },
  {
   "id": "fis-adu-18",
   "integral": "Un objeto es eyectado verticalmente a 24.5 m/s desde 19.6 m de altura. ¿t hasta el suelo?",
   "clasif": "cinematica",
   "explicacion_corta": "MRUA vertical puro; también puede verse como parabólico con θ = 90°, pero la vía corta es cinemática."
  },
  {
   "id": "fis-adu-19",
   "integral": "El segmento del Canadarm (4.00 m, 300 N) con payload de 800 N y cable a 35°. ¿Tensión del cable?",
   "clasif": "equilibrio",
   "explicacion_corta": "Elemento rígido en reposo ⇒ equilibrio de torques respecto al pivote."
  },
  {
   "id": "fis-adu-20",
   "integral": "Un vehículo recorre 8.0 km de ida y vuelta con deriva de 4.0 km/h. ¿Rapidez media y velocidad media?",
   "clasif": "relativa",
   "explicacion_corta": "Velocidades en marco móvil + definición de rapidez/velocidad media (armónica vs vectorial)."
  },
  {
   "id": "fis-adu-21",
   "integral": "Un astronauta cruza un pasillo de 120 m a 4.0 m/s con deriva transversal de 2.0 m/s. ¿Deriva final?",
   "clasif": "relativa",
   "explicacion_corta": "El tiempo depende de v_∥; la deriva es v_⊥·t."
  },
  {
   "id": "fis-adu-22",
   "integral": "En el vértice del arco del KC-135, ¿cuál es la aceleración de un objeto lanzado dentro de la cabina?",
   "clasif": "parabolico",
   "explicacion_corta": "En el vértice v_y = 0 pero a_y = −g: sigue siendo balística."
  },
  {
   "id": "fis-adu-23",
   "integral": "Una carga de 1000 kg sobre la plataforma de un transporte que frena a 4.0 m/s², con μs = 0.35. ¿Desliza?",
   "clasif": "newton2",
   "explicacion_corta": "Comparar f_max = μsN con la fuerza requerida m·a_req: fricción estática como desigualdad."
  },
  {
   "id": "fis-adu-24",
   "integral": "Un módulo desciende con paracaídas a velocidad terminal constante. ¿Fuerza neta?",
   "clasif": "equilibrio",
   "explicacion_corta": "v constante ⇒ a = 0 ⇒ ΣF = 0 aunque se esté moviendo (equilibrio dinámico)."
  },
  {
   "id": "fis-adu-25",
   "integral": "Un módulo de carga acelera, luego va a v constante y luego frena hasta detenerse. ¿Distancia total?",
   "clasif": "cinematica",
   "explicacion_corta": "MRUA encadenado por etapas: encadenar velocidades y sumar desplazamientos."
  },
  {
   "id": "fis-adu-26",
   "integral": "Un astronauta en EVA apunta su MMU para compensar una deriva de 3.0 m/s disponiendo de 5.0 m/s. ¿Rumbo?",
   "clasif": "relativa",
   "explicacion_corta": "Anular la componente transversal de la velocidad resultante."
  },
  {
   "id": "fis-adu-27",
   "integral": "Dos balizas lanzadas a 30° y 60° con la misma v₀. ¿Cuál llega más lejos?",
   "clasif": "parabolico",
   "explicacion_corta": "Ángulos complementarios: mismo alcance, distinto tiempo y altura."
  },
  {
   "id": "fis-adu-28",
   "integral": "Un astronauta de 80 kg en caída libre orbital. ¿Cuánto vale su peso gravitatorio a 400 km?",
   "clasif": "newton2",
   "explicacion_corta": "El peso es mg' con g' = g(R/(R+h))² ≈ 8.69 m/s² ⇒ ≈ 695 N: no es cero."
  },
  {
   "id": "fis-adu-29",
   "integral": "Dos eslingas a 25° y 40° de la vertical sostienen 900 kg en reposo. ¿Tensiones?",
   "clasif": "equilibrio",
   "explicacion_corta": "ΣF_x = 0 y ΣF_y = 0 con dos incógnitas: equilibrio de punto material."
  },
  {
   "id": "fis-adu-30",
   "integral": "Se empuja un contenedor de 60.0 kg con 250 N a 30° bajo la horizontal, μk = 0.25. ¿a?",
   "clasif": "newton2",
   "explicacion_corta": "DCL con fuerza oblicua ⇒ N ≠ mg ⇒ ΣF = ma en ambos ejes."
  },
  {
   "id": "fis-adu-31",
   "integral": "Un módulo lunar baja 100 m a velocidad constante frenado por su motor y se pide el trabajo del retro-empuje.",
   "clasif": "energia",
   "explicacion_corta": "Se pide W = F·d·cosθ y ΔK = 0 ⇒ W_retro = −W_peso. No es cinemática: la incógnita es un trabajo."
  },
  {
   "id": "fis-adu-32",
   "integral": "Una caja de 40 kg entra a 4 m/s a un tramo con μ_k conocido y se pregunta a qué distancia se detiene.",
   "clasif": "energia",
   "explicacion_corta": "La relación v₀–distancia con fricción es 0 = ½mv₀² − f·d: teorema trabajo–energía (o a = −μg + cinemática, pero la vía natural es energética)."
  },
  {
   "id": "fis-adu-33",
   "integral": "Un paquete parte del reposo por una rampa lisa de altura h y se pide su rapidez al pie.",
   "clasif": "energia",
   "explicacion_corta": "Conservación de K + U sin fricción: v = √(2gh). El dato clave es el desnivel, no la pendiente ni el tiempo."
  },
  {
   "id": "fis-adu-34",
   "integral": "Un resorte de constante k comprimido x lanza horizontalmente un carro; se pide la rapidez al soltarse.",
   "clasif": "energia",
   "explicacion_corta": "U_e = ½kx² se convierte en K: ½kx² = ½mv². No hay fuerza neta constante ni se pide tiempo."
  },
  {
   "id": "fis-adu-35",
   "integral": "Se pide la fuerza neta constante que frena un móvil de masa m desde v₀ hasta el reposo en una distancia d.",
   "clasif": "energia",
   "explicacion_corta": "W = ΔK ⇒ F·d = −½mv₀² ⇒ F = −mv₀²/(2d). Ec. de Newton y energía son equivalentes, pero el dato es el trabajo."
  },
  {
   "id": "fis-adu-36",
   "integral": "Un motor iza 500 kg a velocidad constante de 2 m/s y se pide la potencia que desarrolla.",
   "clasif": "energia",
   "explicacion_corta": "P = F·v = m g v = 500(9.8)(2) = 9800 W. La potencia es una magnitud de la familia trabajo–energía (J/s)."
  },
  {
   "id": "fis-adu-37",
   "integral": "Un trineo de pruebas pierde contacto con la pista y sube una altura máxima; se pide esa altura a partir de la rapidez inicial.",
   "clasif": "energia",
   "explicacion_corta": "½mv² = mgh ⇒ h = v²/(2g). Inter cambio K→U puro."
  },
  {
   "id": "fis-adu-38",
   "integral": "Un amortiguador dispara una sonda sobre el regolito lunar con fricción conocida; se pide v tras cierta distancia.",
   "clasif": "energia",
   "explicacion_corta": "½kx² − μ m g_L d = ½mv². La fricción usa g_L, no 9.8 (E-GRAV)."
  },
  {
   "id": "fis-adu-39",
   "integral": "Dos naves se acoplan y quedan unidas; se pide la velocidad común del conjunto.",
   "clasif": "colision",
   "explicacion_corta": "«Quedan unidas» ⇒ perfectamente inelástico: v' = (m₁v₁+m₂v₂)/(m₁+m₂)."
  },
  {
   "id": "fis-adu-40",
   "integral": "Un propulsor entrega 200 N durante 4.0 s a una sonda en reposo y se pide el cambio de velocidad.",
   "clasif": "colision",
   "explicacion_corta": "J = F̄Δt = Δp ⇒ Δv = FΔt/m. Dato tiempo, incógnita velocidad sin distancia ⇒ impulso–momento."
  },
  {
   "id": "fis-adu-41",
   "integral": "Dos carros chocan elásticamente en un riel y se piden ambas velocidades finales.",
   "clasif": "colision",
   "explicacion_corta": "Dos incógnitas ⇒ Σp = cte y ΣK = cte (o la ecuación de velocidad relativa)."
  },
  {
   "id": "fis-adu-42",
   "integral": "Se conocen las velocidades de aproximación y e = 0.60; se piden las velocidades de separación.",
   "clasif": "colision",
   "explicacion_corta": "Combinar Σp con v₂' − v₁' = e(v₁ − v₂): la restitución es la segunda ecuación del choque."
  },
  {
   "id": "fis-adu-43",
   "integral": "Un satélite se fragmenta en dos trozos y, conocida la velocidad de uno, se pide la del otro.",
   "clasif": "colision",
   "explicacion_corta": "Explosión: Σp se conserva (fuerzas internas), ΣK no ⇒ p₁' + p₂' = 0 si parte del reposo."
  },
  {
   "id": "fis-adu-44",
   "integral": "En EVA un astronauta empuja a otro inicialmente en reposo y se piden ambas velocidades de separación.",
   "clasif": "colision",
   "explicacion_corta": "Sistema aislado con p_i = 0 ⇒ m₁v₁' + m₂v₂' = 0, sentidos opuestos."
  },
  {
   "id": "fis-adu-45",
   "integral": "Un micrometeorito se incrusta en un casco y se pide la velocidad del conjunto después del impacto.",
   "clasif": "colision",
   "explicacion_corta": "Incrustarse = perfectamente inelástico con masa final m_casco + m_proyectil."
  },
  {
   "id": "fis-adu-46",
   "integral": "Dos satélites con velocidades perpendiculares chocan y quedan enlazados; se pide el vector velocidad final.",
   "clasif": "colision",
   "explicacion_corta": "Σp por componentes en 2D; el módulo solo sale de |v'| = √(v'x² + v'y²)."
  }
 ],
 "flashcards": [
  {
   "frente": "MRUA: velocidad",
   "dorso": "v = v₀ + a·t",
   "tema": "mrua",
   "err": "E-SIGNG"
  },
  {
   "frente": "MRUA: posición",
   "dorso": "Δx = v₀t + ½at²  (mismo sentido positivo de a)",
   "tema": "mrua",
   "err": "E-SIGNG"
  },
  {
   "frente": "MRUA: sin tiempo",
   "dorso": "v² = v₀² + 2aΔx",
   "tema": "mrua",
   "err": "E-CLASIF"
  },
  {
   "frente": "Caída libre (eje +arriba)",
   "dorso": "y = y₀ + v₀t − ½gt²  con g = 9.8 (Tierra) o 1.62 (Luna)",
   "tema": "mrua",
   "err": "E-GRAV"
  },
  {
   "frente": "t de caída desde reposo",
   "dorso": "t = √(2h/g); v = √(2gh)",
   "tema": "mrua",
   "err": "E-GRAV"
  },
  {
   "frente": "Conversión de velocidad",
   "dorso": "m/s → km/h: ×3.6; km/h → m/s: ÷3.6",
   "tema": "mrua",
   "err": "E-UNID"
  },
  {
   "frente": "Regla de frenado",
   "dorso": "d_frenado ∝ v²: duplicar la velocidad cuadruplica la distancia",
   "tema": "mrua",
   "err": "E-CLASIF"
  },
  {
   "frente": "Encadenar etapas",
   "dorso": "v_final de una etapa = v_inicial de la siguiente; Δx y t se suman",
   "tema": "mrua",
   "err": "E-CLASIF"
  },
  {
   "frente": "Proyectil: ejes",
   "dorso": "a_x = 0 (v_x = v₀cosθ constante); a_y = −g",
   "tema": "parabolico",
   "err": "E-PARA"
  },
  {
   "frente": "Proyectil: ecuaciones",
   "dorso": "x = v₀cosθ·t; y = y₀ + v₀senθ·t − ½gt²",
   "tema": "parabolico",
   "err": "E-PARA"
  },
  {
   "frente": "Proyectil a nivel",
   "dorso": "T = 2v₀senθ/g; R = v₀²sen2θ/g; H = (v₀senθ)²/2g",
   "tema": "parabolico",
   "err": "E-PARA"
  },
  {
   "frente": "Vértice de la parábola",
   "dorso": "v_y = 0 pero v = v₀x ≠ 0; a = g",
   "tema": "parabolico",
   "err": "E-PARA"
  },
  {
   "frente": "Ángulos complementarios",
   "dorso": "θ y 90°−θ: mismo alcance, distinto T y distinta H",
   "tema": "parabolico",
   "err": "E-PARA"
  },
  {
   "frente": "Velocidad relativa",
   "dorso": "v_AB = v_A − v_B (por componentes); |v| = √(v_x²+v_y²)",
   "tema": "relativa",
   "err": "E-REL"
  },
  {
   "frente": "Cruce con deriva",
   "dorso": "t = d/v_∥ (solo la componente paralela); deriva = v_⊥·t",
   "tema": "relativa",
   "err": "E-REL"
  },
  {
   "frente": "Rapidez vs velocidad media",
   "dorso": "Rapidez = distancia/t (armónica); Velocidad = desplazamiento/t (vector)",
   "tema": "relativa",
   "err": "E-VMED"
  },
  {
   "frente": "Equilibrio",
   "dorso": "ΣF_x = 0, ΣF_y = 0, Στ = 0 respecto a CUALQUIER eje",
   "tema": "equilibrio",
   "err": "E-ESTAT"
  },
  {
   "frente": "Torque",
   "dorso": "τ = F·b, b = distancia perpendicular; si el eje pasa por la fuerza ⇒ τ = 0",
   "tema": "equilibrio",
   "err": "E-TORQ"
  },
  {
   "frente": "2ª ley de Newton",
   "dorso": "ΣF = m·a; izado T = m(g+a); descenso frenado T = m(g−a)",
   "tema": "dcl_newton",
   "err": "E-ESTAT"
  },
  {
   "frente": "Normal y fricción",
   "dorso": "N = mg SOLO sin otras fuerzas verticales; f_s ≤ μsN, f_k = μkN",
   "tema": "dcl_newton",
   "err": "E-NORM"
  },
  {
   "frente": "Trabajo de una fuerza constante",
   "dorso": "W = F·d·cosθ, con θ el ángulo entre F y el DESPLAZAMIENTO. F ⊥ d ⇒ W = 0. Unidades: 1 J = 1 N·m.",
   "tema": "trabajo_energia",
   "err": "E-ENERG"
  },
  {
   "frente": "Teorema trabajo–energía",
   "dorso": "W_neto = ΔK = ½mv₁² − ½mv₀². SIEMPRE el trabajo neto de todas las fuerzas, nunca el de una sola.",
   "tema": "trabajo_energia",
   "err": "E-ENERG"
  },
  {
   "frente": "Energía con fuerzas no conservativas",
   "dorso": "K₀ + U₀ + W_nc = K₁ + U₁, con W_nc = −f·d para fricción. «Conservación» pura solo si W_nc = 0.",
   "tema": "trabajo_energia",
   "err": "E-CONSERV"
  },
  {
   "frente": "Energías potenciales",
   "dorso": "U_g = m·g·h (g del lugar: 9.8 Tierra, 1.62 Luna) y U_e = ½·k·x² (x desde la posición natural).",
   "tema": "trabajo_energia",
   "err": "E-GRAV"
  },
  {
   "frente": "Frenado por fricción y potencia",
   "dorso": "d = v₀²/(2μ_k g) — independiente de la masa. P = W/t = F·v (en W = J/s).",
   "tema": "trabajo_energia",
   "err": "E-CONSERV"
  },
  {
   "frente": "Cantidad de movimiento e impulso",
   "dorso": "p = m·v (VECTOR) y J = F̄·Δt = Δp. Dato «tiempo» ⇒ impulso; dato «distancia» ⇒ energía.",
   "tema": "colisiones",
   "err": "E-CANTMOV"
  },
  {
   "frente": "Choque perfectamente inelástico",
   "dorso": "v' = (m₁v₁ + m₂v₂)/(m₁+m₂); masa final = suma; K SIEMPRE se reduce (e = 0).",
   "tema": "colisiones",
   "err": "E-PERDIDA"
  },
  {
   "frente": "Choque elástico 1D",
   "dorso": "v₁' = [(m₁−m₂)v₁ + 2m₂v₂]/(m₁+m₂), v₂' = [(m₂−m₁)v₂ + 2m₁v₁]/(m₁+m₂). Controles: Σp y |v_rel|.",
   "tema": "colisiones",
   "err": "E-PERDIDA"
  },
  {
   "frente": "Coeficiente de restitución",
   "dorso": "e = (v₂'−v₁')/(v₁−v₂), 0 ≤ e ≤ 1. e = 1 elástico; e = 0 quedan pegados; 0<e<1 inelástico.",
   "tema": "colisiones",
   "err": "E-PERDIDA"
  },
  {
   "frente": "¿Qué se conserva en un choque aislado?",
   "dorso": "Σp SIEMPRE. ΣK solo si e = 1. En inelásticos, ΔK = K_f − K_i ≤ 0 va a deformación y calor.",
   "tema": "colisiones",
   "err": "E-PERDIDA"
  }
 ],
 "protocolo": {
  "bloques": [
   {
    "dia": "mié 09-dic",
    "hora": "19:30-20:10",
    "accion": "M1 MRUA: briefing + F1/F2 + flashcards 1-8",
    "porque": "Anclar el procedimiento (eje→signo→ecuación sin la desconocida) antes que los números",
    "seccion": "M1 · F1-F2 + E1-E2"
   },
   {
    "dia": "mié 09-dic",
    "hora": "20:20-21:00",
    "accion": "M1 E3-E6 + Inspector M1 (2 plantados)",
    "porque": "Los ítems 🔴 (raíz no simétrica, ventaja temporal) deciden puntaje",
    "seccion": "M1 · E3-E6 + Inspector"
   },
   {
    "dia": "mié 09-dic",
    "hora": "21:10-21:45",
    "accion": "M2 parabólico: F1/F2 + descomposición a mano en 3 ítems",
    "porque": "cos/sen es el prerrequisito de todo el bloque (E-ANG, E-PARA)",
    "seccion": "M2 · F1-F2 + E1-E2"
   },
   {
    "dia": "jue 10-dic",
    "hora": "19:30-20:15",
    "accion": "M2 E3-E6 + Feynman «por qué el vértice no tiene v = 0»",
    "porque": "Explicar sin fórmulas consolida el modelo de independencia de ejes",
    "seccion": "M2 · E3-E6 + Feynman"
   },
   {
    "dia": "jue 10-dic",
    "hora": "20:25-21:05",
    "accion": "M3 relativa: F1/F2 + E1-E4 (triángulo dibujado SIEMPRE)",
    "porque": "El triángulo de vectores evita E-REL y E-VMED",
    "seccion": "M3 · F1-F2 + E1-E4"
   },
   {
    "dia": "jue 10-dic",
    "hora": "21:15-21:45",
    "accion": "Repaso +1 día M1: 6 ítems intercalados + Aduanero 1-10",
    "porque": "Primera repetición a 24 h: la curva del olvido baja más rápida ahí",
    "seccion": "R(+1) M1 · Aduanero"
   },
   {
    "dia": "vie 11-dic",
    "hora": "19:30-20:15",
    "accion": "M3 E5-E6 + Inspector M3",
    "porque": "Cierre del bloque de vectores antes de abrir estática",
    "seccion": "M3 · E5-E6 + Inspector"
   },
   {
    "dia": "vie 11-dic",
    "hora": "20:25-21:05",
    "accion": "M4 equilibrio: F1/F2 + E1-E4 (DCL + eje elegido)",
    "porque": "El eje de torques que elimina incógnitas es la habilidad calificable",
    "seccion": "M4 · F1-F2 + E1-E4"
   },
   {
    "dia": "vie 11-dic",
    "hora": "21:15-21:45",
    "accion": "Repaso +1 día M2 + Aduanero 11-20",
    "porque": "Espaciado corto del bloque recién cubierto",
    "seccion": "R(+1) M2 · Aduanero"
   },
   {
    "dia": "sáb 12-dic",
    "hora": "10:00-10:45",
    "accion": "M4 E5-E6 (escalera y eslingas asimétricas) + 2 plantados",
    "porque": "Los 🔴 de estática tienen la mayor tasa de error del temario",
    "seccion": "M4 · E5-E6 + Inspector"
   },
   {
    "dia": "sáb 12-dic",
    "hora": "11:00-11:45",
    "accion": "M5 DCL/2ª ley: F1/F2 + E1-E4",
    "porque": "El DCL correcto es prerrequisito de energía y colisiones",
    "seccion": "M5 · F1-F2 + E1-E4"
   },
   {
    "dia": "sáb 12-dic",
    "hora": "12:00-12:30",
    "accion": "Aduanero 21-30 (repaso de leyes M1-M5)",
    "porque": "El aduanero entrena el reconocimiento de LEY, la habilidad más rentable",
    "seccion": "Aduanero"
   },
   {
    "dia": "sáb 12-dic",
    "hora": "17:00-17:45",
    "accion": "M5 E5-E6 (N ≠ mg y fuerza G) + Feynman de ingravidez",
    "porque": "El contraste peso/peso aparente es el concepto más preguntado",
    "seccion": "M5 · E5-E6 + Feynman"
   },
   {
    "dia": "sáb 12-dic",
    "hora": "18:00-18:30",
    "accion": "Repaso +3 días M1 y +2 días M2 (set intercalado 8 ítems)",
    "porque": "Segunda repetición espaciada, intercalada entre leyes",
    "seccion": "R(+3) M1 · R(+2) M2"
   },
   {
    "dia": "dom 13-dic",
    "hora": "10:00-10:45",
    "accion": "M6 Trabajo-Energía: F1/F2/F3 + E1-E2",
    "porque": "Clasificar fuerzas en conservativas / no conservativas es el 80 % del bloque",
    "seccion": "M6 · F1-F3 + E1-E2"
   },
   {
    "dia": "dom 13-dic",
    "hora": "11:00-11:45",
    "accion": "M6 E3-E4 (frenado con fricción, rampa lisa)",
    "porque": "Son los dos patrones energéticos que casi seguro aparecen",
    "seccion": "M6 · E3-E4"
   },
   {
    "dia": "dom 13-dic",
    "hora": "12:00-12:40",
    "accion": "M6 E5-E6 (resorte lunar, rampa con fricción) + 2 plantados de energía",
    "porque": "Los 🔴 combinan dos fuentes de energía + fricción",
    "seccion": "M6 · E5-E6 + Inspector"
   },
   {
    "dia": "dom 13-dic",
    "hora": "17:00-17:45",
    "accion": "M7 Colisiones: F1/F2/F3 + E1-E2",
    "porque": "La palabra clave (pegados / elástico / e) define todo el método",
    "seccion": "M7 · F1-F3 + E1-E2"
   },
   {
    "dia": "dom 13-dic",
    "hora": "18:00-18:40",
    "accion": "M7 E3-E4 (elástico 1D y e = 0.5)",
    "porque": "La restitución exige dos ecuaciones con manejo de signos",
    "seccion": "M7 · E3-E4"
   },
   {
    "dia": "lun 14-dic",
    "hora": "19:30-20:20",
    "accion": "M7 E5-E6 (choque 2D y comparativa e = 0 / 0.4 / 1) + 2 plantados",
    "porque": "Los 🔴 de choque 2D castigan el error vectorial (E-CANTMOV)",
    "seccion": "M7 · E5-E6 + Inspector"
   },
   {
    "dia": "lun 14-dic",
    "hora": "20:30-21:10",
    "accion": "Repaso +1 día M6 y M7 (8 ítems)",
    "porque": "Primera repetición de los bloques nuevos",
    "seccion": "R(+1) M6-M7"
   },
   {
    "dia": "lun 14-dic",
    "hora": "21:20-21:50",
    "accion": "Set intercalado global: 1 ítem por misión M1-M7",
    "porque": "El intercalado es lo que más transfiere al examen",
    "seccion": "Set global 7 ítems"
   },
   {
    "dia": "mar 15-dic",
    "hora": "19:30-20:20",
    "accion": "Simulacro cronometrado: 7 ítems (uno por misión), 10 min/ítem",
    "porque": "Ensayar el ritmo real: ~70 min de solución",
    "seccion": "Simulacro"
   },
   {
    "dia": "mar 15-dic",
    "hora": "20:30-21:10",
    "accion": "Corrección del simulacro + Ficha de errores (códigos dominantes)",
    "porque": "Las últimas 48 h se invierten en TUS errores, no en contenido nuevo",
    "seccion": "Ficha de errores"
   },
   {
    "dia": "mar 15-dic",
    "hora": "21:20-21:50",
    "accion": "Aduanero completo 1-46 (falladas) + mapa de decisión de LEY (7 leyes)",
    "porque": "Automatizar «¿qué ley aplico?» evita el bloqueo frente al enunciado",
    "seccion": "Aduanero + mapa"
   },
   {
    "dia": "mié 16-dic",
    "hora": "19:30-20:15",
    "accion": "Repaso diferido M1-M3 (bloques antiguos)",
    "porque": "Son los que más se han degradado desde el 09-12",
    "seccion": "R M1-M3"
   },
   {
    "dia": "mié 16-dic",
    "hora": "20:25-21:10",
    "accion": "Repaso M4-M5 + flashcards 1-20",
    "porque": "Estática y DCL alimentan también los bloques 6 y 7",
    "seccion": "R M4-M5 + FC"
   },
   {
    "dia": "mié 16-dic",
    "hora": "21:20-21:50",
    "accion": "Repaso M6-M7 + flashcards 21-30",
    "porque": "Los bloques nuevos aún frescos: repaso rápido y confiado",
    "seccion": "R M6-M7 + FC"
   },
   {
    "dia": "jue 17-dic",
    "hora": "09:00-09:40",
    "accion": "Repaso de 8 días: M1 MRUA (estudiado el mié 09-dic)",
    "porque": "+8 días es la repetición de largo plazo: consolida en memoria estable",
    "seccion": "R(+8) M1"
   },
   {
    "dia": "jue 17-dic",
    "hora": "10:00-10:40",
    "accion": "Repaso M2 parabólico y M3 relativa",
    "porque": "Segunda pasada del día del examen, ligera",
    "seccion": "R M2-M3"
   },
   {
    "dia": "jue 17-dic",
    "hora": "11:00-11:30",
    "accion": "Repaso M4 equilibrio y M5 DCL/2ª ley",
    "porque": "Tercera pasada ligera",
    "seccion": "R M4-M5"
   },
   {
    "dia": "jue 17-dic",
    "hora": "16:00-16:40",
    "accion": "Repaso M6 energía y M7 colisiones + flashcards falladas",
    "porque": "Los bloques más recientes pasan rápido; guardar energía",
    "seccion": "R M6-M7 + FC"
   },
   {
    "dia": "jue 17-dic",
    "hora": "17:30-18:10",
    "accion": "Flashcards falladas + mapa de decisión de LEY (cinemática/parabólico/relativa/equilibrio/2ª ley/energía/colisión)",
    "porque": "H-2:00: solo recuperación activa, nada de lectura pasiva",
    "seccion": "H-2:00 · FC + mapa"
   },
   {
    "dia": "jue 17-dic",
    "hora": "18:10-18:40",
    "accion": "Error log: reintentar los 3 códigos dominantes de tu Ficha",
    "porque": "H-1:20: ataca exactamente tus fallos recurrentes",
    "seccion": "H-1:20 · Error log"
   },
   {
    "dia": "jue 17-dic",
    "hora": "18:40-19:30",
    "accion": "3 planteamientos sin resolver + relectura de recuadros + logística (calculadora en DEG)",
    "porque": "H-0:50 → H: calma y protocolo; el examen es a las 19:30",
    "seccion": "H-0:50 → H"
   }
  ],
  "pre_prueba": [
   "Lápices, goma, regla, calculadora en grados (DEG), agua y carnet listos antes de las 17:30 del jueves 17-dic",
   "Verifica que la calculadora esté en DEG: el error de radianes arruina un bloque entero",
   "Examen: jueves 17-dic-2026, 19:30 — llega 20 minutos antes",
   "Primera pasada: resuelve lo que reconoces al leer (aduanero mental); deja los 🔴 para la segunda vuelta",
   "En cada problema escribe el DIAGRAMA y la LEY antes que los números: eso gana puntaje de método",
   "Controles antes de entregar: unidades, signos de p, K_f ≤ K_i en choques, g del planeta, cosθ en W = F·d·cosθ"
  ]
 }
};
