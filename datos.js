// EDITA SOLO ESTE ARCHIVO para añadir o cambiar estampas.
// lugar: ciudad o sitio de la estampa. Los precios van más abajo, son comunes a todas.
// foto: guárdala en la carpeta img y pon aquí su nombre exacto
const ESTAMPAS = [
  { nombre: "Estampa Virgen Araceli", foto: "img/araceliLucena.jpeg", lugar: "Lucena", info: "Patrona de Lucena y del campo andaluz." },
  { nombre: "Estampa Sentencia", foto: "img/sentenciaSevilla.png", lugar: "Sevilla", info: "Texto de ejemplo." },
  { nombre: "Esperanza Macarena", foto: "img/esperanzaMacarenaSevilla.png", lugar: "Sevilla", info: "Hermandad de la Sentencia y Macarena." },
  { nombre: "Estampa Gran Poder", foto: "img/granPoderSevilla.png", lugar: "Sevilla", info: "Hermandad del Gran Poder y Mayor Dolor y Traspaso." },
  { nombre: "Estampa Cautivo", foto: "img/cautivoMalaga.png", lugar: "Málaga", info: "Hermandad del Cautivo y Trinidad." },
  { nombre: "Estampa Estrella", foto: "img/estrellaSevilla.png", lugar: "Sevilla", info: "Hermandad de las Penas y la Estrella de Triana." },
  { nombre: "Estampa Divina Pastora", foto: "img/divinaPastoraMalaga.png", lugar: "Málaga", info: "Hermandad de la Divina Pastora de Capuchinos." },
  { nombre: "Estampa Tres Caídas", foto: "img/tresCaidasSevilla.JPEG", lugar: "Sevilla", info: "Hermandad de Tres Caidas y Esperanza de Triana." },
  { nombre: "Estampa Rocío Pastora", foto: "img/rocioPastoraAlmonte.jpeg", lugar: "Almonte", info: "Patrona de Almonte." },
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
  "Tejido 100% algodón y orgánico, sin tintes ni blanqueantes.",
  "Producto 100% hecho en Córdoba.",
];

// Croquis de tamaños DIN (aparecen en el apartado Medidas)
const CROQUIS = [
  { foto: "img/croquis1.jpeg", titulo: "A4", medida: "21 × 29,7 cm" },
  { foto: "img/croquis2.jpeg", titulo: "A5", medida: "14,8 × 21 cm" },
  { foto: "img/croquis3.jpeg", titulo: "A6", medida: "10,5 × 14,8 cm" },
];
