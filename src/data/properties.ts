export interface Property {
  id: string;
  title: string;
  type: string;
  location: string;
  img: string;
  price: string;
  priceValue: number;
  status: string;
  bedrooms: number;
  bathrooms: number;
  size: string;
  description: string[];
  features: string[];
  tagline: string;
}

export const properties: Property[] = [
  {
    id: "01",
    title: "Modern 4-Bedroom Luxury Duplex",
    type: "Duplex",
    location: "Independence Layout, Enugu",
    img: "/images/properties/property-01.jpg",
    price: "₦125,000,000",
    priceValue: 125000000,
    status: "For Sale",
    bedrooms: 4,
    bathrooms: 5,
    size: "550m²",
    tagline: "A stunning modern duplex in Enugu's most prestigious neighborhood.",
    description: [
      "This exquisite 4-bedroom luxury duplex sits in the heart of Independence Layout, Enugu's most sought-after residential district. The property features a commanding two-story design with floor-to-ceiling windows that flood the interior with natural light.",
      "The master suite includes a private balcony, walk-in closet, and en-suite bathroom with premium fixtures. Three additional bedrooms each have their own bathrooms. The open-plan living area flows seamlessly into a gourmet kitchen with granite countertops and custom cabinetry.",
    ],
    features: [
      "4 spacious bedrooms with en-suite bathrooms",
      "Gourmet kitchen with granite countertops",
      "Private compound with automated gate",
      "2-car covered parking",
      "24/7 security and CCTV surveillance",
      "POP ceiling finishing throughout",
      "Solar power backup system",
      "Water treatment plant",
    ],
  },
  {
    id: "02",
    title: "Enugu Luxury Residences",
    type: "Apartment",
    location: "GRA Phase 2, Enugu",
    img: "/images/properties/property-02.jpg",
    price: "₦45,000,000",
    priceValue: 45000000,
    status: "For Sale",
    bedrooms: 3,
    bathrooms: 3,
    size: "280m²",
    tagline: "Premium apartments in a secure, gated community with modern amenities.",
    description: [
      "The Enugu Luxury Residences offer an unparalleled living experience in GRA Phase 2. Each apartment is designed with contemporary aesthetics and functional elegance, featuring open-plan layouts that maximize space and light.",
      "Residents enjoy access to a shared swimming pool, fully equipped gym, and landscaped gardens. The development features 24-hour power, water supply, and professional estate management.",
    ],
    features: [
      "3 bedrooms with built-in wardrobes",
      "Open-plan living and dining area",
      "Fitted kitchen with cabinets",
      "Swimming pool and gym access",
      "24-hour power and water supply",
      "Dedicated parking space",
      "Elevator access",
      "Intercom system",
    ],
  },
  {
    id: "03",
    title: "Prime Commercial Office Complex",
    type: "Commercial Property",
    location: "Trans-Ekulu, Enugu",
    img: "/images/properties/property-03.jpg",
    price: "₦350,000,000",
    priceValue: 350000000,
    status: "For Sale",
    bedrooms: 0,
    bathrooms: 12,
    size: "2,500m²",
    tagline: "A modern commercial complex ideal for corporate headquarters or mixed-use development.",
    description: [
      "This prime commercial office complex in Trans-Ekulu represents a landmark investment opportunity. The building features modern glass-and-steel architecture with flexible floor plates suitable for various commercial uses.",
      "With ample parking, high-speed elevator access, and full backup power systems, this property meets the demands of today's businesses. The location offers excellent road access and visibility.",
    ],
    features: [
      "12 office suites across 4 floors",
      "Conference rooms on each floor",
      "Reception lobby with security",
      "Ample parking for 50+ vehicles",
      "High-speed elevators",
      "Full power backup with generators",
      "Central air conditioning",
      "Fiber-optic internet ready",
    ],
  },
  {
    id: "04",
    title: "Presidential Villa with Pool",
    type: "Villa",
    location: "New Haven, Enugu",
    img: "/images/properties/property-04.jpg",
    price: "₦280,000,000",
    priceValue: 280000000,
    status: "For Sale",
    bedrooms: 5,
    bathrooms: 6,
    size: "1,200m²",
    tagline: "An extraordinary villa featuring a private pool and expansive grounds.",
    description: [
      "This magnificent presidential villa in New Haven sets a new standard for luxury living in Enugu. The property sits on over 1,200 square meters of landscaped grounds featuring a private swimming pool, gazebo, and outdoor entertainment area.",
      "The interior boasts imported marble flooring, custom woodwork, and designer lighting fixtures. A separate guest chalet and staff quarters provide additional accommodation.",
    ],
    features: [
      "5 bedrooms including master suite",
      "Private swimming pool",
      "Guest chalet with 2 rooms",
      "Staff quarters",
      "Covered terrace for entertaining",
      "Landscaped gardens",
      "Automated gate and intercom",
      "CCTV security system",
    ],
  },
  {
    id: "05",
    title: "Modern 3-Bedroom Bungalow",
    type: "Apartment",
    location: "Thinkers Corner, Enugu",
    img: "/images/properties/property-05.jpg",
    price: "₦38,000,000",
    priceValue: 38000000,
    status: "For Sale",
    bedrooms: 3,
    bathrooms: 3,
    size: "320m²",
    tagline: "A charming family bungalow in a peaceful, developing neighborhood.",
    description: [
      "This beautifully designed 3-bedroom bungalow in Thinkers Corner offers comfortable family living at an affordable price point. The single-story layout ensures easy accessibility while maximizing the use of space.",
      "The property features a covered front porch, spacious living room, dining area, and a well-appointed kitchen. All bedrooms are generously sized with the master bedroom featuring an en-suite bathroom.",
    ],
    features: [
      "3 bedrooms, master with en-suite",
      "Spacious living and dining areas",
      "Fitted kitchen",
      "Covered carport for 2 vehicles",
      "Fenced compound with gate",
      "Borehole water supply",
      "Constant power supply area",
      "Close proximity to major roads",
    ],
  },
  {
    id: "06",
    title: "Prime Development Land",
    type: "Land",
    location: "Emene, Enugu",
    img: "/images/properties/property-06.jpg",
    price: "₦15,000,000",
    priceValue: 15000000,
    status: "For Sale",
    bedrooms: 0,
    bathrooms: 0,
    size: "1,800m²",
    tagline: "Strategically located land perfect for residential or commercial development.",
    description: [
      "This prime parcel of land in Emene presents an excellent investment opportunity for developers and individuals looking to build their dream property. The land is fully surveyed with valid documentation and deed of assignment.",
      "Located in a rapidly developing area with good road access and proximity to essential amenities including schools, markets, and healthcare facilities. The terrain is level and ready for immediate development.",
    ],
    features: [
      "1,800 square meters of dry land",
      "Registered survey and deed",
      "Accessible paved road frontage",
      "Electricity connection available",
      "Close to Emene industrial layout",
      "10 minutes from Enugu city center",
      "Suitable for residential or commercial",
      "Fast-appreciating area",
    ],
  },
];

export const propertyTypes = [
  "All",
  "Apartment",
  "Duplex",
  "Villa",
  "Land",
  "Office Space",
  "Warehouse",
  "Commercial Property",
];

export const locations = [
  "All Locations",
  "Independence Layout",
  "GRA Phase 2",
  "Trans-Ekulu",
  "New Haven",
  "Thinkers Corner",
  "Emene",
];

export const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under ₦50M", min: 0, max: 50000000 },
  { label: "₦50M - ₦100M", min: 50000000, max: 100000000 },
  { label: "₦100M - ₦200M", min: 100000000, max: 200000000 },
  { label: "₦200M+", min: 200000000, max: Infinity },
];
