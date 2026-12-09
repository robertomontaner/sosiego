# Sosiego

Sonido adaptativo para **concentrarte, calmar la ansiedad y dormir**. Libre, gratis, sin cuenta, sin rastreo y sin suscripción.

Todo el sonido se **genera en tu dispositivo** con la Web Audio API: no hay servidor, no hay archivos de audio y funciona sin conexión una vez cargado. Es un único `index.html` (más un manifest y un service worker para instalarlo como app).

> ⚠️ **Sosiego no es un producto sanitario ni un tratamiento.** No cura el TDAH ni la ansiedad. Es una herramienta de apoyo. Si tu malestar es importante, consulta con un profesional.

## Qué hace

Al pulsar **Empezar** se abre un único panel, con lo último que usaste ya marcado:

- **Para qué**: Enfoque (trabajar, crear o leer), Calma (relajarte o respirar) o Dormir. Decide el tipo de sonido.
- **Tu energía ahora**: acelerado, disperso, apagado o bien. Regula cuánto estimula el sonido (más lento y con menos notas si te sobra energía; más rápido y brillante si te falta).
- **Sonido**: cálido, cristal, naturaleza, electrónico o «Sorpréndeme». Es cuestión de gusto.
- **Enfoque profundo (beta)**: añade un colchón sostenido, quita la melodía y hace pasar también el ruido de fondo por la modulación. Medido en la salida, la modulación total a 16 Hz pasa de un índice de ≈0,21 a ≈0,42 con el mismo volumen. El colchón cambia de una pista a otra (intervalos, timbre y brillo) y es fijo dentro de cada pista.
- **Relevo cada 20 minutos**: en Enfoque, Sosiego pasa con un fundido lento a otra pista del mismo tipo (se puede desactivar en Ajustes).

- **Instrumentos grabados (beta)**: piano, arpa, marimba, glockenspiel y cuerdas reales en lugar de sintetizadores (29 muestras, 0,7 MB). El motor generativo es el mismo, así que la variedad se mantiene. La modulación y los niveles medidos son equivalentes a los de la síntesis.

La intensidad de la modulación se ajusta con el deslizador «Efecto», que se recuerda.

**Nivel de salida**: subió unos 5 dB respecto a las primeras versiones, con un limitador que solo actúa en picos (medido: no toca la modulación).

### Variedad
- Cada pista se **genera al momento** a partir de una semilla: tonalidad, escala, progresión de acordes, tempo, instrumentos, patrón de arpegio, bajo y paisaje natural. Nunca suena igual dos veces y cada una tiene nombre propio. Sosiego recuerda las últimas 8 pistas y evita repetir una parecida (tonalidad, escala, acordes, timbre, patrón).
- La pista **evoluciona por secciones**. En Enfoque los cambios son mínimos y lentos (acordes y brillo, cada 3–5 min) para no distraer: la variedad está entre pistas, no dentro. En Calma y Dormir hay algo más de movimiento.
- **⟳ Otra pista** genera una nueva con las mismas respuestas. **👍 / 👎** ajustan qué tipo de sonido te propone «Sorpréndeme» (se guarda solo en tu dispositivo).

### Efecto
- En Enfoque, la **modulación de amplitud** (16 Hz) se aplica a toda la música, incluida la reverberación, y hay pulso rítmico (arpegio, bajo y, en electrónico, un latido suave).
- **Entrada suave**: la modulación sube durante el primer minuto de la sesión y después se mantiene completa y estable (no baja al final ni al cambiar de pista).
- **Tu ajuste se recuerda**: si mueves «Efecto», Sosiego guarda esa proporción para las siguientes pistas y sesiones.
- **Sin recortes ocultos**: la intensidad que eliges es la que suena, a cualquier hora.
- **Movimiento espacial**: el sonido gira lentamente a tu alrededor (muy leve en Enfoque).
- **Calma**: guía de respiración 4–6 (inhala 4 s, exhala 6 s); al meditar, respiración cuadrada 4–4–4–4.

### Sonido mejorado (beta)
Opción en *Ajustes del sonido*, desactivada por defecto: pads con barrido de filtro y estéreo, piano eléctrico FM con «púa» metálica, campanas con parciales inarmónicos, EQ más cálida (+1,5 dB graves, −3 dB agudos), reverberación con primeras reflexiones y ambientes con más detalle. **La modulación no cambia.** La versión sin estos cambios está guardada en la rama `estable-2026-11-25`.

### Sesión
- **Pomodoro 25/5**: 25 min de enfoque y 5 de descanso con sonido de calma, avisos con campanas, en bucle.
- Duraciones fijas con fundido final, o sin límite. Campo opcional para escribir en qué te vas a centrar.
- **Pulso cardiaco (opcional)**: entrada manual, por toques o pulsómetro Bluetooth. En Calma y Dormir el tempo lo sigue y lo baja poco a poco.

### Ambientes
Escenas realistas generadas por código en la GPU (WebGL, sin vídeos): **Planetario** (Tierra con texturas reales, Saturno y el Sol), **Nubes** (el cielo sigue la hora del día), **Bosque** con niebla y rayos de sol, **Bajo el agua**, **Coche bajo la lluvia**, **Cabaña** con chimenea, **Fogata** y **Tren**. Hay una versión ligera dibujada en 2D (opción «Gráficos realistas») y el diseño **Clásico · origen** (también en la rama `clasico-origen`). Cada ambiente tiene su propio sonido generado por la app (lluvia, fuego, agua, viento con pájaros, tren), opcional y con volumen aparte.

**Vídeos:** Planetario, Fogata, Cabaña, Tren, Bosque y Coche bajo la lluvia usan bucles de vídeo (`assets/video/`, 720p, ~5,5 MB en total) generados por el autor con Grok Imagine (xAI) y convertidos en bucles sin corte. Si no cargan (sin conexión o con «Gráficos realistas» desactivado), se usa la escena por código.

**Créditos de sonido:** las muestras de `assets/samples/` proceden de [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE) (CC0), grabada por Sam Gossner y Simon Dalzell para Versilian Studios; el piano vertical es de Simon Dalzell (Ivy Audio). Están recortadas, normalizadas y convertidas a MP3.

**Créditos de imagen:** las texturas de la Tierra (`assets/earth.jpg`, `assets/earth_maps.jpg`, `assets/moon.jpg`: superficie, nubes, luces nocturnas, océanos y Luna) proceden de los ejemplos de [three.js](https://github.com/mrdoob/three.js) (licencia MIT) y están basadas en imágenes *Blue Marble* de la NASA (dominio público).

## Auditoría de diciembre de 2026

Revisión completa del código frente a la evidencia, con medición de la salida de audio en un navegador automatizado (la versión anterior está en la rama `estable-2026-12-09`).

- **Medido**: la modulación sale a 16 Hz exactos y con la profundidad prevista (índice 0,434 medido frente a 0,439 teórico con intensidad alta, solo música). El compresor final apenas actúa (≈0,2 dB), así que no aplana la modulación. Con ruido de fondo, la profundidad total baja en torno a un 20 %, porque el ruido no se modula.
- **Corregido**: se quitó la reducción automática del 15 % de la modulación y del tempo a ciertas horas, y la bajada del efecto en los dos últimos minutos y tras cada cambio de pista; no tenían respaldo y restaban efecto.
- **Ajustado a la evidencia**: la intensidad recomendada es «media» (en Woods et al. la profundidad no cambió los resultados; «suave» se recomienda por comodidad si estás ansioso o abrumado); el ruido baja cuando dices que estás bien (en Nigg et al. el ruido empeora algo el rendimiento sin dificultades de atención).
- **Diferencias conocidas con el estudio**: allí la modulación iba sincronizada con el compás y limitada a una banda (200 Hz–1 kHz); aquí es independiente del ritmo y de banda completa, a propósito (ver nota de patentes). Es una adaptación, no una réplica.
- **Interfaz**: pantalla de inicio con un único botón y arranque rápido «como la última vez», tiempo restante siempre visible, iconos propios, deslizadores coherentes, foco de teclado visible, diálogos accesibles, barra espaciadora para pausar, respeto de «reducir movimiento» y pantalla atenuada con fundido largo al dormir.

## Lo que dice la ciencia (y lo que no)

- **Modulación de amplitud en música**: Woods et al. (2024), *Communications Biology*, doi:10.1038/s42003-024-07026-3. La música con modulaciones rápidas apoyó la atención sostenida y activó redes atencionales, con diferencias según el nivel de dificultad atencional. **Se hizo en colaboración con Brain.fm** y el efecto no apareció igual en todas las condiciones. Prometedor, no concluyente.
- **Ruido blanco/rosa**: Nigg et al. (2024), *JAACAP*, metaanálisis de 13 estudios: beneficio pequeño pero significativo en jóvenes con TDAH (g ≈ 0,25) y ligero empeoramiento en quienes no lo tienen. Mejor a volumen bajo.
- **Ruido marrón**: muy popular, pero casi todo es anecdótico; la evidencia real es sobre blanco/rosa.
- **Binaurales**: revisiones con resultados contradictorios. Desactivados por defecto.
- **Respiración lenta (~6/min)**: técnica habitual de relajación con respaldo moderado.

Sosiego **no reproduce los algoritmos propietarios** de Brain.fm ni de Endel (no tengo acceso a ellos): implementa técnicas publicadas y simples, de forma transparente. Que funcione para ti es algo que solo tú puedes comprobar.

## Usarlo

**En local:** abre `index.html` en Chrome, Edge, Firefox o Safari (o sírvelo con `python3 -m http.server`; el service worker solo se activa por HTTP/HTTPS).

**Publicarlo gratis:** sube la carpeta a GitHub Pages, Cloudflare Pages o Netlify. En el móvil: *Añadir a pantalla de inicio* para instalarlo y usarlo sin conexión.

Consejos: usa auriculares si puedes, volumen bajo (el sonido debe quedar de fondo) y prueba varios días antes de juzgar.

## Limitaciones conocidas

- Con la pantalla bloqueada, iOS puede cortar el audio (hay un truco experimental con `MediaStream`, sin probar en todos los dispositivos).
- Web Bluetooth solo funciona en Chrome/Edge (Android y ordenador); no hay en Safari/iOS. Muchos relojes (p. ej. Apple Watch) no emiten pulso por Bluetooth estándar: usa la entrada manual.
- No se ha medido con usuarios reales. Falta un A/B con una tarea de atención sostenida (tipo SART).

## Ideas para contribuir

- Pulso por **cámara** (fotopletismografía remota) sin sensores.
- Cadencia de **escritura/ratón** como señal de estado.
- Más modos y paisajes sonoros, traducciones (i18n).
- Pruebas A/B de atención sostenida dentro de la app, con datos locales y anónimos.
- Empaquetado nativo (Capacitor/Tauri) para segundo plano fiable en iOS.

## Nota sobre patentes

Brain.fm indica públicamente que su tecnología está patentada. Antes de distribuir a gran escala, conviene que alguien con conocimientos legales revise si la modulación de amplitud tal como se implementa aquí puede entrar en conflicto con alguna patente vigente en tu país. No es asesoramiento legal.

## Nota sobre patentes (ampliada)

Brain.fm (EE. UU.: familia «Noninvasive neural stimulation through audio», p. ej. US 11,205,414 / 11,532,298 / 12,406,651, y US 11,957,467) y Endel (US 11,275,350, US 12,248,289; solicitudes europeas en trámite) tienen patentes en este campo. Sosiego aplica una modulación de amplitud fija sobre toda la música **sin alinearla con el ritmo** y **no ajusta la modulación con sensores**; el pulso cardiaco solo afecta al tempo. Mantén estas dos decisiones de diseño si contribuyes. Esto no es asesoramiento legal: antes de una difusión amplia o de cualquier uso comercial, consulta a un agente de la propiedad industrial.

## Licencia

MIT. Ver `LICENSE`. Sin afiliación con Brain.fm ni Endel.
