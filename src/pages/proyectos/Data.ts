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
    descriptione: "Ilustración narrativa, 2020, digital",
    categoria: "ILUSTRACIÓN",
    tecnica: "Ilustración",
    file: "IsabelGarcíaComic copia.png"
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
  "Mesa de trabajo 1-100": {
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
