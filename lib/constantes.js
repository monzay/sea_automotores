const INFO_NEGOCIO = {
  name: "SEA AUTOMOTORES",
  phone: "5493884726067",
  whatsapp: "5493884726067",
  address: "Avenida Parroco Marshke 2706 esquina Luis Burela",
  city: "San Salvador de Jujuy",
  province: "Jujuy",
  postalCode: "Y4600",
  fullAddress: "Avenida Parroco Marshke 2706 esquina Luis Burela, Y4600 San Salvador de Jujuy, Jujuy",
  hours: {
    weekdays: "Lunes a Viernes: 9:00 - 21:00",
    saturday: "S\xE1bados: 9:00 - 15:00",
    sunday: "Domingos: Cerrado"
  },
  features: [
    "Aceptamos veh\xEDculos como parte de pago",
    "Financiamiento a tu medida",
    "Garant\xEDa en todos nuestros veh\xEDculos"
  ]
};
const ASESORES = [
  { id: 4, nombre: "V\xEDctor", telefono: "5493885015911" },
  { id: 9, nombre: "Aquiles", telefono: "5493885181318" },
  { id: 10, nombre: "Joaquin", telefono: "5493886036331" },
  { id: 11, nombre: "Benjamin", telefono: "5493884378987" },
  { id: 12, nombre: "3885 21-4471", telefono: "5493885214471" },
  { id: 13, nombre: "3884 56-9476", telefono: "5493884569476" },
  { id: 14, nombre: "3885 79-3537", telefono: "5493885793537" },
  { id: 15, nombre: "3883 14-6364", telefono: "5493883146364" },
  { id: 16, nombre: "3884 66-9628", telefono: "5493884669628" },
  { id: 17, nombre: "3885 21-8811", telefono: "5493885218811" },
];

function obtenerUrlWhatsApp(message) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${INFO_NEGOCIO.whatsapp}?text=${encodedMessage}`;
}
function obtenerUrlWhatsAppAsesor(asesor, mensaje) {
  const encodedMessage = encodeURIComponent(mensaje);
  return `https://wa.me/${asesor.telefono}?text=${encodedMessage}`;
}
function obtenerUrlWhatsAppPredeterminada() {
  const message = `Hola Sea Automotores! Me gustar\xEDa recibir m\xE1s informaci\xF3n sobre los veh\xEDculos disponibles.`;
  return obtenerUrlWhatsApp(message);
}
function obtenerUrlWhatsAppVehiculo(brand, model, year) {
  const message = `Hola Sea Automotores! Estoy interesado en el ${brand} ${model} ${year}. \xBFPodr\xEDan darme m\xE1s informaci\xF3n?`;
  return obtenerUrlWhatsApp(message);
}
const ENLACES_NAVEGACION = [
  { name: "Cat\xE1logo", href: "#catalogo" },
  { name: "Servicios", href: "#servicios" },
  { name: "Testimonios", href: "#testimonios" },
  { name: "Contacto", href: "#contacto" }
];
const ENLACES_PIE = {
  Navegaci\u00F3n: [
    { name: "Cat\xE1logo", href: "#catalogo" },
    { name: "Servicios", href: "#servicios" },
    { name: "Testimonios", href: "#testimonios" },
    { name: "Contacto", href: "#contacto" }
  ],
  Servicios: [
    { name: "Financiamiento", href: "#servicios" },
    { name: "Tasaci\xF3n", href: "#servicios" },
  ],
  Marcas: [
    { name: "Toyota", href: "#catalogo" },
    { name: "Volkswagen", href: "#catalogo" },
    { name: "Ford", href: "#catalogo" },
    { name: "Honda", href: "#catalogo" }
  ]
};
const ENLACES_SOCIALES = [
  { name: "Instagram", href: "#" },
  { name: "Facebook", href: "#" },
  { name: "Tik tok", href: `` }
];
export {
  INFO_NEGOCIO,
  ASESORES,
  ENLACES_PIE,
  ENLACES_NAVEGACION,
  ENLACES_SOCIALES,
  obtenerUrlWhatsAppPredeterminada,
  obtenerUrlWhatsAppVehiculo,
  obtenerUrlWhatsAppAsesor,
};

