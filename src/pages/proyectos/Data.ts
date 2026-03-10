export interface Obra {
  id: string; 
  titulo?: string;
  nomen: string;
  descriptione: string; 
  categoria: string;
  tecnica: string;
  file?: string;
  files?: string[];
}

export const infoObras: Record<string, Obra> = {
  // Ejemplo: si tienes una foto llamada 'VIVIENDA_PORTADA.jpg' en la carpeta REVISTAS
  "VIVIENDA_PORTADA": {
    id: "VIVIENDA_PORTADA",
    titulo: "La Vivienda Editorial",
    nomen: "La Vivienda Editorial",
    descriptione: "Un análisis visual sobre la arquitectura doméstica y el espacio mínimo.",
    categoria: "REVISTAS",
    tecnica: "Diseño Editorial"
  },
  "CORBATA copia": {
    id: "CORBATA copia",
    titulo: "Corbata",
    nomen: "Corbata",
    descriptione: "Ilustración Artículo La vivienda",
    categoria: "ILUSTRACIÓN",
    tecnica: "Ilustración",
    file: "CORBATA copia.jpeg"
  },
  "IMG_4576": {
    id: "IMG_4576",
    titulo: "Ilustración sin titulo",
    nomen: "Ilustración sin titulo",
    descriptione: "Ilustración digital",
    categoria: "ILUSTRACIÓN",
    tecnica: "Ilustración",
    file: "IMG_4576.PNG"
  },
  "IsabelGarcíaComic copia": {
    id: "IsabelGarcíaComic copia",
    titulo: "Comic",
    nomen: "Comic",
    descriptione: "Ilustración secuencial, 2026, digital",
    categoria: "ILUSTRACIÓN",
    tecnica: "Ilustración",
    file: "IsabelGarcíaComic copia.png"
  },
  "Mesa de trabajo 1-100": {
    id: "Mesa de trabajo 1-100",
    titulo: "ILUSTRACION NARRATIVA",
    nomen: "ILUSTRACION NARRATIVA",
    descriptione: "Elaboración de ilustraciones de novela gráfica coraline: Portada, lomo, contraportada, pagina , doble página y guardas.",
    categoria: "ILUSTRACIÓN",
    tecnica: "Ilustración",
    files: [
      "Mesa de trabajo 3-100 copia.jpg",
      "Mesa de trabajo 13-100 copia.jpg",
      "Mesa de trabajo 2-100 copia.jpg",
      "Mesa de trabajo 1-100.jpg"
    ]
  },
  "Mesa de trabajo 3-100 copia": {
    id: "Mesa de trabajo 3-100 copia",
    titulo: "ILUSTRACION NARRATIVA",
    nomen: "ILUSTRACION NARRATIVA",
    descriptione: "Elaboración de ilustraciones de novela gráfica coraline: Portada, lomo, contraportada, pagina , doble página y guardas.",
    categoria: "ILUSTRACIÓN",
    tecnica: "Ilustración",
    files: [
      "Mesa de trabajo 3-100 copia.jpg",
      "Mesa de trabajo 13-100 copia.jpg",
      "Mesa de trabajo 2-100 copia.jpg",
      "Mesa de trabajo 1-100.jpg"
    ]
  },
  "Mesa de trabajo 13-100 copia": {
    id: "Mesa de trabajo 13-100 copia",
    titulo: "ILUSTRACION NARRATIVA",
    nomen: "ILUSTRACION NARRATIVA",
    descriptione: "Elaboración de ilustraciones de novela gráfica coraline: Portada, lomo, contraportada, pagina , doble página y guardas.",
    categoria: "ILUSTRACIÓN",
    tecnica: "Ilustración",
    files: [
      "Mesa de trabajo 3-100 copia.jpg",
      "Mesa de trabajo 13-100 copia.jpg",
      "Mesa de trabajo 2-100 copia.jpg",
      "Mesa de trabajo 1-100.jpg"
    ]
  },
  "Mesa de trabajo 2-100 copia": {
    id: "Mesa de trabajo 2-100 copia",
    titulo: "ILUSTRACION NARRATIVA",
    nomen: "ILUSTRACION NARRATIVA",
    descriptione: "Elaboración de ilustraciones de novela gráfica coraline: Portada, lomo, contraportada, pagina , doble página y guardas.",
    categoria: "ILUSTRACIÓN",
    tecnica: "Ilustración",
    files: [
      "Mesa de trabajo 3-100 copia.jpg",
      "Mesa de trabajo 13-100 copia.jpg",
      "Mesa de trabajo 2-100 copia.jpg",
      "Mesa de trabajo 1-100.jpg"
    ]
  },
  "CARTEL_TIPOGRAFIA_RGB-01": {
    id: "CARTEL_TIPOGRAFIA_RGB-01",
    titulo: "Cartel CREFAD",
    nomen: "Cartel CREFAD",
    descriptione: "CARTEL CREFAD, 2026, Carteles realizados por Aina Gomez, Isabel Bas e Isabel García",
    categoria: "CARTELERIA",
    tecnica: "Cartelería",
    files: [
      "CARTEL_TIPOGRAFIA_RGB-01.jpg",
      "CARTEL_TIPOGRAFIA_RGB-02.jpg"
    ]
  },
  "Propuestas lujuria": {
    id: "Propuestas lujuria",
    titulo: "Cartel Lujuria",
    nomen: "Cartel Lujuria",
    descriptione: "Propuestas cartel teatral SIETE, 2026",
    categoria: "CARTELERIA",
    tecnica: "Cartelería",
    files: [
      "Propuestas lujuria.jpg",
      "Propuestas lujuria3.jpg"
    ]
  },
  "IMG_8901": {
    id: "IMG_8901",
    titulo: "Sketchbook 2025",
    nomen: "Sketchbook 2025",
    descriptione: "Sketchbook 2025",
    categoria: "PINTURA",
    tecnica: "Pintura",
    file: "Diseño sin título-2.png",
    files: [
      "IMG_0265.jpg",
      "IMG_5223.jpg",
      "IMG_8892.JPG",
      "IMG_8893.jpg",
      "IMG_8894.jpg",
      "IMG_8895.JPG",
      "IMG_8896.jpg",
      "IMG_8897.jpg",
      "IMG_8901.jpg",
      "IMG_8902.jpg",
      "IMG_8903.jpg",
      "IMG_8906.jpg",
      "IMG_8909.jpg",
      "IMG_8918.JPG"
    ]
  },
  "FRESAS PNG": {
    id: "FRESAS PNG",
    titulo: "FOTO ESTUDIO FRESA",
    nomen: "FOTO ESTUDIO FRESA",
    descriptione: "Fotografía cartel LUJURIA",
    categoria: "FOTO",
    tecnica: "Fotografía",
    files: [
      "FRESAS PNG.png",
      "fresa 2.png",
      "WhatsApp Image 2026-02-16 at 11.14.40 (2).jpeg"
    ]
  },
  "IMG_4416": {
    id: "IMG_4416",
    titulo: "FOTO ESTUDIO",
    nomen: "FOTO ESTUDIO",
    descriptione: "Selección fotográfica",
    categoria: "FOTO",
    tecnica: "Fotografía",
    files: [
      "IMG_4416.JPG",
      "_MG_7241.JPEG",
      "_MG_7245.JPEG",
      "_MG_7255.JPEG",
      "_MG_7258.JPEG",
      "_MG_7277.JPEG",
      "_MG_7285.JPEG"
    ]
  },
  "Letras 3D-01": {
    id: "Letras 3D-01",
    titulo: "Creación de tipografía 3D en Blender",
    nomen: "Creación de tipografía 3D en Blender",
    descriptione: "Creación de tipografía 3D en Blender",
    categoria: "3D",
    tecnica: "3D",
    files: [
      "Letras 3D-01.jpg",
      "Letras 3D-02.jpg",
      "Letras 3D-03.jpg",
      "RENDERIZADO copia.png"
    ]
  },
  "CARTELERIA__Mesa de trabajo 1-100": {
    id: "Mesa de trabajo 1-100",
    titulo: "CARTEL LUJURIA",
    nomen: "CARTEL LUJURIA",
    descriptione: "Cartel tetral definitivo SIETE, 2026",
    categoria: "CARTELERIA",
    tecnica: "Cartelería",
    files: [
      "Mesa de trabajo 1-100.jpg",
      "Mesa de trabajo 3-100.jpg",
      "Mesa de trabajo 4-100.jpg"
    ]
  },
  // Añade más aquí siguiendo este formato
};
