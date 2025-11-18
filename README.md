# autismo-familia-inclusiva

Repositorio educativo abierto sobre autismo, familia e inclusión en Chile.  
Incluye:

- Resumen de **marco legal** actualizado (Ley 21.545, Ley 20.422 y orientaciones en educación y salud).
- Material base para **familias, escuelas, salud, instituciones, agrupaciones y estudiantes**.
- Plantillas llenas con ejemplos para integrar **recursos 3D · AR · VR** (XR) relacionados con entornos inclusivos.
- Controles de accesibilidad: tema oscuro/claro, tamaño de letra, narrador (TTS), búsqueda en la página y modo calmo.
- **Selector de idioma con menú** (ES / EN / PT / FR / Mapudungun) usando sistema `data-i18n` con _fallback_ al español.
- Nueva sección para **agrupaciones de apoyo en Ñuble y Chile**, pensada para visibilizar redes de familias y organizaciones.
- Barra de navegación principal **debajo del hero** que queda fija arriba al hacer scroll (botones Inicio, Familias, Educación, Salud, etc.).

> Versión generada automáticamente: 2025-11-18

## Estructura principal

- `index.html`: portada con explicación general, tarjetas por público objetivo, barra de navegación fija y sección de agrupaciones.
- `sections/`
  - `familias.html`: orientaciones y plantillas base para familias.
  - `educacion.html`: ideas para aulas, PIE, planes de manejo y co-docencia.
  - `salud.html`: síntesis de puntos clave desde protocolos de salud.
  - `instituciones.html`: ideas para protocolos internos y señalética accesible.
  - `estudiantes.html`: recursos para formación en carreras (educación, salud, trabajo social, informática, etc.).
  - `recursos-3d-ar-vr.html`: ejemplos de visores 3D, AR y VR.
- `legal/index.html`: resumen comentado y enlace a documentos oficiales (MINSAL, Mineduc, SENADIS, BCN, etc.).
- `assets/css/style.css`: estilos en tema oscuro y claro, con acento #00bfa5, microinteracciones en tarjetas y barra de navegación sticky.
- `assets/js/main.js`: controles inclusivos, narrador, buscador y selector de idiomas con menú flotante.
- `assets/models/`: carpeta para tus modelos `.glb` (por ejemplo `aula_inclusiva.glb`, `senal_autismo.glb`).
- `templates/`: plantillas de carta de ajustes razonables y plan de manejo individual.

## Cómo usar este repositorio

1. Crea un repositorio GitHub llamado, por ejemplo, **`autismo-familia-inclusiva`**.
2. Sube la carpeta completa de este proyecto.
3. Activa GitHub Pages apuntando a la rama principal (`main`) y carpeta raíz (`/`).  
4. Reemplaza o agrega modelos `.glb` en `assets/models`.
5. Edita los textos de las secciones y completa la sección de agrupaciones con organizaciones reales de Ñuble y de otras regiones.

## Importante

- Este sitio **no reemplaza asesoría legal, médica ni diagnóstica**.  
- Su finalidad es **informativa y educativa**, acercando la normativa y buenas prácticas a las familias y comunidades.

## Licencia y créditos

Puedes adaptar este repositorio para tu liceo, municipio o institución, manteniendo una referencia a este proyecto
y a las fuentes legales oficiales. Para las traducciones a francés y mapudungun se recomienda revisarlas junto a hablantes
competentes para su uso en contextos formales.
