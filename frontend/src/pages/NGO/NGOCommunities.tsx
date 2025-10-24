import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Community {
  id: string;
  name: string;
  location: string;
  population: number;
  type: 'rural' | 'urban' | 'semi-urban';
  status: 'active' | 'inactive' | 'under-review';
  programs: string[];
  needs: string[];
  contact: string;
  establishedDate: string;
  impact: {
    beneficiaries: number;
    programsCompleted: number;
    satisfaction: number;
  };
}

const NGOCommunities: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchCommunities();
  }, []);

  const fetchCommunities = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/ngo/communities');
      
      if (response.success && response.data) {
        setCommunities(response.data);
      } else {
        // Fallback to mock data
        setCommunities([
          {
            id: '1',
            name: 'Rural Village A',
            location: 'Northern Region',
            population: 2500,
            type: 'rural',
            status: 'active',
            programs: ['Sustainable Farming', 'Health Outreach', 'Education Support'],
            needs: ['Clean Water', 'Healthcare', 'Agricultural Training'],
            contact: 'Chief Mohammed Ibrahim',
            establishedDate: '2023-01-15',
            impact: {
              beneficiaries: 800,
              programsCompleted: 5,
              satisfaction: 85
            }
          },
          {
            id: '2',
            name: 'Urban Slum B',
            location: 'Capital City',
            population: 5000,
            type: 'urban',
            status: 'active',
            programs: ['Health Outreach', 'Women Empowerment', 'Youth Development'],
            needs: ['Sanitation', 'Education', 'Employment'],
            contact: 'Community Leader Sarah Johnson',
            establishedDate: '2023-03-20',
            impact: {
              beneficiaries: 1200,
              programsCompleted: 8,
              satisfaction: 78
            }
          },
          {
            id: '3',
            name: 'Semi-Urban Town C',
            location: 'Central Region',
            population: 3500,
            type: 'semi-urban',
            status: 'under-review',
            programs: ['Environmental Conservation', 'Skills Training'],
            needs: ['Waste Management', 'Skills Development', 'Market Access'],
            contact: 'Mayor David Okonkwo',
            establishedDate: '2023-06-10',
            impact: {
              beneficiaries: 600,
              programsCompleted: 3,
              satisfaction: 72
            }
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching communities:', error);
      // Set empty array on error
      setCommunities([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredCommunities = communities.filter(community => {
    const matchesSearch = community.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         community.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || community.type === filterType;
    const matchesStatus = filterStatus === 'all' || community.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      case 'under-review': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'rural': return '🌾';
      case 'urban': return '🏙️';
      case 'semi-urban': return '🏘️';
      default: return '🏘️';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'rural': return 'bg-green-100 text-green-800';
      case 'urban': return 'bg-blue-100 text-blue-800';
      case 'semi-urban': return 'bg-purple-100 text-purple-800';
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
            Community Outreach
          </h1>
          <p className="text-gray-600 text-lg">
            Manage communities and track your outreach programs and impact
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search communities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="rural">Rural</option>
                <option value="urban">Urban</option>
                <option value="semi-urban">Semi-Urban</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="under-review">Under Review</option>
              </select>
            </div>
            <button
              onClick={() => console.log('Add community modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              Add Community
            </button>
          </div>
        </div>

        {/* Communities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCommunities.map((community) => (
            <div
              key={community.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getTypeIcon(community.type)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{community.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(community.type)}`}>
                      {community.type.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(community.status)}`}>
                  {community.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-800">{community.location}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Population:</span>
                  <span className="text-gray-800 font-semibold">{community.population.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Contact:</span>
                  <span className="text-gray-800">{community.contact}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Established:</span>
                  <span className="text-gray-800">{new Date(community.establishedDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Active Programs:</h4>
                <div className="flex flex-wrap gap-1">
                  {community.programs.slice(0, 3).map((program, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
                    >
                      {program}
                    </span>
                  ))}
                  {community.programs.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{community.programs.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Key Needs:</h4>
                <div className="flex flex-wrap gap-1">
                  {community.needs.slice(0, 2).map((need, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full"
                    >
                      {need}
                    </span>
                  ))}
                  {community.needs.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{community.needs.length - 2} more
                    </span>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Impact Summary:</h4>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-green-50 p-2 rounded">
                    <div className="text-lg font-semibold text-green-800">{community.impact.beneficiaries}</div>
                    <div className="text-xs text-green-600">Beneficiaries</div>
                  </div>
                  <div className="bg-blue-50 p-2 rounded">
                    <div className="text-lg font-semibold text-blue-800">{community.impact.programsCompleted}</div>
                    <div className="text-xs text-blue-600">Programs</div>
                  </div>
                  <div className="bg-purple-50 p-2 rounded">
                    <div className="text-lg font-semibold text-purple-800">{community.impact.satisfaction}%</div>
                    <div className="text-xs text-purple-600">Satisfaction</div>
                  </div>
                </div>
              </div>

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

        {filteredCommunities.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏘️</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No communities found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NGOCommunities;
