'use client';

import { motion } from 'framer-motion';
import { Filter, X, Calendar, Tag, Rocket, Dna } from 'lucide-react';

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

interface Filters {
  mission: string;
  organism: string;
  year: string;
  tags: string[];
}

interface SidebarFiltersProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
  publications: Publication[];
}

export default function SidebarFilters({ filters, onFiltersChange, publications }: SidebarFiltersProps) {
  // Extract unique values for filter options
  const missions = [...new Set(publications.map(p => p.mission))];
  const organisms = [...new Set(publications.map(p => p.organism))];
  const years = [...new Set(publications.map(p => p.year))].sort((a, b) => b - a);
  const allTags = [...new Set(publications.flatMap(p => p.tags))];

  const handleFilterChange = (key: keyof Filters, value: string | string[]) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      mission: '',
      organism: '',
      year: '',
      tags: []
    });
  };

  const hasActiveFilters = filters.mission || filters.organism || filters.year || filters.tags.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card-enhanced p-6 rounded-xl hover-lift"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ rotate: 15 }}
            transition={{ duration: 0.2 }}
          >
            <Filter className="w-5 h-5 text-nasa-blue" />
          </motion.div>
          <h2 className="font-orbitron text-lg font-bold gradient-text">Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>

      {/* Mission Filter */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
          <Rocket className="w-4 h-4" />
          Mission
        </label>
        <select
          value={filters.mission}
          onChange={(e) => handleFilterChange('mission', e.target.value)}
          className="w-full px-3 py-2 bg-jet-black/50 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-nasa-blue focus:border-nasa-blue transition-all duration-300 hover:bg-jet-black/70 hover:border-white/30"
          style={{
            colorScheme: 'dark'
          }}
        >
          <option value="" className="bg-jet-black text-white">All missions</option>
          {missions.map(mission => (
            <option key={mission} value={mission} className="bg-jet-black text-white">{mission}</option>
          ))}
        </select>
      </div>

      {/* Organism Filter */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
          <Dna className="w-4 h-4" />
          Organism
        </label>
        <select
          value={filters.organism}
          onChange={(e) => handleFilterChange('organism', e.target.value)}
          className="w-full px-3 py-2 bg-jet-black/50 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-nasa-blue focus:border-nasa-blue transition-all duration-300 hover:bg-jet-black/70 hover:border-white/30"
          style={{
            colorScheme: 'dark'
          }}
        >
          <option value="" className="bg-jet-black text-white">All organisms</option>
          {organisms.map(organism => (
            <option key={organism} value={organism} className="bg-jet-black text-white">{organism}</option>
          ))}
        </select>
      </div>

      {/* Year Filter */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
          <Calendar className="w-4 h-4" />
          Year
        </label>
        <select
          value={filters.year}
          onChange={(e) => handleFilterChange('year', e.target.value)}
          className="w-full px-3 py-2 bg-jet-black/50 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-nasa-blue focus:border-nasa-blue transition-all duration-300 hover:bg-jet-black/70 hover:border-white/30"
          style={{
            colorScheme: 'dark'
          }}
        >
          <option value="" className="bg-jet-black text-white">All years</option>
          {years.map(year => (
            <option key={year} value={year.toString()} className="bg-jet-black text-white">{year}</option>
          ))}
        </select>
      </div>

      {/* Tags Filter */}
      <div className="mb-6">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-3">
          <Tag className="w-4 h-4" />
          Tags
        </label>
        <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
          {allTags.map(tag => (
            <motion.label 
              key={tag} 
              className="flex items-center gap-2 text-sm cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-all duration-200"
              whileHover={{ x: 4 }}
            >
              <input
                type="checkbox"
                checked={filters.tags.includes(tag)}
                onChange={(e) => {
                  if (e.target.checked) {
                    handleFilterChange('tags', [...filters.tags, tag]);
                  } else {
                    handleFilterChange('tags', filters.tags.filter(t => t !== tag));
                  }
                }}
                className="w-4 h-4 text-nasa-blue bg-white/5 border-white/10 rounded focus:ring-nasa-blue focus-ring transition-all duration-300"
              />
              <span className="text-gray-300">{tag}</span>
            </motion.label>
          ))}
        </div>
      </div>

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4 border-t border-white/10"
        >
          <h3 className="text-sm font-medium text-gray-300 mb-2">Active filters:</h3>
          <div className="space-y-1">
            {filters.mission && (
              <div className="text-xs text-nasa-blue">Mission: {filters.mission}</div>
            )}
            {filters.organism && (
              <div className="text-xs text-nasa-blue">Organism: {filters.organism}</div>
            )}
            {filters.year && (
              <div className="text-xs text-nasa-blue">Year: {filters.year}</div>
            )}
            {filters.tags.length > 0 && (
              <div className="text-xs text-nasa-blue">Tags: {filters.tags.length} selected</div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
