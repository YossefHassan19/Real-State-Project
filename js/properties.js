const properties = [
  {
    id: 1, name: "Modern Luxury Estate", type: "House", price: 2850000,
    beds: 4, baths: 3.5, area: 6720, address: "1234 Sunset Boulevard, Los Angeles, CA 90026",
    image: "./images/luxury-estate.png", agent: "John Mitchell", avatar: "avatar-2.jpg",
    badge: "Featured", photos: 24,
    description: "A contemporary estate with expansive living spaces, a private pool, and landscaped outdoor areas.",
    features: ["Private pool", "Landscaped garden", "Open-plan living"]
  },
  {
    id: 2, name: "Downtown Penthouse", type: "Apartment", price: 1425000,
    beds: 3, baths: 2.5, area: 2192, address: "789 Metropolitan Ave, New York, NY 10001",
    image: "./images/penthouse.png", agent: "Emily Rodriguez", avatar: "avatar-5.jpg",
    badge: "New Listing", photos: 18,
    description: "An elegant city penthouse with floor-to-ceiling windows and panoramic skyline views.",
    features: ["City views", "Floor-to-ceiling windows", "Modern kitchen"]
  },
  {
    id: 3, name: "Family Suburban Home", type: "House", price: 875000,
    beds: 5, baths: 4, area: 3845, address: "456 Palm Tree Lane, Miami, FL 33101",
    image: "./images/family-home.png", agent: "Michael Chen", avatar: "avatar-3.jpg",
    badge: "Price Drop", photos: 32,
    description: "A welcoming family home with a spacious front porch, generous bedrooms, and a quiet neighborhood setting.",
    features: ["Front porch", "Family room", "Garden"]
  },
  {
    id: 4, name: "Oakwood Modern Residence", type: "House", price: 2450000,
    beds: 4, baths: 3, area: 3200, address: "1820 Oakwood Avenue, Los Angeles, CA 90049",
    image: "./images/reference-exterior-1.jpg", agent: "Sarah Parker", avatar: "avatar-1.jpg",
    badge: "Featured", photos: 1,
    description: "A modern residence with warm timber finishes, broad windows, and a private garden.",
    features: ["Private garden", "Timber finishes", "Outdoor terrace"]
  },
  {
    id: 5, name: "Pacific View Villa", type: "House", price: 3850000,
    beds: 5, baths: 4, area: 4600, address: "720 Pacific Coast Highway, Los Angeles, CA 90272",
    image: "./images/hero.png", agent: "John Mitchell", avatar: "avatar-2.jpg",
    badge: "Luxury", photos: 1,
    description: "A striking villa with open living areas, large windows, and generous outdoor spaces.",
    features: ["Ocean views", "Private terrace", "Large living room"]
  },
  {
    id: 6, name: "Westside Contemporary", type: "House", price: 1795000,
    beds: 3, baths: 2, area: 2450, address: "315 Westside Drive, Los Angeles, CA 90025",
    image: "./images/reference-property-4.jpg", agent: "Emily Rodriguez", avatar: "avatar-5.jpg",
    badge: "New Listing", photos: 1,
    description: "Clean architectural lines meet bright interiors in this contemporary home with a landscaped yard.",
    features: ["Landscaped yard", "Covered patio", "Open layout"]
  },
  {
    id: 7, name: "Canyon Light Residence", type: "Apartment", price: 1120000,
    beds: 3, baths: 2, area: 1850, address: "90 Canyon Street, New York, NY 10012",
    image: "./images/reference-property-1.jpg", agent: "Sarah Parker", avatar: "avatar-1.jpg",
    badge: "Featured", photos: 1,
    description: "A light-filled residence with a spacious living room, contemporary finishes, and a welcoming kitchen.",
    features: ["Bright interiors", "Modern kitchen", "Open living area"]
  },
  {
    id: 8, name: "Harbor Living Suite", type: "Condo", price: 695000,
    beds: 2, baths: 2, area: 1420, address: "240 Harbor Street, Miami, FL 33131",
    image: "./images/reference-property-2.jpg", agent: "Michael Chen", avatar: "avatar-3.jpg",
    badge: "New Listing", photos: 1,
    description: "A comfortable harbor-area suite with a large living space and warm contemporary details.",
    features: ["Open living area", "Modern fixtures", "Flexible layout"]
  },
  {
    id: 9, name: "Garden Terrace Apartment", type: "Apartment", price: 620000,
    beds: 2, baths: 1.5, area: 1280, address: "42 Garden Terrace, New York, NY 10003",
    image: "./images/reference-exterior-2.jpg", agent: "Emily Rodriguez", avatar: "avatar-5.jpg",
    badge: "Featured", photos: 1,
    description: "An inviting apartment with a bright kitchen, elegant cabinetry, and a practical layout.",
    features: ["Breakfast island", "Contemporary kitchen", "Natural light"]
  },
  {
    id: 10, name: "Seabreeze Townhouse", type: "Townhouse", price: 985000,
    beds: 3, baths: 2.5, area: 2150, address: "18 Seabreeze Lane, Miami, FL 33139",
    image: "./images/reference-exterior-3.jpg", agent: "John Mitchell", avatar: "avatar-2.jpg",
    badge: "New Listing", photos: 1,
    description: "A peaceful townhouse with spacious bedrooms, soft natural light, and modern finishes.",
    features: ["Primary suite", "Modern finishes", "Quiet interiors"]
  },
  {
    id: 11, name: "Solana Interior Residence", type: "Apartment", price: 795000,
    beds: 2, baths: 2, area: 1460, address: "530 Solana Avenue, New York, NY 10014",
    image: "./images/reference-property-5.jpg", agent: "Sarah Parker", avatar: "avatar-1.jpg",
    badge: "Featured", photos: 1,
    description: "A thoughtfully finished apartment with an airy dining area and warm architectural details.",
    features: ["Dining area", "Warm finishes", "Open layout"]
  },
  {
    id: 12, name: "Cypress Courtyard House", type: "House", price: 1320000,
    beds: 3, baths: 3, area: 2180, address: "260 Cypress Court, Los Angeles, CA 90027",
    image: "./images/reference-property-6.jpg", agent: "Michael Chen", avatar: "avatar-3.jpg",
    badge: "Luxury", photos: 1,
    description: "A distinctive modern house with a welcoming courtyard and versatile living spaces.",
    features: ["Private courtyard", "Modern exterior", "Flexible rooms"]
  },
  {
    id: 13, name: "Miami Vista Villa", type: "House", price: 3200000,
    beds: 5, baths: 4.5, area: 5100, address: "845 Vista Drive, Miami, FL 33132",
    image: "./images/menu-villa.jpg", agent: "John Mitchell", avatar: "avatar-2.jpg",
    badge: "Luxury", photos: 1,
    description: "A sleek villa with a pool terrace and bright interiors designed for indoor-outdoor living.",
    features: ["Pool terrace", "Wide windows", "Private garden"]
  },
  {
    id: 14, name: "Willow Park Residence", type: "Townhouse", price: 740000,
    beds: 3, baths: 2, area: 1690, address: "71 Willow Park Way, New York, NY 10011",
    image: "./images/reference-property-3.jpg", agent: "Emily Rodriguez", avatar: "avatar-5.jpg",
    badge: "New Listing", photos: 1,
    description: "A contemporary residence with a sheltered garden and a comfortable layout for everyday life.",
    features: ["Garden", "Covered entry", "Contemporary design"]
  },
  {
    id: 15, name: "Metropolitan Corner Condo", type: "Condo", price: 540000,
    beds: 2, baths: 2, area: 1190, address: "108 Madison Street, Miami, FL 33130",
    image: "./images/renting.png", agent: "Sarah Parker", avatar: "avatar-1.jpg",
    badge: "Featured", photos: 1,
    description: "A stylish condo with an open living area and refined finishes in a convenient city location.",
    features: ["Open living area", "Modern finishes", "City location"]
  }
];
