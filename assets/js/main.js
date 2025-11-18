(function () {
  const body = document.body;
  const root = document.documentElement;

  const btnTheme = document.getElementById("btn-theme");
  const btnInc = document.getElementById("btn-font-inc");
  const btnDec = document.getElementById("btn-font-dec");
  const btnVoice = document.getElementById("btn-voice");
  const btnCalm = document.getElementById("btn-calm");
  const btnLang = document.getElementById("btn-lang");
  const btnSearch = document.getElementById("btn-search");
  const langMenu = document.getElementById("lang-menu");

  const translations = {
    es: {
      site_title: "Autismo en la Familia – Chile",
      logo_title: "Autismo en la Familia",
      logo_subtitle: "Chile · Inclusión · Derechos · Apoyos",
      nav_home: "🏠 Inicio",
      nav_familias: "👨‍👩‍👧‍👦 Familias",
      nav_educacion: "🏫 Educación",
      nav_salud: "⚕️ Salud",
      nav_instituciones: "🏛️ Instituciones",
      nav_estudiantes: "🎓 Estudiantes",
      nav_agrup: "🤝 Agrupaciones",
      nav_legal: "⚖️ Marco legal",
      nav_xr: "🧠 XR 3D/AR/VR",
      btn_theme: "🌓 Tema",
      btn_font_inc: "A+",
      btn_font_dec: "A−",
      btn_voice: "🗣️ Narrador",
      btn_calm: "🧠 Modo calmo",
      btn_lang: "🌐 Idioma",
      btn_search: "🔍 Buscar",
      hero_title: "Autismo en la Familia – Información clara, sin barreras",
      hero_intro: "Este sitio reúne información legal actualizada de Chile, materiales para familias, escuelas, equipos de salud, instituciones y estudiantes de distintas carreras. Todo con herramientas inclusivas y recursos 3D · AR · VR pensados para comprender el autismo desde la neurodiversidad y el respeto.",
      hero_btn_family: "👨‍👩‍👧‍👦 Soy familia",
      hero_btn_legal: "⚖️ Ver marco legal",
      hero_btn_xr: "🧠 Explorar XR 3D/AR/VR",
      hero_caption: "Vista 3D simbólica de un aula inclusiva. Puedes reemplazar este modelo por uno propio en assets/models/aula_inclusiva.glb.",
      targets_title: "¿Para quién es este sitio?",
      card_family_title: "👨‍👩‍👧‍👦 Familias",
      card_family_body: "Lenguaje simple, pasos concretos y plantillas descargables para acompañar a niños, niñas, jóvenes y personas adultas autistas en el hogar.",
      card_family_link: "Ver herramientas para familias →",
      card_edu_title: "🏫 Educación",
      card_edu_body: "Apoyos para aulas regulares, PIE, equipos directivos y asistentes de la educación: ajustes, ejemplos de planes de manejo y sugerencias de trabajo colaborativo.",
      card_edu_link: "Ver recursos educativos →",
      card_health_title: "⚕️ Salud",
      card_health_body: "Síntesis de protocolos de salud, comunicación con la familia y consideraciones para contextos de atención respetuosa y regulada sensorialmente.",
      card_health_link: "Ver orientaciones en salud →",
      card_inst_title: "🏛️ Instituciones y agrupaciones",
      card_inst_body: "Ideas para protocolos internos, señaléticas amigables, accesibilidad comunicacional y trabajo con organizaciones de la sociedad civil.",
      card_inst_link: "Ver ideas institucionales →",
      card_students_title: "🎓 Estudiantes y carreras",
      card_students_body: "Material para estudiantes de pedagogía, salud, trabajo social, informática y otras carreras interesadas en diseñar apoyos inclusivos.",
      card_students_link: "Ver recursos para formación →",
      card_legal_title: "⚖️ Marco legal actualizado",
      card_legal_body: "Resumen comentado de la Ley TEA 21.545, Ley 20.422, circulares Mineduc y orientaciones MINSAL, con enlaces directos a los documentos oficiales.",
      card_legal_link: "Ir a Marco legal →",
      xr_title: "Recursos 3D · AR · VR para comprender y sensibilizar",
      xr_body: "Los recursos inmersivos pueden apoyar la comprensión del entorno sensorial, la sobrecarga, las ayudas visuales y la organización del espacio.",
      xr_btn_3d: "👁️ 3D",
      xr_btn_ar: "📱 AR",
      xr_btn_vr: "🥽 VR",
      agrup_title: "🤝 Agrupaciones de apoyo en Ñuble y Chile",
      agrup_intro: "Este espacio está pensado para visibilizar agrupaciones, fundaciones y redes de familias vinculadas al autismo, partiendo por la Región de Ñuble y luego ampliando a otras regiones de Chile. Los nombres son ejemplos que puedes adaptar con organizaciones reales de tu territorio.",
      agrup_nuble_title: "🤝 Redes familiares – Ñuble",
      agrup_nuble_body: "Espacio para registrar agrupaciones de familias y organizaciones locales de la Región de Ñuble (por ejemplo, Chillán, San Nicolás, San Carlos, Cobquecura, Quirihue). Se sugiere incluir: nombre, datos de contacto, tipo de apoyo que ofrecen y canales de comunicación.",
      agrup_chile_title: "🇨🇱 Agrupaciones nacionales",
      agrup_chile_body: "Aquí puedes listar fundaciones, corporaciones y redes nacionales que trabajen en autismo y neurodiversidad (por ejemplo, organizaciones con presencia en varias regiones). Se recomienda indicar si entregan apoyo jurídico, psicoeducativo, comunitario o de acompañamiento entre pares.",
      agrup_call_title: "📝 Cómo proponer una agrupación",
      agrup_call_body: "Puedes definir un formulario para que las propias agrupaciones envíen sus datos y autoricen su publicación en este sitio. Así mantendrás la información actualizada y con consentimiento explícito.",
      download_title: "Descargar este repositorio",
      download_body: "Puedes descargar este sitio como carpeta .zip, adaptarlo a tu realidad local, agregar tus propios modelos 3D o fichas y volver a publicarlo en GitHub u otra plataforma educativa.",
      download_note: "Nombre sugerido del repositorio en GitHub: autismo-familia-inclusiva",
      footer_text: "🧩 Autismo en la Familia – Chile · Repositorio educativo abierto. Adáptalo y compártelo respetando la autoría y citando las fuentes legales oficiales.",
      back_link: "← Volver al inicio",

      familias_title: "👨‍👩‍👧‍👦 Herramientas para familias",
      familias_intro: "Material práctico para acompañar a personas autistas en el hogar, con foco en la vida cotidiana, regulaciones sensoriales y comunicación respetuosa.",
      familias_item1: "Guía de primeros pasos tras recibir un diagnóstico o sospecha de autismo.",
      familias_item2: "Checklist de apoyos en el hogar: rutinas visuales, apoyos sensoriales, espacios de calma y anticipación de cambios.",
      familias_item3: "Plantilla de carta para solicitar ajustes razonables en establecimientos educativos y de salud.",
      familias_item4: "Listado base de organizaciones y agrupaciones de apoyo a familias para completar con datos de tu región.",

      educacion_title: "🏫 Recursos para educación",
      educacion_intro: "Orientaciones para aulas regulares, PIE, equipos directivos y asistentes de la educación, basadas en el enfoque de neurodiversidad y en la normativa chilena.",
      educacion_item1: "Ejemplos de ajustes a la enseñanza y evaluación (tiempos, formatos, apoyos visuales).",
      educacion_item2: "Ideas para planes de manejo individual en el marco de la Ley TEA y la Circular 586.",
      educacion_item3: "Sugerencias para co-docencia entre docente de asignatura y profesionales de apoyo (PIE, psicopedagogía, etc.).",
      educacion_item4: "Guía breve para comunicar a todo el curso sobre neurodiversidad respetando la privacidad.",

      salud_title: "⚕️ Orientaciones para salud",
      salud_intro: "Puntos clave desde los protocolos MINSAL para atención integral de personas autistas a lo largo del curso de vida.",
      salud_item1: "Recomendaciones para salas de espera y box de atención con menor sobrecarga sensorial.",
      salud_item2: "Pautas para explicar procedimientos de manera concreta y anticipada, usando apoyos visuales.",
      salud_item3: "Relevancia de escuchar a la persona autista y a su familia respecto de necesidades específicas.",
      salud_item4: "Enlaces a protocolos y guías oficiales disponibles en la sección de Marco legal.",

      instituciones_title: "🏛️ Instituciones, agrupaciones y comunidad",
      instituciones_intro: "Herramientas para municipios, organizaciones comunitarias, agrupaciones de familias y otras instituciones.",
      instituciones_item1: "Ideas para protocolos internos de trato digno y no discriminación hacia personas neurodivergentes.",
      instituciones_item2: "Sugerencias de señalética accesible y comunicación clara en espacios de atención al público.",
      instituciones_item3: "Propuestas de actividades de sensibilización comunitaria y campañas informativas sobre neurodiversidad.",
      instituciones_item4: "Modelo de convenio de colaboración entre establecimiento educacional, municipio y agrupaciones de familias.",

      estudiantes_title: "🎓 Estudiantes y formación profesional",
      estudiantes_intro: "Sugerencias para integrar el tema del autismo, la neurodiversidad y el diseño universal en la formación inicial y continua.",
      estudiantes_item1: "Preguntas guía para trabajos de investigación y proyectos de innovación inclusiva.",
      estudiantes_item2: "Buenas prácticas para estudiantes en práctica profesional en escuelas, centros de salud o instituciones.",
      estudiantes_item3: "Ejemplos de proyectos con tecnologías 3D/AR/VR para explicar el autismo y diseñar apoyos accesibles.",
      estudiantes_item4: "Ideas para trabajo interdisciplinario entre carreras de educación, salud, ciencias sociales, informática y diseño.",

      xr_page_title: "🧠 Recursos 3D · AR · VR – Autismo en la Familia",
      xr_page_intro: "Estos visores son un ejemplo de cómo integrar 3D, realidad aumentada (AR) y realidad virtual (VR) para sensibilizar sobre el autismo y diseñar entornos más comprensibles.",
      xr_3d_title: "👁️ Visor 3D de aula inclusiva",
      xr_3d_body: "Un modelo 3D simbólico de un aula organizada con apoyos visuales, zonas de calma y señalética clara.",
      xr_ar_title: "📱 Experiencia AR: señalética amigable",
      xr_ar_body: "Usa el modelo como base para diseñar señaléticas en AR que guíen a estudiantes y familias dentro de un establecimiento.",
      xr_ar_note: "Reemplaza assets/models/senal_autismo.glb por tu propio modelo de señal o pictograma.",
      xr_vr_title: "🥽 Escena VR: entorno sensorial regulado",
      xr_vr_body: "Aquí puedes conectar con una experiencia VR externa que muestre un espacio diseñado para reducir la sobrecarga sensorial.",
      xr_vr_button: "🥽 Abrir escena VR (pendiente de configurar)",
      xr_vr_note: "Reemplaza este enlace por la URL de tu experiencia VR (tour 360° o escena en otra plataforma).",

      legal_title: "⚖️ Marco legal sobre autismo en Chile",
      legal_intro: "Esta sección resume normas y orientaciones clave sobre el abordaje del autismo en Chile, especialmente en relación con la familia, la educación y la salud."
    },
    en: {
      site_title: "Autism in the Family – Chile",
      logo_title: "Autism in the Family",
      logo_subtitle: "Chile · Inclusion · Rights · Support",
      nav_home: "🏠 Home",
      nav_familias: "👨‍👩‍👧‍👦 Families",
      nav_educacion: "🏫 Education",
      nav_salud: "⚕️ Health",
      nav_instituciones: "🏛️ Institutions",
      nav_estudiantes: "🎓 Students",
      nav_agrup: "🤝 Support groups",
      nav_legal: "⚖️ Legal framework",
      nav_xr: "🧠 XR 3D/AR/VR",
      btn_theme: "🌓 Theme",
      btn_font_inc: "A+",
      btn_font_dec: "A−",
      btn_voice: "🗣️ Reader",
      btn_calm: "🧠 Calm mode",
      btn_lang: "🌐 Language",
      btn_search: "🔍 Search",
      hero_title: "Autism in the Family – Clear, barrier-free information",
      hero_intro: "This site gathers updated Chilean legal information, materials for families, schools, health teams, institutions and students from different fields. All with inclusive tools and 3D · AR · VR resources to understand autism from a neurodiversity and respect perspective.",
      hero_btn_family: "👨‍👩‍👧‍👦 I am a family member",
      hero_btn_legal: "⚖️ View legal framework",
      hero_btn_xr: "🧠 Explore XR 3D/AR/VR",
      hero_caption: "Symbolic 3D view of an inclusive classroom. You can replace this model with your own in assets/models/aula_inclusiva.glb.",
      targets_title: "Who is this site for?",
      card_family_title: "👨‍👩‍👧‍👦 Families",
      card_family_body: "Plain language, concrete steps and downloadable templates to support autistic children, young people and adults at home.",
      card_family_link: "View tools for families →",
      card_edu_title: "🏫 Education",
      card_edu_body: "Support for mainstream classrooms, support programs, leadership teams and assistants: adjustments, sample support plans and ideas for co-teaching.",
      card_edu_link: "View educational resources →",
      card_health_title: "⚕️ Health",
      card_health_body: "Summary of health protocols, communication with families and considerations for respectful, sensory-aware care settings.",
      card_health_link: "View health guidance →",
      card_inst_title: "🏛️ Institutions and groups",
      card_inst_body: "Ideas for internal protocols, friendly signage, accessible communication and collaboration with civil society organizations.",
      card_inst_link: "View institutional ideas →",
      card_students_title: "🎓 Students and training",
      card_students_body: "Materials for students in education, health, social work, computing and other fields interested in inclusive design.",
      card_students_link: "View training resources →",
      card_legal_title: "⚖️ Updated legal framework",
      card_legal_body: "Commented summary of TEA Law 21.545, Law 20.422, Mineduc circulars and MINSAL guidelines, with links to official documents.",
      card_legal_link: "Go to Legal framework →",
      xr_title: "3D · AR · VR resources to understand and raise awareness",
      xr_body: "Immersive resources can help understand sensory environments, overload, visual supports and spatial organization.",
      xr_btn_3d: "👁️ 3D",
      xr_btn_ar: "📱 AR",
      xr_btn_vr: "🥽 VR",
      agrup_title: "🤝 Support groups in Ñuble and Chile",
      agrup_intro: "This space is intended to highlight family networks and organizations related to autism, starting in the Ñuble Region and then extending to other regions of Chile.",
      agrup_nuble_title: "🤝 Family networks – Ñuble",
      agrup_nuble_body: "Space to register local family groups and organizations in Ñuble. Suggested fields: name, contact information, type of support and communication channels.",
      agrup_chile_title: "🇨🇱 National organizations",
      agrup_chile_body: "Here you can list national foundations and networks working on autism and neurodiversity, indicating whether they provide legal, psychoeducational, community or peer-to-peer support.",
      agrup_call_title: "📝 How to propose an organization",
      agrup_call_body: "You can create a form for organizations to send their data and authorize publication on this site, keeping information updated and consent-based.",
      download_title: "Download this repository",
      download_body: "You can download this site as a .zip folder, adapt it to your local context, add your own 3D models or worksheets and publish it again on GitHub or another platform.",
      download_note: "Suggested GitHub repository name: autismo-familia-inclusiva",
      footer_text: "🧩 Autism in the Family – Chile · Open educational repository. Adapt and share it while crediting the authors and official legal sources.",
      back_link: "← Back to home",

      familias_title: "👨‍👩‍👧‍👦 Tools for families",
      familias_intro: "Practical material to support autistic people at home, focusing on everyday life, sensory regulation and respectful communication.",
      familias_item1: "First steps guide after receiving an autism diagnosis or suspicion.",
      familias_item2: "Home support checklist: visual routines, sensory supports, calm spaces and change anticipation.",
      familias_item3: "Template letter to request reasonable accommodations in education and health services.",
      familias_item4: "Base list of family support organizations to complete with local contacts.",

      educacion_title: "🏫 Resources for education",
      educacion_intro: "Guidance for mainstream classrooms, support programs, school leaders and assistants, based on neurodiversity and Chilean regulations.",
      educacion_item1: "Examples of teaching and assessment adjustments (timing, formats, visual supports).",
      educacion_item2: "Ideas for individual support plans aligned with TEA Law and Circular 586.",
      educacion_item3: "Suggestions for co-teaching between classroom teachers and support professionals.",
      educacion_item4: "Short guide to talk with the whole class about neurodiversity while respecting privacy.",

      salud_title: "⚕️ Guidance for health",
      salud_intro: "Key points from MINSAL protocols for integrated care of autistic people across the lifespan.",
      salud_item1: "Recommendations for waiting rooms and consultation rooms with reduced sensory overload.",
      salud_item2: "Guidelines to explain procedures in concrete, anticipatory ways using visual supports.",
      salud_item3: "Emphasis on listening to the autistic person and their family about specific needs.",
      salud_item4: "Links to official protocols and guidelines are available in the Legal framework section.",

      instituciones_title: "🏛️ Institutions, organizations and community",
      instituciones_intro: "Tools for municipalities, community organizations, family groups and other institutions.",
      instituciones_item1: "Ideas for internal protocols of dignified, non-discriminatory treatment towards neurodivergent people.",
      instituciones_item2: "Suggestions for accessible signage and clear communication in public-facing spaces.",
      instituciones_item3: "Proposals for community awareness activities and information campaigns on neurodiversity.",
      instituciones_item4: "Template for collaboration agreements between schools, municipalities and family groups.",

      estudiantes_title: "🎓 Students and professional training",
      estudiantes_intro: "Suggestions to integrate autism, neurodiversity and universal design into initial and ongoing training.",
      estudiantes_item1: "Guiding questions for research and inclusive innovation projects.",
      estudiantes_item2: "Good practice ideas for student placements in schools, health centers or institutions.",
      estudiantes_item3: "Examples of projects using 3D/AR/VR to explain autism and design accessible supports.",
      estudiantes_item4: "Ideas for interdisciplinary work between education, health, social sciences, computing and design programs.",

      xr_page_title: "🧠 3D · AR · VR resources – Autism in the Family",
      xr_page_intro: "These viewers show how to integrate 3D, augmented reality (AR) and virtual reality (VR) to raise awareness and design more understandable environments.",
      xr_3d_title: "👁️ 3D viewer of an inclusive classroom",
      xr_3d_body: "A symbolic 3D model of a classroom organized with visual supports, calm areas and clear signage.",
      xr_ar_title: "📱 AR experience: friendly signage",
      xr_ar_body: "Use this model as a base to design AR signage that guides students and families inside a school.",
      xr_ar_note: "Replace assets/models/senal_autismo.glb with your own sign or pictogram model.",
      xr_vr_title: "🥽 VR scene: regulated sensory environment",
      xr_vr_body: "Here you can link to an external VR experience showing a space designed to reduce sensory overload.",
      xr_vr_button: "🥽 Open VR scene (to be configured)",
      xr_vr_note: "Replace this link with the URL of your VR tour or scene.",

      legal_title: "⚖️ Legal framework on autism in Chile",
      legal_intro: "This section summarizes key laws and guidelines on autism in Chile, especially regarding families, education and health."
    },
    pt: {
      site_title: "Autismo na Família – Chile",
      logo_title: "Autismo na Família",
      logo_subtitle: "Chile · Inclusão · Direitos · Apoios",
      nav_home: "🏠 Início",
      nav_familias: "👨‍👩‍👧‍👦 Famílias",
      nav_educacion: "🏫 Educação",
      nav_salud: "⚕️ Saúde",
      nav_instituciones: "🏛️ Instituições",
      nav_estudiantes: "🎓 Estudantes",
      nav_agrup: "🤝 Grupos de apoio",
      nav_legal: "⚖️ Marco legal",
      nav_xr: "🧠 XR 3D/AR/VR",
      btn_theme: "🌓 Tema",
      btn_font_inc: "A+",
      btn_font_dec: "A−",
      btn_voice: "🗣️ Leitor",
      btn_calm: "🧠 Modo calmo",
      btn_lang: "🌐 Idioma",
      btn_search: "🔍 Buscar",
      hero_title: "Autismo na Família – Informação clara e sem barreiras",
      hero_intro: "Este site reúne informações legais atualizadas do Chile, materiais para famílias, escolas, equipes de saúde, instituições e estudantes de diferentes áreas. Tudo com ferramentas inclusivas e recursos 3D · AR · VR para compreender o autismo a partir da neurodiversidade e do respeito.",
      hero_btn_family: "👨‍👩‍👧‍👦 Sou família",
      hero_btn_legal: "⚖️ Ver marco legal",
      hero_btn_xr: "🧠 Explorar XR 3D/AR/VR",
      hero_caption: "Vista 3D simbólica de uma sala de aula inclusiva. Você pode substituir este modelo por outro em assets/models/aula_inclusiva.glb.",
      targets_title: "Para quem é este site?",
      card_family_title: "👨‍👩‍👧‍👦 Famílias",
      card_family_body: "Linguagem simples, passos concretos e modelos para download para apoiar crianças, jovens e adultos autistas em casa.",
      card_family_link: "Ver ferramentas para famílias →",
      card_edu_title: "🏫 Educação",
      card_edu_body: "Apoios para salas regulares, programas de apoio, equipes diretivas e assistentes: ajustes, planos de manejo e ideias de co-docência.",
      card_edu_link: "Ver recursos educacionais →",
      card_health_title: "⚕️ Saúde",
      card_health_body: "Síntese de protocolos de saúde, comunicação com a família e considerações para contextos de atenção respeitosa e regulada sensorialmente.",
      card_health_link: "Ver orientações em saúde →",
      card_inst_title: "🏛️ Instituições e grupos",
      card_inst_body: "Ideias para protocolos internos, sinalização amigável, comunicação acessível e trabalho com organizações da sociedade civil.",
      card_inst_link: "Ver ideias institucionais →",
      card_students_title: "🎓 Estudantes e formação",
      card_students_body: "Materiais para estudantes de pedagogia, saúde, serviço social, informática e outras áreas interessadas em desenho inclusivo.",
      card_students_link: "Ver recursos para formação →",
      card_legal_title: "⚖️ Marco legal atualizado",
      card_legal_body: "Resumo comentado da Lei TEA 21.545, Lei 20.422, circulares do Mineduc e orientações do MINSAL, com links para documentos oficiais.",
      card_legal_link: "Ir para Marco legal →",
      xr_title: "Recursos 3D · AR · VR para compreender e sensibilizar",
      xr_body: "Recursos imersivos podem apoiar a compreensão do ambiente sensorial, da sobrecarga, dos apoios visuais e da organização do espaço.",
      xr_btn_3d: "👁️ 3D",
      xr_btn_ar: "📱 AR",
      xr_btn_vr: "🥽 VR",
      agrup_title: "🤝 Grupos de apoio em Ñuble e no Chile",
      agrup_intro: "Espaço para dar visibilidade a grupos de famílias e organizações ligadas ao autismo, começando pela Região de Ñuble e depois ampliando para outras regiões do Chile.",
      agrup_nuble_title: "🤝 Redes familiares – Ñuble",
      agrup_nuble_body: "Espaço para registrar grupos de famílias e organizações locais de Ñuble. Sugere-se incluir: nome, contatos, tipo de apoio e canais de comunicação.",
      agrup_chile_title: "🇨🇱 Organizações nacionais",
      agrup_chile_body: "Aqui você pode listar fundações e redes nacionais que trabalham com autismo e neurodiversidade, indicando se oferecem apoio jurídico, psicoeducativo, comunitário ou entre pares.",
      agrup_call_title: "📝 Como propor um grupo",
      agrup_call_body: "Você pode criar um formulário para que as próprias organizações enviem seus dados e autorizem a publicação neste site, mantendo a informação atualizada e com consentimento.",
      download_title: "Baixar este repositório",
      download_body: "Você pode baixar este site como pasta .zip, adaptá-lo à sua realidade local, adicionar seus próprios modelos 3D ou fichas e publicá-lo novamente no GitHub ou outra plataforma.",
      download_note: "Nome sugerido do repositório no GitHub: autismo-familia-inclusiva",
      footer_text: "🧩 Autismo na Família – Chile · Repositório educacional aberto. Adapte e compartilhe citando a autoria e as fontes legais oficiais.",
      back_link: "← Voltar ao início",

      familias_title: "👨‍👩‍👧‍👦 Ferramentas para famílias",
      familias_intro: "Material prático para apoiar pessoas autistas em casa, com foco na vida cotidiana, regulação sensorial e comunicação respeitosa.",
      familias_item1: "Guia de primeiros passos após receber um diagnóstico ou suspeita de autismo.",
      familias_item2: "Checklist de apoios em casa: rotinas visuais, apoios sensoriais, espaços de calma e antecipação de mudanças.",
      familias_item3: "Modelo de carta para solicitar ajustes razoáveis em serviços de educação e saúde.",
      familias_item4: "Lista básica de organizações de apoio às famílias para completar com contatos locais.",

      educacion_title: "🏫 Recursos para educação",
      educacion_intro: "Orientações para salas regulares, programas de apoio, equipes diretivas e assistentes, com base na neurodiversidade e na normativa chilena.",
      educacion_item1: "Exemplos de ajustes no ensino e na avaliação (tempo, formatos, apoios visuais).",
      educacion_item2: "Ideias de planos individuais de apoio alinhados à Lei TEA e à Circular 586.",
      educacion_item3: "Sugestões de co-docência entre professor da turma e profissionais de apoio.",
      educacion_item4: "Guia breve para falar com a turma sobre neurodiversidade respeitando a privacidade.",

      salud_title: "⚕️ Orientações para saúde",
      salud_intro: "Pontos-chave dos protocolos do MINSAL para atenção integral de pessoas autistas ao longo da vida.",
      salud_item1: "Recomendações para salas de espera e consultórios com menor sobrecarga sensorial.",
      salud_item2: "Diretrizes para explicar procedimentos de forma concreta e antecipada, usando apoios visuais.",
      salud_item3: "Importância de escutar a pessoa autista e sua família sobre necessidades específicas.",
      salud_item4: "Links para protocolos oficiais estão na seção de Marco legal.",

      instituciones_title: "🏛️ Instituições, grupos e comunidade",
      instituciones_intro: "Ferramentas para municípios, organizações comunitárias, grupos de famílias e outras instituições.",
      instituciones_item1: "Ideias de protocolos internos de tratamento digno e não discriminatório.",
      instituciones_item2: "Sugestões de sinalização acessível e comunicação clara em espaços de atendimento ao público.",
      instituciones_item3: "Propostas de atividades de sensibilização comunitária e campanhas informativas sobre neurodiversidade.",
      instituciones_item4: "Modelo de convênio de colaboração entre escola, município e grupos de famílias.",

      estudiantes_title: "🎓 Estudantes e formação profissional",
      estudiantes_intro: "Sugestões para integrar autismo, neurodiversidade e desenho universal na formação inicial e continuada.",
      estudiantes_item1: "Perguntas norteadoras para trabalhos de pesquisa e projetos de inovação inclusiva.",
      estudiantes_item2: "Boas práticas para estágios em escolas, centros de saúde ou instituições.",
      estudiantes_item3: "Exemplos de projetos com 3D/AR/VR para explicar o autismo e desenhar apoios acessíveis.",
      estudiantes_item4: "Ideias de trabalho interdisciplinar entre educação, saúde, ciências sociais, informática e design.",

      xr_page_title: "🧠 Recursos 3D · AR · VR – Autismo na Família",
      xr_page_intro: "Estes visores mostram como integrar 3D, realidade aumentada (AR) e realidade virtual (VR) para sensibilizar e desenhar ambientes mais compreensíveis.",
      xr_3d_title: "👁️ Visor 3D de sala de aula inclusiva",
      xr_3d_body: "Modelo 3D simbólico de uma sala de aula com apoios visuais, áreas de calma e sinalização clara.",
      xr_ar_title: "📱 Experiência AR: sinalização amigável",
      xr_ar_body: "Use este modelo como base para sinalização em AR que oriente estudantes e famílias dentro da escola.",
      xr_ar_note: "Substitua assets/models/senal_autismo.glb pelo seu próprio modelo.",
      xr_vr_title: "🥽 Cena VR: ambiente sensorial regulado",
      xr_vr_body: "Aqui você pode ligar uma experiência VR externa que mostre um espaço com menor sobrecarga sensorial.",
      xr_vr_button: "🥽 Abrir cena VR (a configurar)",
      xr_vr_note: "Substitua este link pela URL do seu tour ou cena VR.",

      legal_title: "⚖️ Marco legal sobre autismo no Chile",
      legal_intro: "Esta seção resume leis e orientações chave sobre autismo no Chile, especialmente para famílias, educação e saúde."
    },
    fr: {
      site_title: "Autisme en Famille – Chili",
      logo_title: "Autisme en Famille",
      logo_subtitle: "Chili · Inclusion · Droits · Soutiens",
      nav_home: "🏠 Accueil",
      nav_familias: "👨‍👩‍👧‍👦 Familles",
      nav_educacion: "🏫 Éducation",
      nav_salud: "⚕️ Santé",
      nav_instituciones: "🏛️ Institutions",
      nav_estudiantes: "🎓 Étudiants",
      nav_agrup: "🤝 Groupes d'appui",
      nav_legal: "⚖️ Cadre légal",
      nav_xr: "🧠 XR 3D/AR/VR",
      btn_theme: "🌓 Thème",
      btn_font_inc: "A+",
      btn_font_dec: "A−",
      btn_voice: "🗣️ Lecteur",
      btn_calm: "🧠 Mode calme",
      btn_lang: "🌐 Langue",
      btn_search: "🔍 Rechercher",
      back_link: "← Retour à l'accueil"
    },
    arn: {
      site_title: "Autismo ñi Familia – Chile",
      logo_title: "Autismo ñi Familia",
      logo_subtitle: "Chile · Inklusyón · Kümelen · Zugun",
      nav_home: "🏠 Rume Rupan",
      nav_familias: "👨‍👩‍👧‍👦 Pu Familia",
      nav_educacion: "🏫 Kimeltuwe",
      nav_salud: "⚕️ Kume Mongen",
      nav_instituciones: "🏛️ Institución",
      nav_estudiantes: "🎓 Kimeltuchefe ñi weche",
      nav_agrup: "🤝 Pu Lof / Agrupaciones",
      nav_legal: "⚖️ Derecho / Ley",
      nav_xr: "🧠 XR 3D/AR/VR",
      btn_theme: "🌓 Dungu llümün",
      btn_font_inc: "A+",
      btn_font_dec: "A−",
      btn_voice: "🗣️ Dungu nieñmafe",
      btn_calm: "🧠 Mode kalül",
      btn_lang: "🌐 Zugun",
      btn_search: "🔍 Pewma / Buscar",
      back_link: "← Rüf kake rupan",
      footer_text: "🧩 Autismo ñi Familia – Chile · Kümelkayal kimün mew. Newen tüfa zugun."
    }
  };

  let currentLang = "es";

  function applyTranslations(lang) {
    const base = translations["es"];
    const dict = translations[lang] || base;
    document.documentElement.lang = lang;
    const nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = (dict && dict[key]) || (base && base[key]);
      if (!value) return;
      if (el.tagName.toLowerCase() === "title") {
        document.title = value;
      } else {
        el.textContent = value;
      }
    });
    updateLangButtonLabel();
  }

  function updateLangButtonLabel() {
    if (!btnLang) return;
    const labelMap = { es: "ES", en: "EN", pt: "PT", fr: "FR", arn: "ARN" };
    const tag = labelMap[currentLang] || "ES";
    btnLang.textContent = "🌐 " + tag;
  }

  applyTranslations(currentLang);

  if (btnTheme) {
    btnTheme.addEventListener("click", () => {
      body.classList.toggle("theme-light");
      body.classList.toggle("theme-dark");
    });
  }

  function adjustFont(delta) {
    const current = parseFloat(
      getComputedStyle(root).getPropertyValue("--font-size-base") || "16"
    );
    const next = Math.min(22, Math.max(14, current + delta));
    root.style.setProperty("--font-size-base", next + "px");
  }

  if (btnInc) btnInc.addEventListener("click", () => adjustFont(1));
  if (btnDec) btnDec.addEventListener("click", () => adjustFont(-1));

  let calmEnabled = false;
  if (btnCalm) {
    btnCalm.addEventListener("click", () => {
      calmEnabled = !calmEnabled;
      if (calmEnabled) {
        body.dataset.calm = "on";
      } else {
        delete body.dataset.calm;
      }
    });
  }

  if (btnSearch) {
    btnSearch.addEventListener("click", () => {
      let promptText;
      if (currentLang === "es") {
        promptText = "Buscar en esta página (palabra clave):";
      } else if (currentLang === "en") {
        promptText = "Search on this page (keyword):";
      } else if (currentLang === "pt") {
        promptText = "Buscar nesta página (palavra-chave):";
      } else if (currentLang === "fr") {
        promptText = "Rechercher sur cette page (mot-clé) :";
      } else {
        promptText = "Buscar / Pewma zugun (palabra clave):";
      }
      const query = window.prompt(promptText);
      if (!query) return;
      const re = new RegExp(
        "(" + query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")",
        "gi"
      );
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        null
      );
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((node) => {
        if (!node.nodeValue.trim()) return;
        const span = document.createElement("span");
        span.innerHTML = node.nodeValue.replace(
          re,
          '<mark style="background:rgba(255,255,0,0.35);">$1</mark>'
        );
        if (span.innerHTML !== node.nodeValue) {
          node.parentNode.replaceChild(span, node);
        }
      });
    });
  }

  let speaking = false;
  if (btnVoice && "speechSynthesis" in window) {
    btnVoice.addEventListener("click", () => {
      const synth = window.speechSynthesis;
      if (speaking) {
        synth.cancel();
        speaking = false;
        applyTranslations(currentLang);
        return;
      }
      const main = document.querySelector("main") || document.body;
      const text = main.innerText.trim().slice(0, 6000);
      if (!text) return;
      const utter = new SpeechSynthesisUtterance(text);
      if (currentLang === "es") utter.lang = "es-CL";
      else if (currentLang === "en") utter.lang = "en-US";
      else if (currentLang === "pt") utter.lang = "pt-BR";
      else if (currentLang === "fr") utter.lang = "fr-FR";
      else utter.lang = "es-CL";
      utter.rate = 0.95;
      utter.onend = () => {
        speaking = false;
        applyTranslations(currentLang);
      };
      synth.cancel();
      synth.speak(utter);
      speaking = true;
      if (currentLang === "es") btnVoice.textContent = "⏹️ Detener";
      else if (currentLang === "en") btnVoice.textContent = "⏹️ Stop";
      else if (currentLang === "pt") btnVoice.textContent = "⏹️ Parar";
      else if (currentLang === "fr") btnVoice.textContent = "⏹️ Arrêter";
      else btnVoice.textContent = "⏹️ Detener";
    });
  } else if (btnVoice) {
    btnVoice.disabled = true;
    btnVoice.title = "Narrador no disponible en este navegador";
  }

  function setLanguage(lang) {
    currentLang = lang;
    applyTranslations(currentLang);
  }

  if (btnLang && langMenu) {
    btnLang.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = langMenu.classList.contains("open");
      if (isOpen) {
        langMenu.classList.remove("open");
        langMenu.setAttribute("aria-hidden", "true");
      } else {
        langMenu.classList.add("open");
        langMenu.setAttribute("aria-hidden", "false");
      }
    });

    const langButtons = langMenu.querySelectorAll("[data-lang]");
    langButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        const lang = button.getAttribute("data-lang");
        setLanguage(lang);
        langMenu.classList.remove("open");
        langMenu.setAttribute("aria-hidden", "true");
      });
    });

    document.addEventListener("click", (e) => {
      if (!langMenu.classList.contains("open")) return;
      if (e.target === langMenu || langMenu.contains(e.target) || e.target === btnLang) return;
      langMenu.classList.remove("open");
      langMenu.setAttribute("aria-hidden", "true");
    });
  }
})();
