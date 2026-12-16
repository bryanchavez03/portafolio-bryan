/* =====================================================================
   CURSOS DE BRYAN CODE
   Para agregar un curso nuevo, copia un bloque { ... }, pégalo en la
   lista y cambia los datos. No hace falta tocar index.html.

   tipo: "gratis"  → se muestra con vista previa de GitHub (repo público)
   tipo: "pago"    → NO se previsualiza; el botón lleva a la plataforma
   ===================================================================== */

window.CURSOS = [
  {
    tipo: "gratis",
    titulo: "Visión Artificial desde Cero",
    descripcion: "Aprende cómo una computadora ve, cuenta y mide. 10 módulos en español que abres con un clic en Google Colab, sin instalar nada. Terminas analizando un cultivo.",
    temas: ["10 módulos", "Python + OpenCV", "YOLO", "Proyecto agrícola", "~6 horas"],
    repo: "bryanchavez03/vision-artificial-desde-cero",       // usuario/repositorio en GitHub
    colab: "https://colab.research.google.com/github/bryanchavez03/vision-artificial-desde-cero/blob/main/modulos/01-que-es-una-imagen/leccion.ipynb", // opcional
    imagen: "curso-banner.jpg"                                 // opcional: si no pones nada, se usa la imagen automática de GitHub
  },

  {
    tipo: "pago",
    titulo: "Visión Artificial para la Agricultura",
    descripcion: "El curso intensivo: entrena tus propios modelos para detectar plagas, contar frutos y analizar imágenes de dron.",
    temas: ["Deep Learning", "Datos reales", "Drones"],
    estado: "Próximamente",                                    // texto de la etiqueta
    plataforma: ""                                             // cuando tengas la plataforma, pega aquí su link
  },

  // ---------- EJEMPLO de curso gratis nuevo: quita las // del inicio de cada línea para activarlo ----------
  // {
  //   tipo: "gratis",
  //   titulo: "Python para Agronomía",
  //   descripcion: "Analiza datos de campo con Python desde cero.",
  //   temas: ["Python", "Pandas", "Gráficos"],
  //   repo: "bryanchavez03/python-para-agronomia"
  // },
];
