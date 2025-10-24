import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Program {
  id: string;
  name: string;
  description: string;
  category: 'education' | 'healthcare' | 'agriculture' | 'environment' | 'women-empowerment';
  status: 'planning' | 'active' | 'completed' | 'paused';
  startDate: string;
  endDate: string;
  budget: number;
  beneficiaries: number;
  location: string;
  team: string[];
  objectives: string[];
  impact?: string;
}

const NGOPrograms: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/ngo/programs');
      
      if (response.success && response.data) {
        setPrograms(response.data);
      } else {
        // Fallback to mock data
        setPrograms([
          {
            id: '1',
            name: 'Sustainable Farming Education',
            description: 'Training farmers on sustainable agricultural practices and modern techniques',
            category: 'education',
            status: 'active',
            startDate: '2024-01-01',
            endDate: '2024-12-31',
            budget: 500000,
            beneficiaries: 500,
            location: 'Rural Communities',
            team: ['Dr. Sarah Johnson', 'Mike Chen', 'Aisha Mohammed'],
            objectives: ['Train 500 farmers', 'Increase crop yield by 30%', 'Reduce chemical usage by 50%'],
            impact: 'Successfully trained 300 farmers so far with 25% yield increase reported'
          },
          {
            id: '2',
            name: 'Community Health Outreach',
            description: 'Providing healthcare services and health education to underserved communities',
            category: 'healthcare',
            status: 'active',
            startDate: '2024-02-01',
            endDate: '2024-11-30',
            budget: 750000,
            beneficiaries: 1000,
            location: 'Urban Slums',
            team: ['Dr. James Wilson', 'Nurse Mary Okonkwo', 'Community Health Workers'],
            objectives: ['Serve 1000 patients', 'Conduct 50 health workshops', 'Establish 5 health centers'],
            impact: 'Served 400 patients and conducted 20 workshops'
          },
          {
            id: '3',
            name: 'Women Empowerment Initiative',
            description: 'Empowering women through skills training, microfinance, and leadership development',
            category: 'women-empowerment',
            status: 'planning',
            startDate: '2024-03-01',
            endDate: '2024-12-31',
            budget: 300000,
            beneficiaries: 200,
            location: 'Multiple Communities',
            team: ['Fatima Al-Hassan', 'Grace Okafor', 'Volunteer Team'],
            objectives: ['Train 200 women', 'Provide microfinance to 100 women', 'Establish 10 women groups']
          },
          {
            id: '4',
            name: 'Environmental Conservation Project',
            description: 'Tree planting and environmental awareness program for climate change mitigation',
            category: 'environment',
            status: 'completed',
            startDate: '2023-06-01',
            endDate: '2023-12-31',
            budget: 200000,
            beneficiaries: 300,
            location: 'Forest Reserves',
            team: ['Environmental Team', 'Local Volunteers'],
            objectives: ['Plant 10,000 trees', 'Educate 300 people', 'Establish 5 conservation areas'],
            impact: 'Successfully planted 12,000 trees and educated 350 people'
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching programs:', error);
      // Set empty array on error
      setPrograms([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPrograms = programs.filter(program => {
    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || program.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || program.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'planning': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'education': return '📚';
      case 'healthcare': return '🏥';
      case 'agriculture': return '🌱';
      case 'environment': return '🌍';
      case 'women-empowerment': return '👩';
      default: return '🎯';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'education': return 'bg-blue-100 text-blue-800';
      case 'healthcare': return 'bg-red-100 text-red-800';
      case 'agriculture': return 'bg-green-100 text-green-800';
      case 'environment': return 'bg-emerald-100 text-emerald-800';
      case 'women-empowerment': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-white/20 rounded-lg w-64 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-80 bg-white/20 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Program Management
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your NGO programs and track their impact on communities
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search programs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="education">Education</option>
                <option value="healthcare">Healthcare</option>
                <option value="agriculture">Agriculture</option>
                <option value="environment">Environment</option>
                <option value="women-empowerment">Women Empowerment</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="planning">Planning</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="paused">Paused</option>
              </select>
            </div>
            <button
              onClick={() => console.log('New program modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              New Program
            </button>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getCategoryIcon(program.category)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{program.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(program.category)}`}>
                      {program.category.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(program.status)}`}>
                  {program.status}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4">{program.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Budget:</span>
                  <span className="text-gray-800 font-semibold">${program.budget.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Beneficiaries:</span>
                  <span className="text-gray-800 font-semibold">{program.beneficiaries.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="text-gray-800">
                    {new Date(program.startDate).toLocaleDateString()} - {new Date(program.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-800">{program.location}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Objectives:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {program.objectives.slice(0, 2).map((objective, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                      {objective}
                    </li>
                  ))}
                  {program.objectives.length > 2 && (
                    <li className="text-green-600 text-xs">+{program.objectives.length - 2} more objectives</li>
                  )}
                </ul>
              </div>

              {program.impact && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Impact:</h4>
                  <p className="text-sm text-gray-600 bg-green-50 p-2 rounded">{program.impact}</p>
                </div>
              )}

              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm">
                  View Details
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No programs found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NGOPrograms;
