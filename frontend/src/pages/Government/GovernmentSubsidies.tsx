import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Subsidy {
  id: string;
  title: string;
  description: string;
  type: 'fertilizer' | 'seed' | 'equipment' | 'irrigation' | 'training';
  amount: number;
  currency: string;
  status: 'active' | 'paused' | 'completed' | 'cancelled';
  startDate: string;
  endDate: string;
  targetBeneficiaries: number;
  currentBeneficiaries: number;
  budget: number;
  utilized: number;
  requirements: string[];
  eligibility: string[];
  distributionMethod: string;
  regions: string[];
}

const GovernmentSubsidies: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [subsidies, setSubsidies] = useState<Subsidy[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchSubsidies();
  }, []);

  const fetchSubsidies = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/government/subsidies');
      
      if (response.success && response.data) {
        setSubsidies(response.data);
      } else {
        // Fallback to mock data
        setSubsidies([
          {
            id: '1',
            title: 'Fertilizer Subsidy Program 2024',
            description: 'Government subsidy program to provide affordable fertilizers to smallholder farmers',
            type: 'fertilizer',
            amount: 5000,
            currency: 'NGN',
            status: 'active',
            startDate: '2024-01-01',
            endDate: '2024-12-31',
            targetBeneficiaries: 100000,
            currentBeneficiaries: 75000,
            budget: 500000000,
            utilized: 375000000,
            requirements: ['Valid farmer ID', 'Land ownership proof', 'Bank account'],
            eligibility: ['Smallholder farmers', 'Registered cooperatives', 'Women farmers'],
            distributionMethod: 'Direct bank transfer',
            regions: ['North', 'South', 'East', 'West', 'Central']
          },
          {
            id: '2',
            title: 'Improved Seed Distribution Initiative',
            description: 'Subsidy program for high-yield and disease-resistant crop seeds',
            type: 'seed',
            amount: 3000,
            currency: 'NGN',
            status: 'active',
            startDate: '2024-02-01',
            endDate: '2024-11-30',
            targetBeneficiaries: 50000,
            currentBeneficiaries: 32000,
            budget: 150000000,
            utilized: 96000000,
            requirements: ['Farm registration', 'Seed certification', 'Planting plan'],
            eligibility: ['Registered farmers', 'Agricultural cooperatives', 'Youth farmers'],
            distributionMethod: 'Collection centers',
            regions: ['North', 'South', 'East']
          },
          {
            id: '3',
            title: 'Agricultural Equipment Loan Scheme',
            description: 'Low-interest loan program for purchasing agricultural machinery and equipment',
            type: 'equipment',
            amount: 500000,
            currency: 'NGN',
            status: 'paused',
            startDate: '2023-06-01',
            endDate: '2024-05-31',
            targetBeneficiaries: 2000,
            currentBeneficiaries: 1500,
            budget: 1000000000,
            utilized: 750000000,
            requirements: ['Business plan', 'Collateral', 'Credit history', 'Equipment quote'],
            eligibility: ['Commercial farmers', 'Agricultural businesses', 'Cooperatives'],
            distributionMethod: 'Bank loans',
            regions: ['All regions']
          },
          {
            id: '4',
            title: 'Irrigation Development Support',
            description: 'Subsidy for irrigation system installation and water management',
            type: 'irrigation',
            amount: 100000,
            currency: 'NGN',
            status: 'completed',
            startDate: '2023-01-01',
            endDate: '2023-12-31',
            targetBeneficiaries: 1000,
            currentBeneficiaries: 950,
            budget: 100000000,
            utilized: 95000000,
            requirements: ['Water rights', 'Land survey', 'Technical assessment'],
            eligibility: ['Farmers with water access', 'Irrigation cooperatives'],
            distributionMethod: 'Direct payment to contractors',
            regions: ['North', 'Central']
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching subsidies:', error);
      // Set empty array on error
      setSubsidies([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredSubsidies = subsidies.filter(subsidy => {
    const matchesSearch = subsidy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         subsidy.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || subsidy.type === filterType;
    const matchesStatus = filterStatus === 'all' || subsidy.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'fertilizer': return '🌱';
      case 'seed': return '🌾';
      case 'equipment': return '🚜';
      case 'irrigation': return '💧';
      case 'training': return '📚';
      default: return '💰';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'fertilizer': return 'bg-green-100 text-green-800';
      case 'seed': return 'bg-yellow-100 text-yellow-800';
      case 'equipment': return 'bg-blue-100 text-blue-800';
      case 'irrigation': return 'bg-cyan-100 text-cyan-800';
      case 'training': return 'bg-purple-100 text-purple-800';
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
            Subsidy Management
          </h1>
          <p className="text-gray-600 text-lg">
            Manage government agricultural subsidies and track their distribution
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search subsidies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="fertilizer">Fertilizer</option>
                <option value="seed">Seed</option>
                <option value="equipment">Equipment</option>
                <option value="irrigation">Irrigation</option>
                <option value="training">Training</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <button
              onClick={() => console.log('New subsidy modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              New Subsidy
            </button>
          </div>
        </div>

        {/* Subsidies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubsidies.map((subsidy) => (
            <div
              key={subsidy.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getTypeIcon(subsidy.type)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight">{subsidy.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(subsidy.type)}`}>
                      {subsidy.type}
                    </span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(subsidy.status)}`}>
                  {subsidy.status}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{subsidy.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Amount:</span>
                  <span className="text-gray-800 font-semibold">{subsidy.currency} {subsidy.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Budget:</span>
                  <span className="text-gray-800 font-semibold">{subsidy.currency} {(subsidy.budget / 1000000).toFixed(0)}M</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="text-gray-800 text-xs">
                    {new Date(subsidy.startDate).toLocaleDateString()} - {new Date(subsidy.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Distribution:</span>
                  <span className="text-gray-800 text-xs">{subsidy.distributionMethod}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Beneficiaries:</h4>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(subsidy.currentBeneficiaries / subsidy.targetBeneficiaries) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Current: {subsidy.currentBeneficiaries.toLocaleString()}</span>
                  <span>Target: {subsidy.targetBeneficiaries.toLocaleString()}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Budget Utilization:</h4>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(subsidy.utilized / subsidy.budget) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Used: {subsidy.currency} {(subsidy.utilized / 1000000).toFixed(1)}M</span>
                  <span>Remaining: {subsidy.currency} {((subsidy.budget - subsidy.utilized) / 1000000).toFixed(1)}M</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Regions:</h4>
                <div className="flex flex-wrap gap-1">
                  {subsidy.regions.map((region, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {region}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
                  View Details
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredSubsidies.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💰</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No subsidies found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GovernmentSubsidies;
