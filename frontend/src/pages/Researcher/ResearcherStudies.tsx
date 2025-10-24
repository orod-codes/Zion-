import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Study {
  id: string;
  title: string;
  description: string;
  category: 'crop-research' | 'soil-analysis' | 'climate-research' | 'pest-management' | 'yield-optimization';
  status: 'planning' | 'active' | 'data-analysis' | 'completed' | 'published';
  priority: 'low' | 'medium' | 'high' | 'critical';
  startDate: string;
  endDate: string;
  principalInvestigator: string;
  team: string[];
  budget: number;
  location: string;
  objectives: string[];
  methodology: string;
  results?: {
    summary: string;
    keyFindings: string[];
    recommendations: string[];
  };
  publications: string[];
}

const ResearcherStudies: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [studies, setStudies] = useState<Study[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchStudies();
  }, []);

  const fetchStudies = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/researcher/studies');
      
      if (response.success && response.data) {
        setStudies(response.data);
      } else {
        // Fallback to mock data
        setStudies([
          {
            id: '1',
            title: 'Optimizing Maize Yield Through Precision Agriculture',
            description: 'Comprehensive study on the impact of precision agriculture techniques on maize yield in different soil types',
            category: 'yield-optimization',
            status: 'active',
            priority: 'high',
            startDate: '2024-01-15',
            endDate: '2024-12-31',
            principalInvestigator: 'Dr. Sarah Johnson',
            team: ['Dr. Mike Chen', 'Research Assistant Aisha', 'Field Technician John'],
            budget: 150000,
            location: 'Research Farm Station A',
            objectives: [
              'Increase maize yield by 25%',
              'Reduce water usage by 30%',
              'Optimize fertilizer application',
              'Document best practices'
            ],
            methodology: 'Randomized controlled trials with precision agriculture tools including GPS-guided planting, variable rate fertilization, and soil moisture sensors.',
            results: {
              summary: 'Preliminary results show 18% yield increase with 25% water reduction in test plots.',
              keyFindings: [
                'Precision planting increased germination rate by 12%',
                'Variable rate fertilization reduced input costs by 20%',
                'Soil moisture sensors improved irrigation efficiency'
              ],
              recommendations: [
                'Implement precision agriculture on 50% of test farms',
                'Train farmers on new technologies',
                'Develop cost-benefit analysis for wider adoption'
              ]
            },
            publications: ['Interim Report Q2 2024', 'Conference Paper - Agricultural Science Summit']
          },
          {
            id: '2',
            title: 'Climate Change Impact on Soil Microbiome',
            description: 'Long-term study examining how climate change affects soil microbial communities and crop health',
            category: 'soil-analysis',
            status: 'data-analysis',
            priority: 'critical',
            startDate: '2023-06-01',
            endDate: '2024-06-30',
            principalInvestigator: 'Dr. James Wilson',
            team: ['Dr. Maria Rodriguez', 'Lab Technician David', 'Data Analyst Lisa'],
            budget: 200000,
            location: 'Multiple Research Sites',
            objectives: [
              'Characterize soil microbiome changes',
              'Assess impact on crop health',
              'Develop adaptation strategies',
              'Create predictive models'
            ],
            methodology: 'Multi-site sampling with DNA sequencing, soil analysis, and crop health monitoring over 12 months.',
            results: {
              summary: 'Significant changes in microbial diversity observed in response to temperature and precipitation variations.',
              keyFindings: [
                '15% reduction in beneficial bacteria in warmer sites',
                'Increased pathogen presence in drought-affected areas',
                'Positive correlation between microbial diversity and crop yield'
              ],
              recommendations: [
                'Develop microbial inoculants for climate adaptation',
                'Implement soil health monitoring protocols',
                'Create farmer education programs'
              ]
            },
            publications: ['Nature Soil Science - Under Review', 'Research Bulletin Q1 2024']
          },
          {
            id: '3',
            title: 'Integrated Pest Management for Smallholder Farmers',
            description: 'Developing sustainable pest management strategies for resource-limited farming systems',
            category: 'pest-management',
            status: 'completed',
            priority: 'medium',
            startDate: '2023-03-01',
            endDate: '2024-02-28',
            principalInvestigator: 'Dr. Fatima Al-Hassan',
            team: ['Dr. Robert Kim', 'Extension Officer Grace', 'Farmer Cooperatives'],
            budget: 100000,
            location: 'Rural Farming Communities',
            objectives: [
              'Reduce pesticide use by 40%',
              'Maintain crop yield levels',
              'Improve farmer knowledge',
              'Develop scalable solutions'
            ],
            methodology: 'Participatory research with farmer field schools, biological control agents, and cultural practices.',
            results: {
              summary: 'Successfully reduced pesticide use by 35% while maintaining 95% of original yield levels.',
              keyFindings: [
                'Biological control agents effective against 80% of target pests',
                'Cultural practices reduced pest pressure by 25%',
                'Farmer adoption rate of 70% in pilot communities'
              ],
              recommendations: [
                'Scale up to 100 additional communities',
                'Develop training materials for extension workers',
                'Establish biological control agent production facilities'
              ]
            },
            publications: ['Journal of Sustainable Agriculture - Published', 'Extension Manual - IPM Guide']
          },
          {
            id: '4',
            title: 'Drought-Resistant Crop Varieties Development',
            description: 'Breeding and testing drought-resistant varieties of staple crops for climate adaptation',
            category: 'crop-research',
            status: 'planning',
            priority: 'high',
            startDate: '2024-04-01',
            endDate: '2026-03-31',
            principalInvestigator: 'Dr. Ahmed Hassan',
            team: ['Dr. Jennifer Lee', 'Plant Breeder Carlos', 'Field Research Team'],
            budget: 300000,
            location: 'Research Station B',
            objectives: [
              'Develop 5 drought-resistant varieties',
              'Test under various stress conditions',
              'Evaluate nutritional content',
              'Prepare for commercial release'
            ],
            methodology: 'Conventional and molecular breeding techniques, stress testing, and nutritional analysis.',
            publications: []
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching studies:', error);
      // Set empty array on error
      setStudies([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredStudies = studies.filter(study => {
    const matchesSearch = study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         study.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || study.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || study.status === filterStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'data-analysis': return 'bg-purple-100 text-purple-800';
      case 'planning': return 'bg-yellow-100 text-yellow-800';
      case 'published': return 'bg-gray-100 text-gray-800';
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
      case 'crop-research': return '🌱';
      case 'soil-analysis': return '🌍';
      case 'climate-research': return '🌤️';
      case 'pest-management': return '🐛';
      case 'yield-optimization': return '📈';
      default: return '🔬';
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
            Research Studies
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your research studies and track their progress and outcomes
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search studies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="crop-research">Crop Research</option>
                <option value="soil-analysis">Soil Analysis</option>
                <option value="climate-research">Climate Research</option>
                <option value="pest-management">Pest Management</option>
                <option value="yield-optimization">Yield Optimization</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="planning">Planning</option>
                <option value="active">Active</option>
                <option value="data-analysis">Data Analysis</option>
                <option value="completed">Completed</option>
                <option value="published">Published</option>
              </select>
            </div>
            <button
              onClick={() => console.log('New study modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              New Study
            </button>
          </div>
        </div>

        {/* Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getCategoryIcon(study.category)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight">{study.title}</h3>
                    <span className="text-xs text-gray-600 capitalize">{study.category.replace('-', ' ')}</span>
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(study.status)}`}>
                    {study.status}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(study.priority)}`}>
                    {study.priority}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{study.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">PI:</span>
                  <span className="text-gray-800 text-xs">{study.principalInvestigator}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Budget:</span>
                  <span className="text-gray-800 font-semibold">${study.budget.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration:</span>
                  <span className="text-gray-800">
                    {new Date(study.startDate).toLocaleDateString()} - {new Date(study.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-800 text-xs">{study.location}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Objectives:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {study.objectives.slice(0, 2).map((objective, index) => (
                    <li key={index} className="flex items-center">
                      <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                      {objective}
                    </li>
                  ))}
                  {study.objectives.length > 2 && (
                    <li className="text-purple-600 text-xs">+{study.objectives.length - 2} more objectives</li>
                  )}
                </ul>
              </div>

              {study.results && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Key Results:</h4>
                  <p className="text-sm text-gray-600 bg-purple-50 p-2 rounded line-clamp-2">{study.results.summary}</p>
                </div>
              )}

              {study.publications.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Publications:</h4>
                  <div className="flex flex-wrap gap-1">
                    {study.publications.slice(0, 2).map((pub, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {pub}
                      </span>
                    ))}
                    {study.publications.length > 2 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        +{study.publications.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-sm">
                  View Details
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredStudies.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔬</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No studies found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResearcherStudies;
