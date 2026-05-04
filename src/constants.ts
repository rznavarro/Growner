export const SERVICES = [
  {
    id: 'vender',
    title: 'Quiero vender mi propiedad',
    description: 'Publicamos, acompañamos y cerramos la venta por ti.',
    icon: 'Home',
  },
  {
    id: 'comprar',
    title: 'Quiero comprar una propiedad',
    description: 'Te ayudamos a encontrar la propiedad ideal y negociar el mejor precio.',
    icon: 'Search',
  },
  {
    id: 'acompanamiento',
    title: 'Necesito acompañamiento como comprador',
    description: 'Un asesor que trabaja solo para ti, no para el vendedor.',
    icon: 'UserCheck',
  },
  {
    id: 'hipotecario',
    title: '¿Saber si califico para crédito hipotecario?',
    description: 'Evalúate gratis antes de buscar propiedades.',
    icon: 'Wallet',
  },
];

export const PROPERTIES = [
  {
    id: 1,
    title: 'Casa Moderna en Lo Barnechea',
    price: 'UF 22.500',
    location: 'Lo Barnechea, Santiago',
    beds: 4,
    baths: 4,
    size: '280',
    type: 'Venta',
    image: 'https://images.unsplash.com/photo-1600585154340-be6199f7d009?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Departamento Vista Panorámica',
    price: 'UF 11.200',
    location: 'Vitacura, Santiago',
    beds: 2,
    baths: 2,
    size: '120',
    type: 'Venta',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Exclusiva Propiedad Las Condes',
    price: 'UF 18.900',
    location: 'Las Condes, Santiago',
    beds: 3,
    baths: 3,
    size: '185',
    type: 'Arriendo',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2047&auto=format&fit=crop',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ximena Campero',
    role: 'Vendedora',
    text: 'Increíble servicio. Mi propiedad se vendió en menos de un mes y siempre me sentí acompañada en el proceso.',
    stars: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ximena',
  },
  {
    id: 2,
    name: 'Evelyn Cademartori',
    role: 'Compradora',
    text: 'El acompañamiento al comprador fue clave para encontrar nuestro hogar sin estrés. Los recomiendo totalmente.',
    stars: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Evelyn',
  },
  {
    id: 3,
    name: 'Pablo Díaz',
    role: 'Inversionista',
    text: 'Transparencia total en cada paso. Growner no es como las demás inmobiliarias, realmente se preocupan por tus intereses.',
    stars: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pablo',
  },
  {
    id: 4,
    name: 'David Peragallo',
    role: 'Vendedor',
    text: 'Profesionalismo de alto nivel. Me ayudaron con todo el papeleo legal y la negociación final fue excelente.',
    stars: 5,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
  },
];

export const TEAM = [
  {
    id: 1,
    name: 'Andrés García',
    role: 'Fundador & Director',
    description: 'Especialista en mercado de lujo con más de 15 años de experiencia en el sector inmobiliario.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop',
    linkedin: '#',
  },
  {
    id: 2,
    name: 'María José Salas',
    role: 'Senior Property Advisor',
    description: 'Experta en Vitacura y Las Condes, enfocada en brindar una experiencia de compra sin fricciones.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop',
    linkedin: '#',
  },
  {
    id: 3,
    name: 'Cristian Valdés',
    role: 'Asesor Inmobiliario',
    description: 'Especialista en tasaciones y negociación estratégica para obtener el mejor retorno para el vendedor.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
    linkedin: '#',
  },
];

export const FAQS = [
  {
    question: '¿Cuánto cobra Growner por sus servicios?',
    answer: 'Nuestra comisión es transparente y competitiva, variando según el servicio (venta, compra o acompañamiento). Te invitamos a una reunión inicial para explicarte los detalles sin compromiso.',
  },
  {
    question: '¿Cuánto tiempo tarda en venderse una propiedad?',
    answer: 'Depende de la ubicación y el precio, pero en promedio nuestras propiedades en el sector oriente se venden en un plazo de 60 a 90 días gracias a nuestro marketing dirigido.',
  },
  {
    question: '¿Qué es el servicio de Acompañamiento al Comprador?',
    answer: 'Es un servicio donde trabajamos exclusivamente para ti como comprador. Buscamos propiedades, filtramos, coordinamos visitas y negociamos por ti para asegurar el mejor precio y condiciones legales.',
  },
  {
    question: '¿Puedo comprar sin un crédito hipotecario aprobado?',
    answer: 'Sí, pero siempre recomendamos tener al menos una pre-aprobación para ser tomados en serio en las negociaciones. Nosotros te ayudamos con la evaluación gratuita inicial.',
  },
  {
    question: '¿En qué comunas operan?',
    answer: 'Nuestra especialidad es el sector oriente de la Región Metropolitana: Lo Barnechea, Vitacura, Las Condes, La Reina y Providencia.',
  },
  {
    question: '¿Cómo funciona la Vitrina de Compradores?',
    answer: 'Es una plataforma donde publicas exactamente lo que buscas. En lugar de buscar tú, los vendedores y otros corredores que tienen lo que necesitas te contactan directamente.',
  },
];
