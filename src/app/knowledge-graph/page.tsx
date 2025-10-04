'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Network, Brain, Database, Rocket, Dna, Calendar, Tag } from 'lucide-react';

interface Node {
  id: string;
  label: string;
  type: 'publication' | 'mission' | 'organism' | 'year';
  x: number;
  y: number;
  size: number;
  color: string;
}

interface Edge {
  source: string;
  target: string;
  strength: number;
}

export default function KnowledgeGraph() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null);

  useEffect(() => {
    // Generate mock data for the knowledge graph
    const mockNodes: Node[] = [
      // Publications
      { id: 'pub1', label: 'Plant Growth in Microgravity', type: 'publication', x: 200, y: 150, size: 8, color: '#0B3D91' },
      { id: 'pub2', label: 'Bacterial Adaptation', type: 'publication', x: 400, y: 200, size: 6, color: '#0B3D91' },
      { id: 'pub3', label: 'Muscle Atrophy Prevention', type: 'publication', x: 300, y: 300, size: 7, color: '#0B3D91' },
      { id: 'pub4', label: 'Radiation DNA Effects', type: 'publication', x: 500, y: 250, size: 5, color: '#0B3D91' },
      
      // Missions
      { id: 'mission1', label: 'ISS Expedition 65', type: 'mission', x: 150, y: 100, size: 6, color: '#E03C31' },
      { id: 'mission2', label: 'ISS Expedition 66', type: 'mission', x: 350, y: 120, size: 5, color: '#E03C31' },
      { id: 'mission3', label: 'ISS Expedition 67', type: 'mission', x: 250, y: 250, size: 6, color: '#E03C31' },
      
      // Organisms
      { id: 'org1', label: 'Arabidopsis Thaliana', type: 'organism', x: 100, y: 200, size: 5, color: '#FFFFFF' },
      { id: 'org2', label: 'Escherichia coli', type: 'organism', x: 450, y: 150, size: 4, color: '#FFFFFF' },
      { id: 'org3', label: 'Human', type: 'organism', x: 200, y: 350, size: 7, color: '#FFFFFF' },
      
      // Years
      { id: 'year1', label: '2022', type: 'year', x: 50, y: 300, size: 4, color: '#888888' },
      { id: 'year2', label: '2023', type: 'year', x: 400, y: 350, size: 5, color: '#888888' },
      { id: 'year3', label: '2024', type: 'year', x: 550, y: 200, size: 3, color: '#888888' }
    ];

    const mockEdges: Edge[] = [
      { source: 'pub1', target: 'mission1', strength: 0.8 },
      { source: 'pub1', target: 'org1', strength: 0.9 },
      { source: 'pub1', target: 'year1', strength: 0.7 },
      { source: 'pub2', target: 'mission2', strength: 0.8 },
      { source: 'pub2', target: 'org2', strength: 0.9 },
      { source: 'pub2', target: 'year2', strength: 0.7 },
      { source: 'pub3', target: 'mission3', strength: 0.8 },
      { source: 'pub3', target: 'org3', strength: 0.9 },
      { source: 'pub3', target: 'year2', strength: 0.7 },
      { source: 'pub4', target: 'mission2', strength: 0.6 },
      { source: 'pub4', target: 'org3', strength: 0.8 },
      { source: 'pub4', target: 'year3', strength: 0.9 }
    ];

    setNodes(mockNodes);
    setEdges(mockEdges);
  }, []);

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'publication': return <Database className="w-4 h-4" />;
      case 'mission': return <Rocket className="w-4 h-4" />;
      case 'organism': return <Dna className="w-4 h-4" />;
      case 'year': return <Calendar className="w-4 h-4" />;
      default: return <Brain className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 border-b border-white/10 bg-jet-black/50 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Network className="w-8 h-8 text-nasa-blue" />
            <h1 className="font-orbitron text-3xl font-bold">Knowledge Graph</h1>
          </div>
          <p className="text-gray-300 mt-2">
            Interactive visualization of NASA bioscience research relationships
          </p>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Graph Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-card-enhanced p-6 rounded-xl h-[600px] relative overflow-hidden custom-scrollbar">
              <svg
                width="100%"
                height="100%"
                className="absolute inset-0"
                viewBox="0 0 600 400"
              >
                {/* Edges */}
                {edges.map((edge, index) => {
                  const sourceNode = nodes.find(n => n.id === edge.source);
                  const targetNode = nodes.find(n => n.id === edge.target);
                  if (!sourceNode || !targetNode) return null;

                  return (
                    <motion.line
                      key={index}
                      x1={sourceNode.x}
                      y1={sourceNode.y}
                      x2={targetNode.x}
                      y2={targetNode.y}
                      stroke="rgba(11, 61, 145, 0.3)"
                      strokeWidth={edge.strength * 3}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                    />
                  );
                })}

                {/* Nodes */}
                {nodes.map((node) => (
                  <motion.g
                    key={node.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + Math.random() * 0.5 }}
                    whileHover={{ scale: 1.2 }}
                    className="cursor-pointer"
                    onClick={() => setSelectedNode(node)}
                    onMouseEnter={() => setHoveredNode(node)}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.size}
                      fill={node.color}
                      className="drop-shadow-lg"
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      className="text-xs fill-white font-medium"
                    >
                      {getNodeIcon(node.type)}
                    </text>
                  </motion.g>
                ))}
              </svg>

              {/* Hover Tooltip */}
              {hoveredNode && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute glass-card p-3 rounded-lg pointer-events-none"
                  style={{
                    left: hoveredNode.x + 20,
                    top: hoveredNode.y - 20,
                  }}
                >
                  <div className="text-sm font-medium">{hoveredNode.label}</div>
                  <div className="text-xs text-gray-400 capitalize">{hoveredNode.type}</div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Legend */}
            <div className="glass-card-enhanced p-6 rounded-xl hover-lift">
              <h2 className="font-orbitron text-lg font-bold mb-4 gradient-text">Legend</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-nasa-blue rounded-full"></div>
                  <span className="text-sm">Publications</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-plasma-orange rounded-full"></div>
                  <span className="text-sm">Missions</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                  <span className="text-sm">Organisms</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-500 rounded-full"></div>
                  <span className="text-sm">Years</span>
                </div>
              </div>
            </div>

            {/* Selected Node Info */}
            {selectedNode && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card-enhanced p-6 rounded-xl hover-lift"
              >
                <h2 className="font-orbitron text-lg font-bold mb-4 gradient-text">Selected Node</h2>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-medium">{selectedNode.label}</div>
                    <div className="text-xs text-gray-400 capitalize">{selectedNode.type}</div>
                  </div>
                  <div className="text-sm text-gray-300">
                    Click on nodes to explore relationships between NASA bioscience research elements.
                  </div>
                </div>
              </motion.div>
            )}

            {/* Graph Stats */}
            <div className="glass-card-enhanced p-6 rounded-xl hover-lift">
              <h2 className="font-orbitron text-lg font-bold mb-4 gradient-text">Graph Statistics</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Publications:</span>
                  <span className="text-nasa-blue">{nodes.filter(n => n.type === 'publication').length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Missions:</span>
                  <span className="text-plasma-orange">{nodes.filter(n => n.type === 'mission').length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Organisms:</span>
                  <span className="text-white">{nodes.filter(n => n.type === 'organism').length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Connections:</span>
                  <span className="text-gray-400">{edges.length}</span>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
}
