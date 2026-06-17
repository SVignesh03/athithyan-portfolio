export interface TravelArticle {
  id: string;
  title: string;
  location: string;
  excerpt: string;
  content?: string;
  image: string;
  isFeature?: boolean;
  isFullBleed?: boolean;
  category: "travel" | "aviation";
}

export const travelArticles: TravelArticle[] = [
  {
    id: "intro",
    title: "The Journey Begins",
    location: "Origins",
    excerpt:
      "I often feel that travel has been a part of my life long before I ever planned my first trip. My father's job required frequent transfers, so from childhood I was always adapting to new places, new surroundings, and new people. Looking back, I think those experiences taught me something important: human life itself is a journey of migration. We move in search of opportunities, dreams, belonging, and sometimes simply to discover who we are...",
    image:
      "https://images.pexels.com/photos/2387871/pexels-photo-2387871.jpeg?auto=compress&cs=tinysrgb&w=1200",
    category: "travel",
  },
  {
    id: "jaipur",
    title: "Jaipur",
    location: "Rajasthan, India",
    excerpt:
      "The Pink City revealed itself in layers of terracotta and rose. Walking through its ancient streets, I felt the weight of centuries of history in every archway and courtyard.",
    image:
      "https://images.pexels.com/photos/3581364/pexels-photo-3581364.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "travel",
  },
  {
    id: "agra",
    title: "Agra",
    location: "Uttar Pradesh, India",
    excerpt:
      "Standing before the Taj Mahal at dawn, I witnessed what poetry looks like in marble. The monument to love shifted colors with the rising sun.",
    image:
      "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "travel",
  },
  {
    id: "delhi",
    title: "Delhi",
    location: "National Capital Territory, India",
    excerpt:
      "A city where ancient monuments stand alongside modern metro lines. Delhi taught me that progress and heritage can coexist.",
    image:
      "https://images.pexels.com/photos/5458388/pexels-photo-5458388.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "travel",
  },
  {
    id: "maharashtra",
    title: "Maharashtra",
    location: "Western India",
    excerpt:
      "From the bustling streets of Mumbai to the serene hills of the Western Ghats, Maharashtra offered contrasts at every turn.",
    image:
      "https://images.pexels.com/photos/2404843/pexels-photo-2404843.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "travel",
  },
  {
    id: "mysuru",
    title: "Mysuru",
    location: "Karnataka, India",
    excerpt:
      "The City of Palaces welcomed me with its blend of royal heritage and the fragrance of sandalwood.",
    image:
      "https://kstdc.co/wp-content/uploads/2020/11/Mysore-Palace1.jpg?auto=compress&cs=tinysrgb&w=800",
    category: "travel",
  },
  {
    id: "kedarnath",
    title: "Kedarnath",
    location: "Uttarakhand, Himalayas",
    excerpt:
      "For years, Kedarnath was more than a destination—it was a dream. When I finally stood there in the Himalayas, surrounded by towering peaks and ancient glaciers, I felt something I had never experienced before. It wasn't excitement. It wasn't achievement. It was humility. The mountains didn't care who I was, where I worked, or what I had accomplished... Some journeys change your location. Kedarnath changed my perspective.",
    content:
      "The trek to Kedarnath is not merely physical—it is a pilgrimage through one's own limitations. Each step upward brings you closer to something ancient, something that existed long before us and will remain long after. Standing at 3,583 meters, surrounded by the Kedarnath massif, I understood why the sages chose these heights for contemplation.",
    image:
      "https://images.pexels.com/photos/4171738/pexels-photo-4171738.jpeg?auto=compress&cs=tinysrgb&w=1600",
    isFeature: true,
    isFullBleed: true,
    category: "travel",
  },
  {
    id: "aviation",
    title: "Aviation",
    location: "The Sky",
    excerpt:
      "I'm not a car enthusiast, but aviation has always held a special place in my heart. As a child, whenever I heard the sound of an aircraft, I would run outside and look up at the sky... To me, the airplane is one of humanity's greatest inventions. The Wright brothers turned what once seemed impossible into reality, proving that human imagination can overcome even the greatest limits... Aviation reminds me that there is always something beyond the horizon waiting to be discovered.",
    image:
      "https://orientflights.com/wp-content/uploads/2023/05/silhouette-air-plane-landing-illuminated-track-sunset-with-beautiful-red-sky-sun-background-1536x768.jpg?auto=compress&cs=tinysrgb&w=1200",
    isFeature: true,
    category: "aviation",
  },
];

export const metrics = [
  {
    value: "4,400+",
    unit: "CBM",
    label: "Breakbulk shipments exceeded within a single voyage",
  },
  {
    value: "4,299+",
    unit: "Metric Tons",
    label: "International cargo executed",
  },
  {
    value: "7,500+",
    unit: "Units",
    label: "Supporting large-scale timber exports",
  },
];

export const timelineEvents = [
  {
    year: "2003",
    title: "Native Origins",
    description:
      "Born in Vickramasingapuram, a small town in Tirunelveli district, where the journey began.",
    isPlaceholder: false,
  },
  {
    year: "2021",
    title: "University Years",
    description:
      "Higher education at St. Xavier's College, Tirunelveli, — foundation for the future.",
    isPlaceholder: false,
  },
  {
    year: "2022",
    title: "Codeverse Lab",
    description: "Co-founded a software engineering and web design enterprise.",
    isPlaceholder: false,
  },
  {
    year: "2024",
    title: "Global Shipping Career",
    description:
      "Joined Maersk, entering the world of global liner shipping operations.",
    isPlaceholder: false,
  },
  {
    year: "2025",
    title: "Swire Shipping",
    description:
      "Expanded expertise in international trade and cargo movement across multiple regions.",
    isPlaceholder: false,
  },
  {
    year: "Present",
    title: "Continuing the Journey",
    description: "Bridging global logistics expertise with tech innovation.",
    isPlaceholder: false,
  },
];
