'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Database, Brain, TrendingUp, Users, Calendar, Settings, Download, Share2 } from 'lucide-react';
import DashboardCard from '@/components/DashboardCard';
import SidebarFilters from '@/components/SidebarFilters';
import InsightModal from '@/components/InsightModal';
import DataVisualization from '@/components/DataVisualization';
import LoadingSpinner from '@/components/LoadingSpinner';
import ProgressBar from '@/components/ProgressBar';
import SkeletonLoader from '@/components/SkeletonLoader';
import AdvancedSearch from '@/components/AdvancedSearch';
import { useToast } from '@/components/ToastProvider';

interface Publication {
  id: number;
  title: string;
  mission: string;
  year: number;
  organism: string;
  summary: string;
  tags: string[];
  impact: string;
}

interface DashboardClientProps {
  publications: Publication[];
}

export default function DashboardClient({ publications }: DashboardClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    mission: '',
    organism: '',
    year: '',
    tags: [] as string[]
  });
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = useState(false);
  const [searchProgress, setSearchProgress] = useState(0);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const { showToast } = useToast();

  // Generate visualization data in Chart.js format
  const visualizationData = {
    labels: ['Publications', 'Missions', 'Organisms', 'Years'],
    datasets: [{
      label: 'Research Data',
      data: [
        publications.length,
        [...new Set(publications.map(p => p.mission))].length,
        [...new Set(publications.map(p => p.organism))].length,
        [...new Set(publications.map(p => p.year))].length
      ],
      backgroundColor: ['#0B3D91', '#E03C31', '#FFFFFF', '#888888'],
      borderColor: ['#0B3D91', '#E03C31', '#FFFFFF', '#888888'],
      borderWidth: 1
    }]
  };

  const handleCardClick = async (publication: Publication) => {
    setIsLoading(true);
    setSearchProgress(0);
    setSelectedPublication(publication);
    
    // Simulate AI processing with progress
    for (let i = 0; i <= 100; i += 10) {
      setSearchProgress(i);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    setIsLoading(false);
    setIsModalOpen(true);
    showToast({
      type: 'success',
      title: 'AI Analysis Complete',
      message: 'Insights generated for this publication'
    });
  };

  const handleExport = () => {
    showToast({
      type: 'info',
      title: 'Export Feature',
      message: 'Data export functionality coming soon!'
    });
  };

  const handleShare = () => {
    showToast({
      type: 'info',
      title: 'Share Feature',
      message: 'Share functionality coming soon!'
    });
  };

  // Simulate initial load
  useState(() => {
    const timer = setTimeout(() => {
      setIsInitialLoad(false);
    }, 1500);
    return () => clearTimeout(timer);
  });

  const filteredPublications = publications.filter(pub => {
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
                className="w-full pl-10 pr-4 py-3 glass-card rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-nasa-blue focus-ring"
              />
              <button
                onClick={() => setIsAdvancedSearchOpen(true)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                title="Advanced Search"
              >
                <Filter className="w-4 h-4" />
              </button>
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
            className="w-80 flex-shrink-0 space-y-6"
          >
            <SidebarFilters
              filters={selectedFilters}
              onFiltersChange={setSelectedFilters}
              publications={publications}
            />
            
            {/* Data Visualization */}
            <DataVisualization
              data={visualizationData}
              title="Research Overview"
              type="bar"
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
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Filter className="w-4 h-4" />
                  <span>Filtered by AI insights</span>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleExport}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    title="Export Data"
                  >
                    <Download className="w-4 h-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleShare}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    title="Share Results"
                  >
                    <Share2 className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Publications Grid */}
            <div className="grid gap-6">
              {isLoading ? (
                <div className="space-y-6">
                  <div className="flex justify-center items-center py-8">
                    <LoadingSpinner size="lg" text="Processing AI insights..." />
                  </div>
                  <ProgressBar
                    progress={searchProgress}
                    label="AI Analysis Progress"
                    color="blue"
                    size="lg"
                  />
                </div>
              ) : isInitialLoad ? (
                <div className="space-y-6">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-card-enhanced p-6 rounded-xl"
                    >
                      <SkeletonLoader lines={4} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                filteredPublications.map((publication, index) => (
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
                ))
              )}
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

      {/* Advanced Search Modal */}
      <AdvancedSearch
        isOpen={isAdvancedSearchOpen}
        onClose={() => setIsAdvancedSearchOpen(false)}
        onSearch={(filters) => {
          setSearchQuery(filters.query);
          setSelectedFilters({
            mission: filters.mission,
            organism: filters.organism,
            year: filters.year,
            tags: filters.tags
          });
          showToast({
            type: 'success',
            title: 'Search Applied',
            message: 'Advanced filters have been applied'
          });
        }}
        onClear={() => {
          setSearchQuery('');
          setSelectedFilters({
            mission: '',
            organism: '',
            year: '',
            tags: []
          });
        }}
      />
    </div>
  );
}
