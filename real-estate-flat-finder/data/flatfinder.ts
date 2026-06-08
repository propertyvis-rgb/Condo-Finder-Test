export type ApartmentStatus = "Available" | "Reserved" | "Sold";

export type Apartment = {
  id: string;
  number: string;
  floor: number;
  type: "Studio" | "1 Bedroom" | "2 Bedroom" | "3 Bedroom" | "Penthouse";
  rooms: number;
  area: number;
  price: number;
  status: ApartmentStatus;
  orientation: "North" | "East" | "South" | "West";
  viewpointIds: string[];
  description: string;
  floorPlan: string;
  interiors: string[];
  tourUrl?: string;
  videoUrl?: string;
};

export type Viewpoint = {
  id: string;
  label: string;
  image: string;
  angle: number;
  cameraHeight: number;
  hasObstruction?: boolean;
  landmarks: Array<{ label: string; x: number; y: number }>;
  hotspots: Array<{
    apartmentId: string;
    x: number;
    y: number;
    width: number;
    height: number;
    skew?: number;
  }>;
};

export const project = {
  name: "Nordufer Residences",
  location: "Urban river district",
  brandColor: "#314f43",
  accentColor: "#c47b52",
  currency: "EUR",
  contactEmail: "sales@nordufer.example"
};

export const apartments: Apartment[] = [
  {
    id: "a-101",
    number: "A101",
    floor: 1,
    type: "Studio",
    rooms: 1,
    area: 41.5,
    price: 289000,
    status: "Available",
    orientation: "South",
    viewpointIds: ["view-02", "view-04"],
    description: "Compact garden-facing studio with a recessed balcony and efficient storage wall.",
    floorPlan: "studio",
    interiors: ["/renders/view-02.png"]
  },
  {
    id: "a-204",
    number: "A204",
    floor: 2,
    type: "1 Bedroom",
    rooms: 2,
    area: 58.2,
    price: 394000,
    status: "Reserved",
    orientation: "South",
    viewpointIds: ["view-02", "view-03"],
    description: "Bright one-bedroom apartment with an open living area and park-facing balcony.",
    floorPlan: "one-bed",
    interiors: ["/renders/view-03.png"]
  },
  {
    id: "a-305",
    number: "B305",
    floor: 3,
    type: "2 Bedroom",
    rooms: 3,
    area: 78.6,
    price: 548000,
    status: "Available",
    orientation: "South",
    viewpointIds: ["view-02", "view-06"],
    description: "Three-room home with split bedrooms, generous glazing, and a sheltered balcony.",
    floorPlan: "two-bed",
    interiors: ["/renders/view-06.png"]
  },
  {
    id: "a-312",
    number: "B312",
    floor: 3,
    type: "2 Bedroom",
    rooms: 3,
    area: 82.4,
    price: 579000,
    status: "Sold",
    orientation: "East",
    viewpointIds: ["view-03", "view-05"],
    description: "Corner apartment with morning light, dual aspect windows, and a dining niche.",
    floorPlan: "two-bed-corner",
    interiors: ["/renders/view-05.png"]
  },
  {
    id: "a-406",
    number: "C406",
    floor: 4,
    type: "3 Bedroom",
    rooms: 4,
    area: 103.8,
    price: 746000,
    status: "Available",
    orientation: "West",
    viewpointIds: ["view-04", "view-05"],
    description: "Family apartment with a wide balcony, primary suite, and dedicated laundry room.",
    floorPlan: "three-bed",
    interiors: ["/renders/view-04.png"]
  },
  {
    id: "a-507",
    number: "P507",
    floor: 5,
    type: "Penthouse",
    rooms: 4,
    area: 126.9,
    price: 1125000,
    status: "Available",
    orientation: "West",
    viewpointIds: ["view-01", "view-05"],
    description: "Top-floor residence with a private terrace and panoramic views across the green corridor.",
    floorPlan: "penthouse",
    interiors: ["/renders/view-01.png"],
    tourUrl: "https://example.com/virtual-tour"
  },
  {
    id: "a-209",
    number: "C209",
    floor: 2,
    type: "1 Bedroom",
    rooms: 2,
    area: 62.1,
    price: 421000,
    status: "Available",
    orientation: "North",
    viewpointIds: ["view-01", "view-06"],
    description: "Quiet courtyard apartment with deep balcony and a flexible work-from-home alcove.",
    floorPlan: "one-bed-plus",
    interiors: ["/renders/view-01.png"]
  },
  {
    id: "a-411",
    number: "D411",
    floor: 4,
    type: "2 Bedroom",
    rooms: 3,
    area: 88.7,
    price: 638000,
    status: "Reserved",
    orientation: "East",
    viewpointIds: ["view-03", "view-04"],
    description: "Elevated park view apartment with two balconies and a large corner living room.",
    floorPlan: "two-bed-wide",
    interiors: ["/renders/view-03.png"]
  }
];

export const viewpoints: Viewpoint[] = [
  {
    id: "view-01",
    label: "Aerial overview",
    image: "/renders/view-01.png",
    angle: 310,
    cameraHeight: 5,
    landmarks: [
      { label: "Park corridor", x: 73, y: 24 },
      { label: "Main plaza", x: 58, y: 71 },
      { label: "Transit stop", x: 20, y: 36 }
    ],
    hotspots: [
      { apartmentId: "a-507", x: 50, y: 37, width: 7, height: 9 },
      { apartmentId: "a-209", x: 44, y: 48, width: 6, height: 8 }
    ]
  },
  {
    id: "view-02",
    label: "South facade",
    image: "/renders/view-02.png",
    angle: 180,
    cameraHeight: 3,
    landmarks: [
      { label: "River walk", x: 31, y: 82 },
      { label: "Cafe frontage", x: 28, y: 61 }
    ],
    hotspots: [
      { apartmentId: "a-101", x: 41, y: 59, width: 5.5, height: 8 },
      { apartmentId: "a-204", x: 48, y: 45, width: 6.5, height: 9 },
      { apartmentId: "a-305", x: 60, y: 37, width: 7, height: 9 }
    ]
  },
  {
    id: "view-03",
    label: "South-east corner",
    image: "/renders/view-03.png",
    angle: 135,
    cameraHeight: 4,
    landmarks: [{ label: "Green court", x: 28, y: 55 }],
    hotspots: [
      { apartmentId: "a-204", x: 45, y: 48, width: 5.5, height: 9, skew: -8 },
      { apartmentId: "a-312", x: 61, y: 43, width: 5.4, height: 9, skew: -10 },
      { apartmentId: "a-411", x: 53, y: 34, width: 6, height: 8.5, skew: -8 }
    ]
  },
  {
    id: "view-04",
    label: "West corner",
    image: "/renders/view-04.png",
    angle: 230,
    cameraHeight: 3,
    landmarks: [{ label: "Retail edge", x: 30, y: 62 }],
    hotspots: [
      { apartmentId: "a-101", x: 32, y: 56, width: 5.2, height: 8, skew: 8 },
      { apartmentId: "a-406", x: 47, y: 36, width: 6.2, height: 8.7, skew: 8 },
      { apartmentId: "a-411", x: 57, y: 34, width: 5.6, height: 8.5, skew: 7 }
    ]
  },
  {
    id: "view-05",
    label: "North-west corner",
    image: "/renders/view-05.png",
    angle: 300,
    cameraHeight: 4,
    hasObstruction: true,
    landmarks: [{ label: "Neighboring block", x: 10, y: 45 }],
    hotspots: [
      { apartmentId: "a-312", x: 38, y: 42, width: 5.4, height: 8.5 },
      { apartmentId: "a-406", x: 50, y: 34, width: 6, height: 8.5 },
      { apartmentId: "a-507", x: 57, y: 28, width: 6.5, height: 8 }
    ]
  },
  {
    id: "view-06",
    label: "North facade",
    image: "/renders/view-06.png",
    angle: 0,
    cameraHeight: 5,
    hasObstruction: true,
    landmarks: [
      { label: "Neighborhood roofscape", x: 58, y: 85 },
      { label: "Project entrance", x: 52, y: 59 }
    ],
    hotspots: [
      { apartmentId: "a-305", x: 48, y: 43, width: 5.5, height: 8.8 },
      { apartmentId: "a-209", x: 59, y: 48, width: 5.8, height: 8.4 }
    ]
  }
];

export const floorOptions = Array.from(new Set(apartments.map((apartment) => apartment.floor))).sort(
  (a, b) => a - b
);

export const typeOptions = Array.from(new Set(apartments.map((apartment) => apartment.type)));
