export interface Vehicle {
  id: string;
  name: string;
  price: string;
  seats: string;
  transmission: string;
  fuel: string;
  category: string[];
  image: string;
  available: boolean;
}

export interface SparePart {
  id: string;
  name: string;
  category: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  image: string;
}

export const vehicles: Vehicle[] = [
  {
    id: 'toyota-camry',
    name: 'Toyota Camry',
    price: '₦45,000/day',
    seats: '4 Seats',
    transmission: 'Automatic',
    fuel: 'Petrol',
    category: ['Sedan'],
    image: '/assets/toyota-camry.jpg',
    available: true,
  },
  {
    id: 'toyota-corolla',
    name: 'Toyota Corolla',
    price: '₦38,000/day',
    seats: '4 Seats',
    transmission: 'Automatic',
    fuel: 'Petrol',
    category: ['Sedan'],
    image: '/assets/toyota-corolla.jpg',
    available: true,
  },
  {
    id: 'lexus-rx350',
    name: 'Lexus RX 350',
    price: '₦85,000/day',
    seats: '5 Seats',
    transmission: 'Automatic',
    fuel: 'Petrol',
    category: ['SUV', 'Luxury'],
    image: '/assets/lexus-rx350.jpg',
    available: true,
  },
  {
    id: 'toyota-prado',
    name: 'Toyota Land Cruiser Prado',
    price: '₦95,000/day',
    seats: '7 Seats',
    transmission: 'Automatic',
    fuel: 'Petrol',
    category: ['SUV', 'Luxury'],
    image: '/assets/toyota-prado.jpg',
    available: true,
  },
  {
    id: 'toyota-hiace',
    name: 'Toyota Hiace Bus',
    price: '₦75,000/day',
    seats: '15 Seats',
    transmission: 'Manual',
    fuel: 'Diesel',
    category: ['Bus'],
    image: '/assets/toyota-hiace.jpg',
    available: true,
  },
  {
    id: 'toyota-coaster',
    name: 'Toyota Coaster Bus',
    price: '₦110,000/day',
    seats: '30 Seats',
    transmission: 'Manual',
    fuel: 'Diesel',
    category: ['Bus'],
    image: '/assets/toyota-coaster.jpg',
    available: true,
  },
  {
    id: 'mitsubishi-canter',
    name: 'Mitsubishi Canter Truck',
    price: '₦120,000/day',
    seats: '3 Tons',
    transmission: 'Manual',
    fuel: 'Diesel',
    category: ['Truck'],
    image: '/assets/mitsubishi-canter.jpg',
    available: true,
  },
  {
    id: 'mercedes-sclass',
    name: 'Mercedes-Benz S-Class',
    price: '₦150,000/day',
    seats: '4 Seats',
    transmission: 'Automatic',
    fuel: 'Petrol',
    category: ['Luxury'],
    image: '/assets/mercedes-sclass.jpg',
    available: true,
  },
];

export const featuredVehicles = vehicles.slice(0, 4);

export const spareParts: SparePart[] = [
  { id: '1', name: 'Disc Brake Pads', category: 'Brake System', image: '/assets/part-brake-pads.jpg' },
  { id: '2', name: 'Engine Oil Filter', category: 'Filters', image: '/assets/part-oil-filter.jpg' },
  { id: '3', name: 'Spark Plugs (Set of 4)', category: 'Engine Parts', image: '/assets/part-spark-plug.jpg' },
  { id: '4', name: 'Engine Air Filter', category: 'Filters', image: '/assets/part-air-filter.jpg' },
  { id: '5', name: 'Shock Absorber', category: 'Suspension', image: '/assets/part-shock-absorber.jpg' },
  { id: '6', name: 'Headlight Assembly', category: 'Body Parts', image: '/assets/part-headlight.jpg' },
  { id: '7', name: 'Car Battery (12V)', category: 'Electrical', image: '/assets/part-battery.jpg' },
  { id: '8', name: 'Alternator', category: 'Electrical', image: '/assets/part-alternator.jpg' },
  { id: '9', name: 'Radiator', category: 'Engine Parts', image: '/assets/part-radiator.jpg' },
  { id: '10', name: 'Side Mirror Assembly', category: 'Body Parts', image: '/assets/part-side-mirror.jpg' },
  { id: '11', name: 'Wiper Blades (Pair)', category: 'Accessories', image: '/assets/part-wiper-blades.jpg' },
  { id: '12', name: 'Tie Rod End', category: 'Suspension', image: '/assets/part-tie-rod.jpg' },
];

export const partCategories = ['All Parts', 'Engine Parts', 'Brake System', 'Electrical', 'Filters', 'Suspension', 'Body Parts', 'Accessories'];

export const testimonials: Testimonial[] = [
  {
    quote: "SWEET FRAGRANCE LTD made our company retreat seamless. The bus was clean, the driver was professional, and everything was on time. Highly recommended!",
    author: "Adebayo Ogunlesi",
    role: "HR Manager, Lagos",
  },
  {
    quote: "I've rented from them multiple times for business trips. Their cars are always in excellent condition, and the booking process is incredibly smooth.",
    author: "Chioma Nwosu",
    role: "Business Consultant, Abuja",
  },
  {
    quote: "Their logistics service saved us during a critical supply run. Fast, reliable, and the tracking updates gave us peace of mind throughout.",
    author: "Emeka Obi",
    role: "Operations Director, Port Harcourt",
  },
  {
    quote: "I purchased spare parts for my Toyota and the quality was genuine. The staff was knowledgeable and helped me find exactly what I needed.",
    author: "Fatima Ibrahim",
    role: "Vehicle Owner, Kano",
  },
  {
    quote: "The car hiring service with a driver was perfect for my wedding day. Elegant vehicle, courteous driver — everything was flawless.",
    author: "Ngozi Adeyemi",
    role: "Event Planner, Lagos",
  },
  {
    quote: "We've been using their logistics for over a year now. Consistent, professional, and their pricing is very competitive. A true partner.",
    author: "Olumide Bakare",
    role: "CEO, FastTrack Logistics",
  },
];

export const servicesList = [
  {
    id: 'rental',
    title: 'Car Rental',
    description: 'Flexible daily, weekly, and monthly rental plans. Well-maintained vehicles for business trips, events, and personal use.',
    features: [
      'Wide range of sedans, SUVs, and buses',
      'Comprehensive insurance coverage included',
      '24/7 roadside assistance',
      'Flexible pickup and drop-off locations',
      'No hidden charges — transparent pricing',
    ],
    image: '/assets/images/new-img8.png',
  },
  {
    id: 'hiring',
    title: 'Car Hiring with Driver',
    description: 'Hire a vehicle with a professional, experienced driver for airport transfers, corporate events, weddings, and special occasions.',
    features: [
      'Uniformed, courteous, and trained drivers',
      'Punctual airport pickup and drop-off',
      'Corporate event transportation',
      'Wedding and special occasion packages',
      'Available for hourly, daily, or extended hire',
    ],
    image: '/assets/images/new-img5.png',
  },
  {
    id: 'logistics',
    title: 'Logistics & Delivery',
    description: 'From express parcel delivery to bulk cargo haulage, our logistics division handles it all. We ensure your goods reach their destination safely and on schedule.',
    features: [
      'Express same-day delivery within Lagos',
      'Interstate haulage and freight services',
      'Bulk cargo and palletized goods transport',
      'Real-time tracking and updates',
      'Dedicated account management for corporate clients',
    ],
    image: '/assets/service-logistics.jpg',
  },
  {
    id: 'sales',
    title: 'Vehicle Sales',
    description: 'Browse our selection of quality new and certified pre-owned vehicles. Every car undergoes a thorough inspection before sale.',
    features: [
      'Certified pre-owned vehicles',
      'Thorough multi-point inspection',
      'Flexible payment options',
      'After-sales support and maintenance',
      'Vehicle history and documentation transparency',
    ],
    image: '/assets/service-sales.jpg',
  },
  {
    id: 'parts',
    title: 'Spare Parts Sales',
    description: 'We stock genuine spare parts and accessories for all major vehicle brands. From routine maintenance parts to specialized components.',
    features: [
      'Genuine OEM and quality aftermarket parts',
      'Parts for Toyota, Honda, Lexus, Mercedes, and more',
      'Expert guidance in part selection',
      'Nationwide delivery available',
      'Warranty on all parts sold',
    ],
    image: '/assets/service-parts.jpg',
  },
];

export const faqs = [
  {
    q: "How do I book a vehicle?",
    a: "You can book a vehicle by filling out our online booking form, calling our office directly, or sending us a WhatsApp message. Our team will confirm your booking within 30 minutes during business hours."
  },
  {
    q: "What documents do I need to rent a car?",
    a: "You'll need a valid driver's license, a government-issued ID (national ID, international passport, or driver's license), and a refundable security deposit. Corporate clients may provide a letter of authorization."
  },
  {
    q: "Do your rental prices include fuel?",
    a: "Our rental rates do not include fuel. Vehicles are provided with a partial tank, and you are expected to return them at the same fuel level. Fuel charges apply for shortfalls."
  },
  {
    q: "Can I hire a car with a driver?",
    a: "Yes! We offer car hiring services with professional, uniformed drivers for airport transfers, corporate events, weddings, and other occasions. This can be arranged via our booking form or by phone."
  },
  {
    q: "Do you offer interstate logistics services?",
    a: "Absolutely. Our logistics services cover all major cities in Nigeria. We handle express deliveries, bulk cargo, and palletized goods transport with tracking updates provided throughout the journey."
  },
  {
    q: "Are your spare parts genuine?",
    a: "Yes, we stock genuine OEM parts as well as high-quality aftermarket alternatives. All parts come with a warranty, and our team can help you select the right part for your specific vehicle model."
  },
  {
    q: "What is your cancellation policy?",
    a: "Cancellations made 24 hours before the scheduled service receive a full refund. Cancellations within 24 hours may incur a partial fee. Please contact us for specific details."
  },
];
