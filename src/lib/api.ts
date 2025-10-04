// Mock data for NASA bioscience research
export interface Publication {
  id: number;
  title: string;
  mission: string;
  year: number;
  organism: string;
  summary: string;
  tags: string[];
  impact: string;
  keyFindings: string[];
  abstract: string;
  authors: string[];
  journal: string;
}

export const mockPublications: Publication[] = [
  {
    id: 1,
    title: "Plant Growth in Microgravity: Arabidopsis Thaliana Response",
    mission: "ISS Expedition 65",
    year: 2022,
    organism: "Arabidopsis Thaliana",
    summary: "Plants in microgravity show delayed growth and altered root orientation patterns, providing insights for lunar agriculture systems.",
    tags: ["microgravity", "plant biology", "lunar agriculture", "root development"],
    impact: "Findings help design lunar habitat agriculture systems for future Mars missions.",
    keyFindings: [
      "Significant changes in growth patterns observed in microgravity conditions",
      "Root orientation shows adaptation mechanisms for space environment",
      "Potential applications for lunar and Mars agriculture systems"
    ],
    abstract: "This study examines the growth patterns of Arabidopsis thaliana in microgravity conditions aboard the International Space Station. We observed significant changes in root orientation and growth rates compared to Earth-based controls, with implications for space agriculture systems.",
    authors: ["Dr. Sarah Johnson", "Dr. Michael Chen", "Dr. Lisa Rodriguez"],
    journal: "Space Biology Research"
  },
  {
    id: 2,
    title: "Bacterial Adaptation to Space Environment",
    mission: "ISS Expedition 66",
    year: 2023,
    organism: "Escherichia coli",
    summary: "Bacteria show increased resistance to antibiotics in space, with implications for astronaut health and mission planning.",
    tags: ["bacteria", "antibiotic resistance", "astronaut health", "microbiology"],
    impact: "Critical for developing space medicine protocols and crew health monitoring.",
    keyFindings: [
      "Increased antibiotic resistance observed in space conditions",
      "Changes in bacterial gene expression patterns",
      "Implications for astronaut health and mission safety"
    ],
    abstract: "Our research investigates how Escherichia coli adapts to the space environment, particularly focusing on antibiotic resistance patterns and gene expression changes that could impact astronaut health during long-duration missions.",
    authors: ["Dr. Robert Kim", "Dr. Maria Santos", "Dr. James Wilson"],
    journal: "Astrobiology Journal"
  },
  {
    id: 3,
    title: "Muscle Atrophy Prevention in Long-Duration Spaceflight",
    mission: "ISS Expedition 67",
    year: 2023,
    organism: "Human",
    summary: "Exercise protocols and nutritional interventions show promise in preventing muscle loss during extended space missions.",
    tags: ["muscle atrophy", "exercise", "nutrition", "long-duration", "human physiology"],
    impact: "Essential for Mars mission planning and crew health maintenance.",
    keyFindings: [
      "Exercise protocols reduce muscle loss by 40%",
      "Nutritional supplements enhance muscle preservation",
      "Combined interventions most effective for long-duration missions"
    ],
    abstract: "This comprehensive study evaluates the effectiveness of various exercise and nutritional interventions in preventing muscle atrophy during long-duration spaceflight, with direct applications for future Mars missions.",
    authors: ["Dr. Amanda Foster", "Dr. David Park", "Dr. Rachel Green"],
    journal: "Space Medicine Research"
  },
  {
    id: 4,
    title: "Radiation Effects on DNA Repair Mechanisms",
    mission: "ISS Expedition 68",
    year: 2024,
    organism: "Human cells",
    summary: "Space radiation significantly impacts DNA repair pathways, with potential solutions for radiation protection.",
    tags: ["radiation", "DNA repair", "radiation protection", "cell biology"],
    impact: "Vital for developing radiation shielding and protection strategies for deep space missions.",
    keyFindings: [
      "DNA repair mechanisms altered in space radiation environment",
      "Novel protective compounds show promise",
      "Implications for deep space mission planning"
    ],
    abstract: "This study examines the effects of space radiation on human DNA repair mechanisms and evaluates potential protective strategies for astronauts during deep space missions to Mars and beyond.",
    authors: ["Dr. Thomas Lee", "Dr. Jennifer Brown", "Dr. Carlos Martinez"],
    journal: "Radiation Biology Research"
  },
  {
    id: 5,
    title: "Circadian Rhythm Disruption in Space",
    mission: "ISS Expedition 69",
    year: 2024,
    organism: "Human",
    summary: "Space environment disrupts natural circadian rhythms, affecting sleep quality and cognitive performance in astronauts.",
    tags: ["circadian rhythm", "sleep", "cognitive performance", "human factors"],
    impact: "Important for optimizing crew performance and health during space missions.",
    keyFindings: [
      "Significant disruption of natural sleep-wake cycles",
      "Cognitive performance affected by circadian misalignment",
      "Light therapy shows promise for rhythm regulation"
    ],
    abstract: "Our research investigates how the space environment affects human circadian rhythms and sleep patterns, with implications for crew health and mission success during long-duration spaceflight.",
    authors: ["Dr. Emily Davis", "Dr. Kevin Taylor", "Dr. Anna Johnson"],
    journal: "Space Physiology Research"
  }
];

export const mockMissions = [
  "ISS Expedition 65",
  "ISS Expedition 66", 
  "ISS Expedition 67",
  "ISS Expedition 68",
  "ISS Expedition 69"
];

export const mockOrganisms = [
  "Arabidopsis Thaliana",
  "Escherichia coli",
  "Human",
  "Human cells",
  "Drosophila melanogaster"
];

export const mockTags = [
  "microgravity",
  "plant biology",
  "lunar agriculture",
  "bacteria",
  "antibiotic resistance",
  "astronaut health",
  "muscle atrophy",
  "exercise",
  "nutrition",
  "radiation",
  "DNA repair",
  "circadian rhythm",
  "sleep",
  "cognitive performance"
];

export function getPublications(): Publication[] {
  return mockPublications;
}

export function getPublicationById(id: number): Publication | undefined {
  return mockPublications.find(pub => pub.id === id);
}

export function searchPublications(query: string): Publication[] {
  const lowercaseQuery = query.toLowerCase();
  return mockPublications.filter(pub => 
    pub.title.toLowerCase().includes(lowercaseQuery) ||
    pub.summary.toLowerCase().includes(lowercaseQuery) ||
    pub.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
    pub.organism.toLowerCase().includes(lowercaseQuery)
  );
}

export function filterPublications(filters: {
  mission?: string;
  organism?: string;
  year?: string;
  tags?: string[];
}): Publication[] {
  return mockPublications.filter(pub => {
    if (filters.mission && pub.mission !== filters.mission) return false;
    if (filters.organism && pub.organism !== filters.organism) return false;
    if (filters.year && pub.year.toString() !== filters.year) return false;
    if (filters.tags && filters.tags.length > 0) {
      const hasMatchingTag = filters.tags.some(tag => pub.tags.includes(tag));
      if (!hasMatchingTag) return false;
    }
    return true;
  });
}
