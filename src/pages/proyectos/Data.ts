export interface Obra {
  id: string; 
  nomen: string;
  descriptione: string; 
  categoria: string;
  tecnica: string;
}

export const infoObras: Record<string, Obra> = {
  // Ejemplo: si tienes una foto llamada 'VIVIENDA_PORTADA.jpg' en la carpeta REVISTAS
  "VIVIENDA_PORTADA": {
    id: "VIVIENDA_PORTADA",
    nomen: "La Vivienda Editorial",
    descriptione: "Un análisis visual sobre la arquitectura doméstica y el espacio mínimo.",
    categoria: "REVISTAS",
    tecnica: "Diseño Editorial"
  },
  // Añade más aquí siguiendo este formato
};