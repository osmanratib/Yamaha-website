export interface Bike {
  slug: string;
  name: string;
  series: "Supersport" | "Naked" | "Commuter" | "Scooter";
  price: number; // in BDT
  accentColor: string;
  image: string;
  engine: {
    cc: number;
    type: string;
    ps: number;
    nm: number;
  };
  weight: number; // kg
  fuelTank: number; // litres
  mileage?: number; // km per litre
  abs: boolean;
  colors: {
    name: string;
    hex: string;
    image: string;
  }[];
  features: {
    title: string;
    text: string;
  }[];
  gallery: string[];
}

export const BIKES: Bike[] = [
  {
    slug: "r15-v4",
    name: "Yamaha R15 V4",
    series: "Supersport",
    price: 595000,
    accentColor: "#0044cc",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop",
    engine: {
      cc: 155,
      type: "Liquid-cooled, 4-stroke, SOHC, 4-valve VVA",
      ps: 18.4,
      nm: 14.2,
    },
    weight: 142,
    fuelTank: 11,
    mileage: 45,
    abs: true,
    colors: [
      { name: "Racing Blue", hex: "#0044cc", image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop" },
      { name: "Metallic Red", hex: "#cc1122", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop" },
      { name: "Dark Knight", hex: "#1a1a1a", image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1000&auto=format&fit=crop" },
    ],
    features: [
      { title: "Variable Valve Actuation (VVA)", text: "Provides linear acceleration and punch across both low and high RPM bands." },
      { title: "Quick Shifter & Traction Control", text: "Clutchless seamless upshifts coupled with lean-safe rear wheel slip prevention." },
      { title: "Upside Down (USD) Forks", text: "Exceptional front-end stability under hard braking and apex carving." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    slug: "mt-15-v2",
    name: "Yamaha MT-15 V2",
    series: "Naked",
    price: 525000,
    accentColor: "#00c8ff",
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1000&auto=format&fit=crop",
    engine: {
      cc: 155,
      type: "Liquid-cooled, 4-stroke, SOHC, 4-valve VVA",
      ps: 18.4,
      nm: 14.1,
    },
    weight: 139,
    fuelTank: 10,
    mileage: 48,
    abs: true,
    colors: [
      { name: "Cyan Storm", hex: "#00c8ff", image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1000&auto=format&fit=crop" },
      { name: "Ice Fluo-Vermillion", hex: "#e63946", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop" },
      { name: "Metallic Black", hex: "#111111", image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop" },
    ],
    features: [
      { title: "Hyper Naked Styling", text: "Bi-functional LED headlight resembling the Dark Side of Japan predator gaze." },
      { title: "Deltabox Frame", text: "Optimal rigidity balance for razor-sharp inner-city flickability." },
      { title: "Dual Channel ABS", text: "Superior control under panic stops on Dhaka's unpredictable roads." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    slug: "fzs-v4-deluxe",
    name: "Yamaha FZS-FI V4 Deluxe",
    series: "Commuter",
    price: 330000,
    accentColor: "#e63946",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop",
    engine: {
      cc: 149,
      type: "Air-cooled, 4-stroke, SOHC, 2-valve Blue Core",
      ps: 12.4,
      nm: 13.3,
    },
    weight: 136,
    fuelTank: 13,
    mileage: 52,
    abs: true,
    colors: [
      { name: "Metallic Grey", hex: "#555555", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop" },
      { name: "Majesty Red", hex: "#990000", image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop" },
    ],
    features: [
      { title: "Traction Control System", text: "Segment-first electronic safety preventing tire slip on rain-soaked tarmac." },
      { title: "Class-D Headlight", text: "Day-bright LED beam for superior night highway visibility." },
      { title: "Y-Connect Bluetooth", text: "Phone notifications, fuel consumption tracker, and last parked location." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    slug: "r15m-carbon",
    name: "Yamaha R15M Carbon Edition",
    series: "Supersport",
    price: 660000,
    accentColor: "#9e9e9e",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop",
    engine: {
      cc: 155,
      type: "Liquid-cooled, 4-stroke, SOHC, 4-valve VVA",
      ps: 18.4,
      nm: 14.2,
    },
    weight: 141,
    fuelTank: 11,
    mileage: 44,
    abs: true,
    colors: [
      { name: "Carbon Fiber Finish", hex: "#2c2c2c", image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop" }
    ],
    features: [
      { title: "Carbon Pattern Fairing", text: "Hydro-dipped carbon texture matching the MotoGP factory YZR-M1 aesthetic." },
      { title: "Color TFT Display", text: "Track & Street mode with lap timer and gear shift indicator." },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    slug: "aerox-155",
    name: "Yamaha Aerox 155",
    series: "Scooter",
    price: 430000,
    accentColor: "#ff7700",
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1000&auto=format&fit=crop",
    engine: {
      cc: 155,
      type: "Liquid-cooled, 4-stroke, SOHC, 4-valve VVA",
      ps: 15.0,
      nm: 13.9,
    },
    weight: 126,
    fuelTank: 5.5,
    mileage: 46,
    abs: true,
    colors: [
      { name: "Racing Blue", hex: "#0044cc", image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1000&auto=format&fit=crop" },
      { name: "Metallic Black", hex: "#111111", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop" }
    ],
    features: [
      { title: "R15 Derived 155cc VVA Engine", text: "The fastest automatic maxi-sports scooter in the country." },
      { title: "External Fuel Cap", text: "Refuel without lifting the seat. Massive 24.5L underseat luggage box." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=1000&auto=format&fit=crop"
    ]
  },
  {
    slug: "saluto-125",
    name: "Yamaha Saluto 125",
    series: "Commuter",
    price: 158000,
    accentColor: "#10b981",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop",
    engine: {
      cc: 125,
      type: "Air-cooled, 4-stroke, SOHC, 2-valve Blue Core",
      ps: 8.3,
      nm: 10.1,
    },
    weight: 114,
    fuelTank: 7.6,
    mileage: 65,
    abs: false,
    colors: [
      { name: "Sparky Cyan", hex: "#06b6d4", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop" },
      { name: "Matt Green", hex: "#15803d", image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1000&auto=format&fit=crop" }
    ],
    features: [
      { title: "Ultra High Mileage (65 km/L)", text: "Blue Core combustion efficiency engineered for daily city commutes." },
      { title: "Featherweight 114 kg", text: "Effortless maneuverability in dense traffic with comfortable upright seating." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop"
    ]
  }
];
