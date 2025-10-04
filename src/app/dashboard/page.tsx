import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import DashboardClient from './DashboardClient'

// Mock data for demonstration
const mockPublications = [
  {
    id: 1,
    title: "Plant Growth in Microgravity: Arabidopsis Thaliana Response",
    mission: "ISS Expedition 65",
    year: 2022,
    organism: "Arabidopsis Thaliana",
    summary: "Plants in microgravity show delayed growth and altered root orientation patterns, providing insights for lunar agriculture systems.",
    tags: ["microgravity", "plant biology", "lunar agriculture"],
    impact: "Findings help design lunar habitat agriculture systems for future Mars missions."
  },
  {
    id: 2,
    title: "Bacterial Adaptation to Space Environment",
    mission: "ISS Expedition 66",
    year: 2023,
    organism: "Escherichia coli",
    summary: "Bacteria show increased resistance to antibiotics in space, with implications for astronaut health and mission planning.",
    tags: ["bacteria", "antibiotic resistance", "astronaut health"],
    impact: "Critical for developing space medicine protocols and crew health monitoring."
  },
  {
    id: 3,
    title: "Muscle Atrophy Prevention in Long-Duration Spaceflight",
    mission: "ISS Expedition 67",
    year: 2023,
    organism: "Human",
    summary: "Exercise protocols and nutritional interventions show promise in preventing muscle loss during extended space missions.",
    tags: ["muscle atrophy", "exercise", "nutrition", "long-duration"],
    impact: "Essential for Mars mission planning and crew health maintenance."
  },
  {
    id: 4,
    title: "Radiation Effects on DNA Repair Mechanisms",
    mission: "ISS Expedition 68",
    year: 2024,
    organism: "Human cells",
    summary: "Space radiation significantly impacts DNA repair pathways, with potential solutions for radiation protection.",
    tags: ["radiation", "DNA repair", "radiation protection"],
    impact: "Vital for developing radiation shielding and protection strategies for deep space missions."
  }
];

export default async function Dashboard() {
  const { userId } = await auth();

  if (!userId) {
    redirect('/sign-in');
  }

  return <DashboardClient publications={mockPublications} />;
}
