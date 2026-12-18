// tipo: "auto" | "moto"
// condicion: "0km" | "usado"
// combustible: "nafta" | "gnc" | "diesel"

const LISTA_VEHICULOS = [
  {
    id: 63,
    brand: "Ford",
    model: "Falcón 3.0 GNC",
    year: 1972,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "gnc",
    precio: 9000000,
    color: "",
    image: "./vehiculos/ford_faltcon.jfif"
  },
  {
    id: 62,
    brand: "Ford",
    model: "Ranger XLS 3.0  Doble Cabina 4x2",
    year: 2009,
    kms: 300000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 14000000,
    color: "",
    image: "./vehiculos/ford_ranger_xls_mod_2009.jpeg"
  },
  {
    id: 61,
    brand: "Fiat",
    model: "Grand Siena Essence 1.6 16v",
    year: 2013,
    kms: 171000,
    tipo: "auto",
    condicion: "usado",
    combustible: "nafta",
    precio: 12000000,
    color: "",
    image: "./vehiculos/fiat_gran_ siena.jfif"
  },

  {
    id: 3,
    brand: "Chevrolet",
    model: "Blazer DLX 2.8 Diesel",
    year: 1999,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "diesel",
    precio: 9000000,
    color: "Bordo",
    image: "./vehiculos/blazer.jpeg"
  },
  {
    id: 71,
    brand: "Renault",
    model: "Duster Privilege 2.0 4x4",
    year: 2012,
    kms: 193000,
    tipo: "auto",
    condicion: "usado",
    combustible: "nafta",
    precio: 14500000,
    color: "Rojo",
    image: "./vehiculos/duster.jpeg"
  },
  {
    id: 72,
    brand: "Fiat",
    model: "Palio Sporting 1.6",
    year: 2015,
    kms: 120000,
    tipo: "auto",
    condicion: "usado",
    combustible: "nafta",
    precio: 16000000,
    color: "Rojo",
    image: "./vehiculos/fiat_palio_sporting.jfif"
  },
  // === FIAT ===
  /*
  {
    id: 8,
    brand: "Fiat",
    model: "Uno 1.3 Fire",
    year: 2011,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "gnc",
    precio: 8000000,
    color: "Blanco",
    image: "./vehiculos/fiat_uno.jpeg"
  },
  {
    id: 9,
    brand: "Fiat",
    model: "Uno 1.3 Fire",
    year: 2010,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "gnc",
    precio: 7000000,
    color: "Blanco",
    image: "./vehiculos/fiat_uno.jpeg"
  },
  */
  
  // === PEUGEOT ===
  {
    id: 19,
    brand: "Peugeot",
    model: "Partner Patagonica",
    year: 2018,
    kms: 151000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 17500000,
    color: "Gris",
     image: "./vehiculos/parnet.jpeg"
  },
  // === VOLKSWAGEN ===
  {
    id: 28,
    brand: "Volkswagen",
    model: "Gol Trend 1.6",
    year: 2018,
    kms: 125000,
    tipo: "auto",
    condicion: "usado",
    combustible: "nafta",
    precio: 16000000,
    color: "Plata",
    image: "./vehiculos/gol_trend_2018.jpeg"
  },
 /* {
    id: 30,
    brand: "Volkswagen",
    model: "Suran 1.6",
    year: 2018,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "nafta",
    precio: 15000000,
    color: "Verde",
    image: "./vehiculos/suran.jfif"
  },*/
  {
    id: 73,
    brand: "Toyota",
    model: "Hilux DX Pack 4x4",
    year: 2015,
    kms: 210000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 30000000,
    color: "Blanco",
    image: "./vehiculos/toyota_hilux_2015.jpeg"
  },
  {
    id: 74,
    brand: "Fiat",
    model: "Uno Fire 1.3",
    year: 2010,
    kms: 180000,
    tipo: "auto",
    condicion: "usado",
    combustible: "gnc",
    precio: 7700000,
    color: "Blanco",
    image: "./vehiculos/fiat_uno.jpeg"
  },
  {
    id: 79,
    brand: "Fiat",
    model: "Siena EL 1.6",
    year: 2017,
    kms: 170000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 14000000,
    color: "Blanco",
    image: "./vehiculos/fiat_siena_2017.jpeg"
  },
  {
    id: 81,
    brand: "Fiat",
    model: "Palio Weekend Adventure 1.6",
    year: 2017,
    kms: 133000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 17000000,
    color: "Blanco",
    image: "./vehiculos/palio_weekend_2017.jpeg"
  },
  {
    id: 82,
    brand: "Ford",
    model: "Fiesta LX 1.3",
    year: 1997,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 3500000,
    color: "Rojo",
    image: "./vehiculos/ford_fiesta_1997.jpeg"
  },
  {
    id: 84,
    brand: "Ford",
    model: "Ka Fly Plus 1.0",
    year: 2013,
    kms: 200000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 10000000,
    color: "Blanco",
    image: "./vehiculos/ford_ka_2013_blanco.jpeg"
  },
  {
    id: 87,
    brand: "Peugeot",
    model: "308 Allure 1.6",
    year: 2014,
    kms: 100000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 15000000,
    color: "Blanco",
    image: "./vehiculos/peugeot_308_2014.jpeg"
  },
  {
    id: 88,
    brand: "Renault",
    model: "Logan Pack 1.6 8v",
    year: 2010,
    kms: 180000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 10000000,
    color: "Plata",
    image: "./vehiculos/renault_logan_2010.jpeg"
  },
  {
    id: 91,
    brand: "Volkswagen",
    model: "Gol Trend Confort 1.6",
    year: 2014,
    kms: 180000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 12000000,
    color: "Gris",
    image: "./vehiculos/gol_trend_2014.jpeg"
  },
  {
    id: 68,
    brand: "Volkswagen",
    model: "Bora 1.9 TDI",
    year: 2008,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "diesel",
    precio: 0,
    color: "Negro",
    image: "./vehiculos/vw_bora_2008.jpeg"
  },
  // === SIN FOTO TODAVIA (al tener la foto, completar image: "./vehiculos/archivo.jpeg") ===
  {
    id: 75,
    brand: "Chevrolet",
    model: "Corsa II 1.8 5 Puertas",
    year: 2008,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 0,
    color: "",
    image: ""
  },
  {
    id: 76,
    brand: "Chevrolet",
    model: "Corsa II 1.8 4 Puertas",
    year: 2009,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 0,
    color: "",
    image: ""
  },
  {
    id: 77,
    brand: "Chevrolet",
    model: "Corsa 1.6 Super",
    year: 2007,
    kms: 216000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 7000000,
    color: "",
    image: ""
  },
  {
    id: 78,
    brand: "Chrysler",
    model: "Neon",
    year: 2000,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 5000000,
    color: "",
    image: ""
  },
  {
    id: 80,
    brand: "Fiat",
    model: "Palio Fire 1.4",
    year: 2014,
    kms: 152000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 12000000,
    color: "",
    image: ""
  },
  {
    id: 83,
    brand: "Ford",
    model: "Focus 1.6",
    year: 2004,
    kms: 193000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 0,
    color: "",
    image: ""
  },
  {
    id: 85,
    brand: "Ford",
    model: "Ranger 3.0 Cabina Simple 4x2",
    year: 2010,
    kms: 138000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 14300000,
    color: "",
    image: ""
  },
  {
    id: 86,
    brand: "Peugeot",
    model: "206 HDI 1.9 Premium 3 Puertas",
    year: 2004,
    kms: 0,
    tipo: "auto",
    condicion: "usado",
    combustible: "diesel",
    precio: 0,
    color: "",
    image: ""
  },
  {
    id: 89,
    brand: "Volkswagen",
    model: "Voyage Highline 1.6",
    year: 2011,
    kms: 180000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 12000000,
    color: "",
    image: ""
  },
  {
    id: 90,
    brand: "Volkswagen",
    model: "Voyage Trendline 1.6",
    year: 2016,
    kms: 160000,
    tipo: "auto",
    condicion: "usado",
    combustible: "",
    precio: 14000000,
    color: "",
    image: ""
  },
  // === MOTOS ===
  {
    id: 32,
    brand: "Motomel",
    model: "Skua DK 200cc",
    year: 2012,
    kms: 0,
    tipo: "moto",
    condicion: "usado",
    combustible: "nafta",
    precio: 2500000,
    color: "Azul",
    image: "./vehiculos/motomel_skua_200.jfif"
  }, 
  {
    id: 33,
    brand: "Motomel",
    model: "Skua 150",
    year: 2025,
    kms: 0,
    tipo: "moto",
    condicion: "0km",
    combustible: "nafta",
    precio: 3500000,
    color: "Arena",
    image: "./vehiculos/motomel_skua.jpeg"
  },
  {
    id: 34,
    brand: "Zanella",
    model: "ZT 150cc",
    year: 2025,
    kms: 0,
    tipo: "moto",
    condicion: "0km",
    combustible: "nafta",
    precio: 3800000,
    color: "Azul",
    image: "./vehiculos/zanella_150.jpeg"
  },
  {
    id: 35,
    brand: "Brava",
    model: "Altino",
    year: 2013,
    kms: 0,
    tipo: "moto",
    condicion: "usado",
    combustible: "nafta",
    precio: 1500000,
    color: "Gris",
    image: "./vehiculos/brava_altino.jpeg"
  },

  {
    id: 37,
    brand: "Corven",
    model: "Triax 150cc",
    year: 2025,
    kms: 0,
    tipo: "moto",
    condicion: "0km",
    combustible: "nafta",
    precio: 3500000,
    color: "Blanco",
    image: "./vehiculos/corven.png"
  },
];


function obtenerPrimerosVehiculos(limit = 3) {
  return LISTA_VEHICULOS.slice(0, limit);
}
function obtenerTodosLosVehiculos() {
  return LISTA_VEHICULOS;
}
function obtenerNombreCompletoVehiculo(vehicle) {
  return `${vehicle.brand} ${vehicle.model}`;
}
function obtenerTodasLasMarcas() {
  const brands = [...new Set(LISTA_VEHICULOS.map((v) => v.brand))];
  return brands.sort();
}
function obtenerVehiculosPorMarca(brand) {
  if (brand === "Todas") return LISTA_VEHICULOS;
  return LISTA_VEHICULOS.filter((v) => v.brand === brand);
}

/**
 * Filtra vehículos por tipo, condicion y marca.
 * @param {"todos"|"auto"|"moto"} tipo
 * @param {"todos"|"0km"|"usado"} condicion
 * @param {string} marca - nombre de marca o "todas"
 */
function filtrarVehiculos({ tipo = "todos", condicion = "todos", marca = "todas" } = {}) {
  return LISTA_VEHICULOS.filter((v) => {
    const coincideTipo      = tipo      === "todos"  || v.tipo      === tipo;
    const coincideCondicion = condicion === "todos"  || v.condicion === condicion;
    const coincideMarca     = marca     === "todas"  || v.brand     === marca;
    return coincideTipo && coincideCondicion && coincideMarca;
  });
}

/**
 * Devuelve las marcas disponibles según los filtros activos.
 */
function obtenerMarcasFiltradas({ tipo = "todos", condicion = "todos" } = {}) {
  const vehiculos = filtrarVehiculos({ tipo, condicion });
  const brands = [...new Set(vehiculos.map((v) => v.brand))];
  return brands.sort();
}

/**
 * Formatea el precio en pesos argentinos.
 */
function formatearPrecio(precio) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(precio);
}

export {
  obtenerTodasLasMarcas,
  obtenerTodosLosVehiculos,
  obtenerPrimerosVehiculos,
  obtenerNombreCompletoVehiculo,
  obtenerVehiculosPorMarca,
  filtrarVehiculos,
  obtenerMarcasFiltradas,
  formatearPrecio,
  LISTA_VEHICULOS
};