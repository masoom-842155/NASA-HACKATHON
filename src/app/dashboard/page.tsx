'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Database, Brain, Calendar, Tag } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import SidebarFilters from '@/components/SidebarFilters';
import InsightModal from '@/components/InsightModal';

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

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    mission: '',
    organism: '',
    year: '',
    tags: [] as string[]
  });
  const [selectedPublication, setSelectedPublication] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCardClick = (publication: any) => {
    setSelectedPublication(publication);
    setIsModalOpen(true);
  };

  const filteredPublications = mockPublications.filter(pub => {
    const matchesSearch = pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pub.summary.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesMission = !selectedFilters.mission || pub.mission === selectedFilters.mission;
    const matchesOrganism = !selectedFilters.organism || pub.organism === selectedFilters.organism;
    const matchesYear = !selectedFilters.year || pub.year.toString() === selectedFilters.year;
    const matchesTags = selectedFilters.tags.length === 0 || 
                       selectedFilters.tags.some(tag => pub.tags.includes(tag));

    return matchesSearch && matchesMission && matchesOrganism && matchesYear && matchesTags;
  });

  return (
    <div className="min-h-screen relative">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 border-b border-white/10 bg-jet-black/50 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="w-8 h-8 text-nasa-blue" />
              <h1 className="font-orbitron text-3xl font-bold">Research Dashboard</h1>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search publications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-nasa-blue"
              />
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="w-80 flex-shrink-0"
          >
            <SidebarFilters
              filters={selectedFilters}
              onFiltersChange={setSelectedFilters}
              publications={mockPublications}
            />
          </motion.aside>

          {/* Main Content */}
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex-1"
          >
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-nasa-blue" />
                <span className="text-gray-300">
                  {filteredPublications.length} publications found
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Filter className="w-4 h-4" />
                <span>Filtered by AI insights</span>
              </div>
            </div>

            {/* Publications Grid */}
            <div className="grid gap-6">
              {filteredPublications.map((publication, index) => (
                <motion.div
                  key={publication.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <DashboardCard
                    publication={publication}
                    onClick={() => handleCardClick(publication)}
                  />
                </motion.div>
              ))}
            </div>

            {filteredPublications.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Database className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="font-orbitron text-xl text-gray-400 mb-2">No publications found</h3>
                <p className="text-gray-500">Try adjusting your search or filters</p>
              </motion.div>
            )}
          </motion.main>
        </div>
      </div>

      {/* Insight Modal */}
      <InsightModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        publication={selectedPublication}
      />
    </div>
  );
}
