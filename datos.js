// EDITA SOLO ESTE ARCHIVO para añadir o cambiar estampas.
// lugar: ciudad o sitio de la estampa. Los precios van más abajo, son comunes a todas.
// foto: guárdala en la carpeta img y pon aquí su nombre exacto
const ESTAMPAS = [
  { nombre: "Esperanza Macarena", foto: "img/esperanzaMacarenaSevilla.png", lugar: "Sevilla", info: "Texto de ejemplo." },
  { nombre: "Estampa Gran Poder", foto: "img/granPoderSevilla.png", lugar: "Sevilla", info: "Texto de ejemplo." },
  { nombre: "Estampa Cautivo", foto: "img/cautivoMalaga.png", lugar: "Málaga", info: "Texto de ejemplo." },
];

// [medida, precio por unidad]
const PRECIOS_MEDIDA = [
  ["7 × 10 cm", "5 €"],
  ["A6", "10 €"],
  ["A5", "15 €"],
  ["A4", "21 €"]
];

// [medida, cantidad, precio del lote]
const PRECIOS_LOTE = [
  ["7 × 10 cm", "25-49 unidades", "4 € / ud"],
  ["7 x 10 cm", "50-99 unidades", "3,5 € / ud"],
  ["7 × 10 cm", "100 + unidades", "2,5 € / ud"],
];

const INFORMACION = [
  "Tejidos disponibles: algodón, loneta y raso (ejemplo).",
  "Plazo de preparación: una semana",
];
