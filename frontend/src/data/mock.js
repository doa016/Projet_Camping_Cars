export const campingCars = [
  {
    id: '1',
    name: 'Traveller 600',
    description: 'Compact et moderne',
    couchages: '2-4 couchages',
    price: 120,
    image: 'https://images.unsplash.com/photo-1655827268198-aee7f7ace729?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwzfHxtb3RvcmhvbWV8ZW58MHx8fHwxNzcwNjY5MTI3fDA&ixlib=rb-4.1.0&q=85',
    features: ['Cuisine équipée', 'Salle de bain', 'Climatisation', 'GPS intégré'],
    specifications: {
      longueur: '6.0m',
      largeur: '2.3m',
      hauteur: '2.8m',
      poids: '3500kg',
      motorisation: 'Diesel 2.3L 140ch',
      reservoir_eau: '100L',
      reservoir_carburant: '75L'
    }
  },
  {
    id: '2',
    name: 'Voyage 650',
    description: 'Confortable et spacieux',
    couchages: '4 couchages',
    price: 150,
    image: 'https://images.unsplash.com/photo-1513311068348-19c8fbdc0bb6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwxfHxtb3RvcmhvbWV8ZW58MHx8fHwxNzcwNjY5MTI3fDA&ixlib=rb-4.1.0&q=85',
    features: ['Cuisine équipée', 'Salle de bain complète', 'Climatisation', 'TV satellite', 'Grand réfrigérateur'],
    specifications: {
      longueur: '6.5m',
      largeur: '2.3m',
      hauteur: '2.9m',
      poids: '3500kg',
      motorisation: 'Diesel 2.3L 150ch',
      reservoir_eau: '120L',
      reservoir_carburant: '80L'
    }
  },
  {
    id: '3',
    name: 'Explorer 700',
    description: 'Évlopie pour ur aventure',
    couchages: '4-6 couchages',
    price: 153,
    image: 'https://images.unsplash.com/photo-1596470689751-54f9687c1b7f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwzfHxSVnxlbnwwfHx8fDE3NzA2NjkxMzJ8MA&ixlib=rb-4.1.0&q=85',
    features: ['Cuisine équipée premium', 'Salle de bain spacieuse', 'Climatisation', 'TV satellite', 'Grand réfrigérateur', 'Panneaux solaires'],
    specifications: {
      longueur: '7.0m',
      largeur: '2.3m',
      hauteur: '3.0m',
      poids: '3500kg',
      motorisation: 'Diesel 2.3L 160ch',
      reservoir_eau: '140L',
      reservoir_carburant: '90L'
    }
  },
  {
    id: '4',
    name: 'Family 750',
    description: 'Parfait pour toute la famille',
    couchages: '5-6 couchages',
    price: 180,
    image: 'https://images.unsplash.com/photo-1596470693312-9a3686a0af0f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwxfHxSVnxlbnwwfHx8fDE3NzA2NjkxMzJ8MA&ixlib=rb-4.1.0&q=85',
    features: ['Cuisine équipée premium', '2 salles de bain', 'Climatisation', 'TV satellite', 'Grand réfrigérateur', 'Panneaux solaires', 'Système audio'],
    specifications: {
      longueur: '7.5m',
      largeur: '2.3m',
      hauteur: '3.1m',
      poids: '3500kg',
      motorisation: 'Diesel 2.3L 180ch',
      reservoir_eau: '160L',
      reservoir_carburant: '100L'
    }
  },
  {
    id: '5',
    name: 'Compact 550',
    description: 'Idéal pour couples',
    couchages: '2 couchages',
    price: 95,
    image: 'https://images.unsplash.com/photo-1613142078060-88d5609458c4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHwyfHxtb3RvcmhvbWV8ZW58MHx8fHwxNzcwNjY5MTI3fDA&ixlib=rb-4.1.0&q=85',
    features: ['Kitchenette', 'Salle de bain', 'Climatisation', 'GPS'],
    specifications: {
      longueur: '5.5m',
      largeur: '2.2m',
      hauteur: '2.7m',
      poids: '3500kg',
      motorisation: 'Diesel 2.0L 120ch',
      reservoir_eau: '80L',
      reservoir_carburant: '70L'
    }
  },
  {
    id: '6',
    name: 'Luxury 800',
    description: 'Le summum du confort',
    couchages: '4-6 couchages',
    price: 220,
    image: 'https://images.unsplash.com/photo-1626680114529-3f6ffa002b80?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjd8MHwxfHNlYXJjaHw0fHxtb3RvcmhvbWV8ZW58MHx8fHwxNzcwNjY5MTI3fDA&ixlib=rb-4.1.0&q=85',
    features: ['Cuisine équipée luxe', '2 salles de bain', 'Climatisation automatique', 'TV satellite', 'Grand réfrigérateur', 'Panneaux solaires', 'Système audio premium', 'Chauffage au sol'],
    specifications: {
      longueur: '8.0m',
      largeur: '2.35m',
      hauteur: '3.2m',
      poids: '3500kg',
      motorisation: 'Diesel 3.0L 200ch',
      reservoir_eau: '200L',
      reservoir_carburant: '120L'
    }
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Marie Dupont',
    rating: 5,
    comment: 'Expérience exceptionnelle ! Le camping-car était impeccable et le service client irréprochable.',
    date: '2024-08-15',
    vehicle: 'Voyage 650'
  },
  {
    id: '2',
    name: 'Jean Martin',
    rating: 5,
    comment: 'Parfait pour notre voyage en famille. Très confortable et bien équipé.',
    date: '2024-07-22',
    vehicle: 'Explorer 700'
  },
  {
    id: '3',
    name: 'Sophie Bernard',
    rating: 4,
    comment: 'Très bon rapport qualité-prix. Je recommande vivement !',
    date: '2024-09-10',
    vehicle: 'Traveller 600'
  }
];

export const aboutContent = {
  title: 'À propos de Voyager',
  subtitle: 'Votre partenaire de confiance pour des aventures inoubliables',
  description: 'Depuis plus de 10 ans, Voyager accompagne les amoureux de la liberté et de l\'aventure dans la découverte de destinations exceptionnelles. Notre flotte de camping-cars modernes et parfaitement entretenus vous garantit confort et sécurité tout au long de votre périple.',
  mission: 'Notre mission est de rendre l\'expérience du voyage en camping-car accessible à tous, en offrant des véhicules de qualité supérieure et un service client exceptionnel.',
  values: [
    {
      title: 'Qualité',
      description: 'Tous nos véhicules sont récents, parfaitement entretenus et équipés pour votre confort.'
    },
    {
      title: 'Liberté',
      description: 'Partez quand vous voulez, où vous voulez, à votre rythme.'
    },
    {
      title: 'Service',
      description: 'Notre équipe est disponible 24/7 pour vous accompagner durant votre aventure.'
    }
  ],
  stats: [
    { number: '500+', label: 'Clients satisfaits' },
    { number: '15', label: 'Camping-cars disponibles' },
    { number: '10+', label: 'Années d\'expérience' },
    { number: '24/7', label: 'Support client' }
  ]
};

export const contactInfo = {
  email: 'info@voyagerlocation.com',
  phone: '+33 1 23 46 67 89',
  address: '123 Avenue des Voyageurs, 75001 Paris, France',
  hours: {
    weekdays: '9h00 - 19h00',
    weekend: '10h00 - 18h00'
  },
  social: {
    facebook: '#',
    instagram: '#',
    twitter: '#'
  }
};