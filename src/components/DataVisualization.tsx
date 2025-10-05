'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, PieChart, Activity } from 'lucide-react';

interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string | string[];
    borderColor?: string | string[];
    borderWidth?: number;
  }[];
}

interface VisualizationProps {
  type: 'line' | 'bar' | 'pie' | 'scatter' | 'area';
  title: string;
  data: ChartData;
  config?: Record<string, unknown>;
  className?: string;
}

export default function DataVisualization({ 
  type, 
  title, 
  data, 
  config = {} as Record<string, unknown>, // eslint-disable-line @typescript-eslint/no-unused-vars 
  className = '' 
}: VisualizationProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const getIcon = () => {
    switch (type) {
      case 'line':
      case 'area':
        return <TrendingUp className="w-5 h-5" />;
      case 'bar':
        return <BarChart3 className="w-5 h-5" />;
      case 'pie':
        return <PieChart className="w-5 h-5" />;
      case 'scatter':
        return <Activity className="w-5 h-5" />;
      default:
        return <Activity className="w-5 h-5" />;
    }
  };

  const renderChart = () => {
    if (!isLoaded) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-nasa-blue"></div>
        </div>
      );
    }

    // Check if data is valid
    if (!data || !data.datasets || data.datasets.length === 0 || !data.datasets[0] || !data.datasets[0].data || data.datasets[0].data.length === 0) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="text-gray-400 mb-2">No data available</div>
            <div className="text-sm text-gray-500">Please check your data format</div>
          </div>
        </div>
      );
    }

    // Simple chart rendering (in a real app, you'd use Chart.js, D3, or similar)
    const maxValue = Math.max(...data.datasets[0].data);
    // const minValue = Math.min(...data.datasets[0].data); // Unused variable
    // const range = maxValue - minValue; // Unused variable

    return (
      <div className="space-y-4">
        {/* Chart Area */}
        <div className="h-64 relative">
          {type === 'bar' && (
            <div className="flex items-end justify-between h-full space-x-2">
              {data.labels.map((label, index) => {
                const value = data.datasets[0].data[index] || 0;
                const height = maxValue > 0 ? (value / maxValue) * 100 : 0;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className="w-full bg-gradient-to-t from-nasa-blue to-nasa-blue/60 rounded-t"
                    />
                    <div className="text-xs text-gray-400 mt-2 text-center">
                      {label}
                    </div>
                    <div className="text-xs text-nasa-blue font-medium mt-1">
                      {value}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {type === 'line' && (
            <div className="relative h-full">
              <svg className="w-full h-full" viewBox="0 0 400 200">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0B3D91" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#0B3D91" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                
                {/* Grid lines */}
                {[0, 25, 50, 75, 100].map((y, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={y * 2}
                    x2="400"
                    y2={y * 2}
                    stroke="#333"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                ))}

                {/* Data line */}
                <polyline
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="3"
                  points={data.labels.map((_, index) => {
                    const x = (index / (data.labels.length - 1)) * 380 + 10;
                    const value = data.datasets[0].data[index] || 0;
                    const y = maxValue > 0 ? 200 - ((value / maxValue) * 180) - 10 : 190;
                    return `${x},${y}`;
                  }).join(' ')}
                />

                {/* Data points */}
                {data.labels.map((_, index) => {
                  const x = (index / (data.labels.length - 1)) * 380 + 10;
                  const value = data.datasets[0].data[index] || 0;
                  const y = maxValue > 0 ? 200 - ((value / maxValue) * 180) - 10 : 190;
                  return (
                    <circle
                      key={index}
                      cx={x}
                      cy={y}
                      r="4"
                      fill="#0B3D91"
                      className="hover:r-6 transition-all"
                    />
                  );
                })}
              </svg>
            </div>
          )}

          {type === 'pie' && (
            <div className="flex items-center justify-center h-full">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {data.datasets[0].data.map((value, index) => {
                    const total = data.datasets[0].data.reduce((sum, val) => sum + val, 0);
                    // const percentage = (value / total) * 100; // Unused variable
                    const angle = (value / total) * 360;
                    const cumulativeAngle = data.datasets[0].data.slice(0, index).reduce((sum, val) => sum + (val / total) * 360, 0);
                    
                    const colors = ['#0B3D91', '#E03C31', '#4CAF50', '#FF9800', '#9C27B0'];
                    
                    return (
                      <path
                        key={index}
                        d={`M 50,50 L ${50 + 40 * Math.cos((cumulativeAngle * Math.PI) / 180)},${50 + 40 * Math.sin((cumulativeAngle * Math.PI) / 180)} A 40,40 0 ${angle > 180 ? 1 : 0},1 ${50 + 40 * Math.cos(((cumulativeAngle + angle) * Math.PI) / 180)},${50 + 40 * Math.sin(((cumulativeAngle + angle) * Math.PI) / 180)} Z`}
                        fill={colors[index % colors.length]}
                        className="hover:opacity-80 transition-opacity"
                      />
                    );
                  })}
                </svg>
              </div>
            </div>
          )}

          {type === 'scatter' && (
            <div className="relative h-full">
              <svg className="w-full h-full" viewBox="0 0 400 200">
                {/* Grid */}
                {[0, 25, 50, 75, 100].map((y, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={y * 2}
                    x2="400"
                    y2={y * 2}
                    stroke="#333"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                ))}
                
                {/* Scatter points */}
                {type === 'scatter' && Array.isArray(data.datasets[0].data) && 
                 data.datasets[0].data.length > 0 && 
                 typeof data.datasets[0].data[0] === 'object' && 
                 'x' in data.datasets[0].data[0] && 
                 'y' in data.datasets[0].data[0] &&
                 (data.datasets[0].data as unknown as { x: number; y: number }[]).map((point: { x: number; y: number }, index: number) => (
                  <circle
                    key={index}
                    cx={point.x * 4}
                    cy={200 - point.y * 2}
                    r="6"
                    fill="#0B3D91"
                    className="hover:r-8 transition-all"
                  />
                ))}
              </svg>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 justify-center">
          {data.labels.map((label, index) => (
            <div key={index} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ 
                  backgroundColor: Array.isArray(data.datasets[0].backgroundColor) 
                    ? data.datasets[0].backgroundColor[index] 
                    : data.datasets[0].backgroundColor || '#0B3D91'
                }}
              />
              <span className="text-sm text-gray-300">{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-card-enhanced p-6 ${className}`}
    >
      <div className="flex items-center gap-3 mb-4">
        {getIcon()}
        <h3 className="font-orbitron text-lg font-semibold text-white">{title}</h3>
      </div>
      
      {renderChart()}
      
      {/* Data Summary */}
      {data && data.datasets && data.datasets.length > 0 && data.datasets[0] && data.datasets[0].data && data.datasets[0].data.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Max Value:</span>
              <span className="text-white ml-2">{Math.max(...data.datasets[0].data)}</span>
            </div>
            <div>
              <span className="text-gray-400">Min Value:</span>
              <span className="text-white ml-2">{Math.min(...data.datasets[0].data)}</span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}