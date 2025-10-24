import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface DataCollection {
  id: string;
  title: string;
  type: 'field-data' | 'lab-analysis' | 'survey' | 'sensor-data' | 'weather-data';
  category: 'crop' | 'soil' | 'climate' | 'pest' | 'yield';
  status: 'collecting' | 'processing' | 'analyzed' | 'published';
  startDate: string;
  endDate: string;
  location: string;
  researcher: string;
  dataPoints: number;
  frequency: string;
  parameters: string[];
  instruments: string[];
  quality: 'excellent' | 'good' | 'fair' | 'poor';
  description: string;
  files: string[];
  analysis?: {
    summary: string;
    keyFindings: string[];
    recommendations: string[];
  };
}

const ResearcherData: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dataCollections, setDataCollections] = useState<DataCollection[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchDataCollections();
  }, []);

  const fetchDataCollections = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/researcher/data');
      
      if (response.success && response.data) {
        setDataCollections(response.data);
      } else {
        // Fallback to mock data
        setDataCollections([
          {
            id: '1',
            title: 'Maize Yield Data Collection 2024',
            type: 'field-data',
            category: 'yield',
            status: 'collecting',
            startDate: '2024-01-15',
            endDate: '2024-12-31',
            location: 'Research Farm Station A',
            researcher: 'Dr. Sarah Johnson',
            dataPoints: 1250,
            frequency: 'Weekly',
            parameters: ['Yield per hectare', 'Plant height', 'Ear weight', 'Grain moisture'],
            instruments: ['Digital scale', 'Measuring tape', 'Moisture meter', 'GPS device'],
            quality: 'excellent',
            description: 'Comprehensive yield data collection for maize varieties under different growing conditions',
            files: ['yield_data_2024.csv', 'field_notes.pdf', 'photos.zip'],
            analysis: {
              summary: 'Preliminary analysis shows 15% yield variation across different treatments',
              keyFindings: [
                'Variety A shows highest yield potential',
                'Irrigation timing significantly affects yield',
                'Soil type impacts plant growth patterns'
              ],
              recommendations: [
                'Continue monitoring for full season',
                'Analyze soil samples for nutrient content',
                'Document weather patterns correlation'
              ]
            }
          },
          {
            id: '2',
            title: 'Soil Microbiome Analysis',
            type: 'lab-analysis',
            category: 'soil',
            status: 'analyzed',
            startDate: '2023-06-01',
            endDate: '2024-01-31',
            location: 'Laboratory Complex',
            researcher: 'Dr. James Wilson',
            dataPoints: 500,
            frequency: 'Monthly',
            parameters: ['Bacterial diversity', 'Fungal communities', 'pH levels', 'Organic matter'],
            instruments: ['DNA sequencer', 'Microscope', 'pH meter', 'Spectrophotometer'],
            quality: 'excellent',
            description: 'Comprehensive soil microbiome analysis across different agricultural systems',
            files: ['microbiome_data.csv', 'sequencing_results.fastq', 'analysis_report.pdf'],
            analysis: {
              summary: 'Significant differences in microbial communities between conventional and organic farming systems',
              keyFindings: [
                'Organic systems show 30% higher microbial diversity',
                'Beneficial bacteria more abundant in organic soils',
                'pH levels correlate with microbial community structure'
              ],
              recommendations: [
                'Promote organic farming practices',
                'Develop microbial inoculants',
                'Monitor long-term soil health trends'
              ]
            }
          },
          {
            id: '3',
            title: 'Weather Station Data Collection',
            type: 'sensor-data',
            category: 'climate',
            status: 'processing',
            startDate: '2024-01-01',
            endDate: '2024-12-31',
            location: 'Multiple Research Sites',
            researcher: 'Dr. Maria Rodriguez',
            dataPoints: 8760,
            frequency: 'Hourly',
            parameters: ['Temperature', 'Humidity', 'Rainfall', 'Wind speed', 'Solar radiation'],
            instruments: ['Weather station', 'Rain gauge', 'Anemometer', 'Pyranometer'],
            quality: 'good',
            description: 'Continuous weather monitoring for climate impact assessment on agricultural systems',
            files: ['weather_data_2024.csv', 'sensor_calibration.pdf'],
            analysis: {
              summary: 'Weather patterns show significant variation affecting crop growth cycles',
              keyFindings: [
                'Temperature increased by 2°C compared to last year',
                'Rainfall patterns shifted by 3 weeks',
                'Solar radiation levels within normal range'
              ],
              recommendations: [
                'Adjust planting schedules',
                'Implement water conservation measures',
                'Monitor for pest outbreaks'
              ]
            }
          },
          {
            id: '4',
            title: 'Farmer Survey on Technology Adoption',
            type: 'survey',
            category: 'crop',
            status: 'published',
            startDate: '2023-09-01',
            endDate: '2023-11-30',
            location: 'Rural Communities',
            researcher: 'Dr. Ahmed Hassan',
            dataPoints: 300,
            frequency: 'One-time',
            parameters: ['Technology awareness', 'Adoption rates', 'Barriers', 'Benefits perceived'],
            instruments: ['Survey questionnaire', 'Interview guide', 'Digital recorder'],
            quality: 'good',
            description: 'Survey of farmers to understand technology adoption patterns and barriers',
            files: ['survey_responses.csv', 'interview_transcripts.pdf', 'analysis_report.pdf'],
            analysis: {
              summary: 'Low technology adoption rates due to cost and knowledge barriers',
              keyFindings: [
                'Only 25% of farmers use modern technologies',
                'Cost is the primary barrier (60% of respondents)',
                'Training programs show positive impact on adoption'
              ],
              recommendations: [
                'Develop affordable technology packages',
                'Increase training and extension services',
                'Create demonstration farms'
              ]
            }
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching data collections:', error);
      // Set empty array on error
      setDataCollections([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredDataCollections = dataCollections.filter(collection => {
    const matchesSearch = collection.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         collection.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || collection.type === filterType;
    const matchesStatus = filterStatus === 'all' || collection.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'collecting': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'analyzed': return 'bg-green-100 text-green-800';
      case 'published': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'fair': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'field-data': return '🌾';
      case 'lab-analysis': return '🧪';
      case 'survey': return '📋';
      case 'sensor-data': return '📡';
      case 'weather-data': return '🌤️';
      default: return '📊';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'crop': return 'bg-green-100 text-green-800';
      case 'soil': return 'bg-brown-100 text-brown-800';
      case 'climate': return 'bg-blue-100 text-blue-800';
      case 'pest': return 'bg-red-100 text-red-800';
      case 'yield': return 'bg-yellow-100 text-yellow-800';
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
            Data Collection
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your research data collection activities and track their progress
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search data collections..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="field-data">Field Data</option>
                <option value="lab-analysis">Lab Analysis</option>
                <option value="survey">Survey</option>
                <option value="sensor-data">Sensor Data</option>
                <option value="weather-data">Weather Data</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="collecting">Collecting</option>
                <option value="processing">Processing</option>
                <option value="analyzed">Analyzed</option>
                <option value="published">Published</option>
              </select>
            </div>
            <button
              onClick={() => console.log('New collection modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              New Collection
            </button>
          </div>
        </div>

        {/* Data Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDataCollections.map((collection) => (
            <div
              key={collection.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getTypeIcon(collection.type)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight">{collection.title}</h3>
                    <div className="flex space-x-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(collection.category)}`}>
                        {collection.category}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityColor(collection.quality)}`}>
                        {collection.quality}
                      </span>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(collection.status)}`}>
                  {collection.status}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{collection.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Researcher:</span>
                  <span className="text-gray-800 text-xs">{collection.researcher}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Data Points:</span>
                  <span className="text-gray-800 font-semibold">{collection.dataPoints.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frequency:</span>
                  <span className="text-gray-800 text-xs">{collection.frequency}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-800 text-xs">{collection.location}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Parameters:</h4>
                <div className="flex flex-wrap gap-1">
                  {collection.parameters.slice(0, 3).map((param, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full"
                    >
                      {param}
                    </span>
                  ))}
                  {collection.parameters.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{collection.parameters.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {collection.analysis && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Analysis Summary:</h4>
                  <p className="text-sm text-gray-600 bg-purple-50 p-2 rounded line-clamp-2">{collection.analysis.summary}</p>
                </div>
              )}

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Files:</h4>
                <div className="flex flex-wrap gap-1">
                  {collection.files.slice(0, 2).map((file, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {file}
                    </span>
                  ))}
                  {collection.files.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{collection.files.length - 2} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-sm">
                  View Details
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredDataCollections.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No data collections found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResearcherData;
