import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Policy {
  id: string;
  title: string;
  description: string;
  category: 'agriculture' | 'environment' | 'rural-development' | 'food-security' | 'climate';
  status: 'draft' | 'under-review' | 'approved' | 'implemented' | 'expired';
  priority: 'low' | 'medium' | 'high' | 'critical';
  effectiveDate: string;
  expiryDate: string;
  responsibleMinistry: string;
  budget: number;
  impact: {
    beneficiaries: number;
    regions: number;
    expectedOutcome: string;
  };
  stakeholders: string[];
  documents: string[];
}

const GovernmentPolicies: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchPolicies();
  }, []);

  const fetchPolicies = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/government/policies');
      
      if (response.success && response.data) {
        setPolicies(response.data);
      } else {
        // Fallback to mock data
        setPolicies([
          {
            id: '1',
            title: 'National Agricultural Development Policy 2024',
            description: 'Comprehensive policy framework for sustainable agricultural development and food security',
            category: 'agriculture',
            status: 'implemented',
            priority: 'high',
            effectiveDate: '2024-01-01',
            expiryDate: '2026-12-31',
            responsibleMinistry: 'Ministry of Agriculture',
            budget: 50000000,
            impact: {
              beneficiaries: 2000000,
              regions: 12,
              expectedOutcome: 'Increase agricultural productivity by 40%'
            },
            stakeholders: ['Farmers', 'Agricultural Cooperatives', 'Research Institutions', 'Private Sector'],
            documents: ['Policy Document', 'Implementation Guide', 'Budget Allocation']
          },
          {
            id: '2',
            title: 'Climate Change Adaptation Framework',
            description: 'Policy framework for climate change adaptation and mitigation in agricultural sector',
            category: 'climate',
            status: 'under-review',
            priority: 'critical',
            effectiveDate: '2024-06-01',
            expiryDate: '2029-12-31',
            responsibleMinistry: 'Ministry of Environment',
            budget: 30000000,
            impact: {
              beneficiaries: 1500000,
              regions: 8,
              expectedOutcome: 'Reduce climate vulnerability by 30%'
            },
            stakeholders: ['Environmental Agencies', 'Farmers', 'NGOs', 'International Partners'],
            documents: ['Draft Policy', 'Environmental Impact Assessment', 'Stakeholder Consultation Report']
          },
          {
            id: '3',
            title: 'Rural Infrastructure Development Initiative',
            description: 'Comprehensive rural infrastructure development to support agricultural activities',
            category: 'rural-development',
            status: 'approved',
            priority: 'high',
            effectiveDate: '2024-03-01',
            expiryDate: '2027-12-31',
            responsibleMinistry: 'Ministry of Rural Development',
            budget: 75000000,
            impact: {
              beneficiaries: 3000000,
              regions: 15,
              expectedOutcome: 'Improve rural connectivity and access to markets'
            },
            stakeholders: ['Rural Communities', 'Construction Companies', 'Local Governments', 'Development Partners'],
            documents: ['Approved Policy', 'Implementation Plan', 'Budget Breakdown']
          },
          {
            id: '4',
            title: 'Food Security Enhancement Program',
            description: 'Multi-sectoral approach to enhance food security and reduce malnutrition',
            category: 'food-security',
            status: 'draft',
            priority: 'medium',
            effectiveDate: '2024-09-01',
            expiryDate: '2028-12-31',
            responsibleMinistry: 'Ministry of Health',
            budget: 25000000,
            impact: {
              beneficiaries: 1000000,
              regions: 10,
              expectedOutcome: 'Reduce malnutrition by 25%'
            },
            stakeholders: ['Health Workers', 'Nutritionists', 'Community Leaders', 'International Organizations'],
            documents: ['Draft Policy', 'Nutrition Assessment Report', 'Implementation Strategy']
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching policies:', error);
      // Set empty array on error
      setPolicies([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPolicies = policies.filter(policy => {
    const matchesSearch = policy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || policy.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || policy.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'implemented': return 'bg-green-100 text-green-800';
      case 'approved': return 'bg-blue-100 text-blue-800';
      case 'under-review': return 'bg-yellow-100 text-yellow-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'agriculture': return '🌾';
      case 'environment': return '🌍';
      case 'rural-development': return '🏘️';
      case 'food-security': return '🍽️';
      case 'climate': return '🌤️';
      default: return '📋';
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
            Policy Management
          </h1>
          <p className="text-gray-600 text-lg">
            Manage government policies and track their implementation and impact
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search policies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="agriculture">Agriculture</option>
                <option value="environment">Environment</option>
                <option value="rural-development">Rural Development</option>
                <option value="food-security">Food Security</option>
                <option value="climate">Climate</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="draft">Draft</option>
                <option value="under-review">Under Review</option>
                <option value="approved">Approved</option>
                <option value="implemented">Implemented</option>
                <option value="expired">Expired</option>
              </select>
            </div>
            <button
              onClick={() => console.log('New policy modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              New Policy
            </button>
          </div>
        </div>

        {/* Policies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPolicies.map((policy) => (
            <div
              key={policy.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getCategoryIcon(policy.category)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight">{policy.title}</h3>
                    <span className="text-xs text-gray-600 capitalize">{policy.category.replace('-', ' ')}</span>
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                    {policy.status}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(policy.priority)}`}>
                    {policy.priority}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{policy.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Ministry:</span>
                  <span className="text-gray-800 text-xs">{policy.responsibleMinistry}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Budget:</span>
                  <span className="text-gray-800 font-semibold">₦{(policy.budget / 1000000).toFixed(0)}M</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Effective:</span>
                  <span className="text-gray-800">{new Date(policy.effectiveDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Expires:</span>
                  <span className="text-gray-800">{new Date(policy.expiryDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Impact:</h4>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-blue-50 p-2 rounded">
                    <div className="text-sm font-semibold text-blue-800">{(policy.impact.beneficiaries / 1000000).toFixed(1)}M</div>
                    <div className="text-xs text-blue-600">Beneficiaries</div>
                  </div>
                  <div className="bg-green-50 p-2 rounded">
                    <div className="text-sm font-semibold text-green-800">{policy.impact.regions}</div>
                    <div className="text-xs text-green-600">Regions</div>
                  </div>
                  <div className="bg-purple-50 p-2 rounded">
                    <div className="text-xs text-purple-800 line-clamp-2">{policy.impact.expectedOutcome}</div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Stakeholders:</h4>
                <div className="flex flex-wrap gap-1">
                  {policy.stakeholders.slice(0, 3).map((stakeholder, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {stakeholder}
                    </span>
                  ))}
                  {policy.stakeholders.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{policy.stakeholders.length - 3} more
                    </span>
                  )}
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

        {filteredPolicies.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No policies found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GovernmentPolicies;
