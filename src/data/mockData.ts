export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  src: string;
  width?: number;
  height?: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  price: string;
  duration: string;
  image: string;
  features: string[];
}

export interface PricingPackage {
  name: string;
  price: string;
  duration: string;
  editedPhotos: string;
  album: string;
  deliveryTime: string;
  drone: boolean;
  cinematicReel: boolean;
  popular?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  photo: string;
  rating: number;
  review: string;
  eventType: string;
}

export interface BlogItem {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "p1",
    title: "Elegance in Bloom",
    category: "Weddings",
    src: "/img1.jpg",
  },
  {
    id: "p2",
    title: "Vogue Streetwear",
    category: "Fashion",
    src: "/img2.jpg",
  },
  {
    id: "p3",
    title: "Classic Monochrome Portrait",
    category: "Portraits",
    src: "/img3.jpg",
  },
  {
    id: "p4",
    title: "Golden Hour Maternity",
    category: "Maternity",
    src: "/img4.jpg",
  },
  {
    id: "p5",
    title: "Innocent Laughter",
    category: "Kids",
    src: "/img5.jpg",
  },
  {
    id: "p6",
    title: "Cinematic Gala Dinner",
    category: "Events",
    src: "/img6.jpg",
  },
  {
    id: "p7",
    title: "Luxury Watch Commercial",
    category: "Commercial",
    src: "/img7.jpg",
  },
  {
    id: "p8",
    title: "Whispering Woods",
    category: "Weddings",
    src: "/img8.jpg",
  },
  {
    id: "p9",
    title: "Neon Cyberpunk Portrait",
    category: "Portraits",
    src: "/img9.jpg",
  },
  {
    id: "p10",
    title: "High Fashion Editorial",
    category: "Fashion",
    src: "/img10.jpg",
  },
  {
    id: "p11",
    title: "Newborn Sweet Dreams",
    category: "Kids",
    src: "/img11.jpg",
  },
  {
    id: "p12",
    title: "Corporate Launch Event",
    category: "Events",
    src: "/img1.jpg",
  },
  {
    id: "p13",
    title: "Architectural Symmetry",
    category: "Commercial",
    src: "/img2.jpg",
  },
  {
    id: "p14",
    title: "Studio Fine Art Portrait",
    category: "Portraits",
    src: "/img3.jpg",
  },
  {
    id: "p15",
    title: "Bohemian Bridal Couple",
    category: "Weddings",
    src: "/img4.jpg",
  },
  {
    id: "p16",
    title: "Pre-Maternity Sunset Shore",
    category: "Maternity",
    src: "/img5.jpg",
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: "s1",
    title: "Wedding Shoot",
    price: "₹1,800",
    duration: "8 Hours",
    image: "/img1.jpg",
    features: ["Single photographer", "400+ High-res photos", "Online digital gallery", "Standard editing style", "Print release code"],
  },
  {
    id: "s2",
    title: "Pre Wedding",
    price: "₹850",
    duration: "4 Hours",
    image: "/img2.jpg",
    features: ["2 Outdoor locations", "150+ Edited images", "Styling consultation", "Reel/Teaser video clip", "Digital print delivery"],
  },
  {
    id: "s3",
    title: "Baby Shoot",
    price: "₹450",
    duration: "2 Hours",
    image: "/img3.jpg",
    features: ["Warm studio space", "Props & wraps provided", "30 Fine-art edited photos", "Parents & siblings included", "Premium digital download"],
  },
  {
    id: "s4",
    title: "Birthday",
    price: "₹600",
    duration: "3 Hours",
    image: "/img4.jpg",
    features: ["Event candid coverage", "Family group portraits", "100+ Edited digital files", "Quick 5-day delivery turn", "High-res download link"],
  },
  {
    id: "s5",
    title: "Product Photography",
    price: "₹750",
    duration: "Half Day",
    image: "/img5.jpg",
    features: ["Studio lighting setup", "Plain & creative background", "50 Hero commercial shots", "High-detail retouching", "Commercial use license"],
  },
  {
    id: "s6",
    title: "Fashion Photography",
    price: "₹1,200",
    duration: "6 Hours",
    image: "/img6.jpg",
    features: ["Model styling setup", "Studio & outdoor sets", "80 Retouched magazine images", "Full lookbook layout PDF", "Social media cut version"],
  },
  {
    id: "s7",
    title: "Studio Portrait",
    price: "₹350",
    duration: "1 Hour",
    image: "/img7.jpg",
    features: ["Creative light design", "3 Outfit selections", "15 Hand-retouched files", "Modern corporate & creative", "Digital download"],
  },
  {
    id: "s8",
    title: "Drone Photography",
    price: "₹500",
    duration: "2 Hours",
    image: "/img8.jpg",
    features: ["FAA licensed operator", "4K Aerial video footage", "25 Aerial high-res shots", "Landscape & real estate focus", "All raw footage shared"],
  },
  {
    id: "s9",
    title: "Corporate Shoot",
    price: "₹950",
    duration: "4 Hours",
    image: "/img9.jpg",
    features: ["Team group portraits", "Individual staff headshots", "Office environment candid", "PR & website license", "Digital high-res folder"],
  },
  {
    id: "s10",
    title: "Event Photography",
    price: "₹900",
    duration: "5 Hours",
    image: "/img10.jpg",
    features: ["Corporate / Private gala", "Keynote speaker focus", "200+ Candids & group pics", "Fast 48h highlight drop", "Online share gallery link"],
  },
];

export const pricingPackages: PricingPackage[] = [
  {
    name: "Basic",
    price: "₹399",
    duration: "1 Hour",
    editedPhotos: "15 Photos",
    album: "Digital Only",
    deliveryTime: "10 Days",
    drone: false,
    cinematicReel: false,
  },
  {
    name: "Standard",
    price: "₹799",
    duration: "3 Hours",
    editedPhotos: "40 Photos",
    album: "Softcover Photo Book",
    deliveryTime: "7 Days",
    drone: false,
    cinematicReel: true,
    popular: true,
  },
  {
    name: "Premium",
    price: "₹1,499",
    duration: "6 Hours",
    editedPhotos: "100 Photos",
    album: "Luxury Hardcover Album",
    deliveryTime: "5 Days",
    drone: true,
    cinematicReel: true,
  },
  {
    name: "Luxury",
    price: "₹2,999",
    duration: "Full Day (12h)",
    editedPhotos: "Unlimited / All Files",
    album: "Premium Leather Box & Album",
    deliveryTime: "3 Days VIP Delivery",
    drone: true,
    cinematicReel: true,
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "t1",
    name: "Sarah & David Jenkins",
    photo: "/img1.jpg",
    rating: 5,
    review: "Antigravity Studio captured our wedding with absolute grace. The cinematic feel of the portraits left us speechless. Re-watching our gallery brings back all the raw emotions. Simply the best!",
    eventType: "Wedding Shoot",
  },
  {
    id: "t2",
    name: "Marcus Vance",
    photo: "/img2.jpg",
    rating: 5,
    review: "Outstanding work on our product range commercial catalog. The attention to details, premium dark shadows, and metallic reflections in the photos were breathtaking. Very professional team.",
    eventType: "Commercial Shoot",
  },
  {
    id: "t3",
    name: "Elena Rostova",
    photo: "/img3.jpg",
    rating: 5,
    review: "The fashion editorial lookbook shoot was flawless. They made me feel super comfortable in front of the lens. The editing timing was very fast and premium, exactly matching top magazines.",
    eventType: "Fashion Shoot",
  },
];

export const blogPosts: BlogItem[] = [
  {
    id: "b1",
    title: "Mastering the Art of Golden Hour Portraits",
    date: "July 24, 2026",
    category: "Tutorials",
    excerpt: "Learn the secrets of framing, exposure settings, and positioning models to achieve perfect glowing highlights during late afternoons.",
    image: "/img8.jpg",
  },
  {
    id: "b2",
    title: "Behind the Lens: Elevating Wedding Candids",
    date: "June 12, 2026",
    category: "Behind the Scenes",
    excerpt: "Moving beyond rigid poses. How to blend into the shadows to capture the beautiful laughter and quiet tears of a wedding day.",
    image: "/img9.jpg",
  },
  {
    id: "b3",
    title: "Studio Lighting: Creating High-Contrast Portraits",
    date: "May 05, 2026",
    category: "Studio Gear",
    excerpt: "A deep dive into modifier screens, key light placement, and soft fill cards to sculpt dramatic shadows on facial contours.",
    image: "/img10.jpg",
  },
];

export const faqData = [
  {
    question: "What is your photography style?",
    answer: "Our style is modern, cinematic, and minimal. We focus on natural lighting, raw emotions, and soft gradient tones to craft visual stories that feel timeless, elegant, and editorial.",
  },
  {
    question: "How long does it take to deliver the photos?",
    answer: "Standard delivery ranges from 5 to 10 days depending on the package tier. Luxury clients receive our VIP service delivering all edited high-resolution files within 72 hours.",
  },
  {
    question: "Do you travel for destination shoots?",
    answer: "Yes, we regularly shoot across borders. Destination weddings, outdoor editorial shoots, and remote commercial assignments are fully supported. Contact us to receive a custom travel travel pricing outline.",
  },
  {
    question: "Can we request a second photographer?",
    answer: "Absolutely. Standard and Premium packages can be customized with extra team members, custom drones, or multiple operators to guarantee all angles are beautifully covered.",
  },
  {
    question: "How do I secure my booking slot?",
    answer: "Select your desired slot through our modern online booking form. A 30% deposit is required to lock the date, and the balance is due 2 days before the shoot.",
  },
];
