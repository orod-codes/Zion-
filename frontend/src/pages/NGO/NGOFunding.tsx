import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Funding {
  id: string;
  title: string;
  source: string;
  type: 'grant' | 'donation' | 'government' | 'corporate' | 'international';
  amount: number;
  currency: string;
  status: 'applied' | 'approved' | 'received' | 'utilized' | 'completed';
  applicationDate: string;
  approvalDate?: string;
  receivedDate?: string;
  purpose: string;
  program: string;
  requirements: string[];
  reportingSchedule: string;
  utilization: {
    used: number;
    remaining: number;
    percentage: number;
  };
}

const NGOFunding: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [funding, setFunding] = useState<Funding[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchFunding();
  }, []);

  const fetchFunding = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/ngo/funding');
      
      if (response.success && response.data) {
        setFunding(response.data);
      } else {
        // Fallback to mock data
        setFunding([
          {
            id: '1',
            title: 'Sustainable Agriculture Development Grant',
            source: 'International Development Agency',
            type: 'international',
            amount: 500000,
            currency: 'USD',
            status: 'received',
            applicationDate: '2023-10-15',
            approvalDate: '2023-12-01',
            receivedDate: '2024-01-15',
            purpose: 'Support sustainable farming practices and farmer training programs',
            program: 'Sustainable Farming Education',
            requirements: ['Quarterly reports', 'Financial statements', 'Impact assessment'],
            reportingSchedule: 'Quarterly',
            utilization: {
              used: 150000,
              remaining: 350000,
              percentage: 30
            }
          },
          {
            id: '2',
            title: 'Community Health Initiative',
            source: 'Government Health Ministry',
            type: 'government',
            amount: 200000,
            currency: 'USD',
            status: 'approved',
            applicationDate: '2023-11-20',
            approvalDate: '2024-01-10',
            purpose: 'Healthcare services and health education in underserved communities',
            program: 'Community Health Outreach',
            requirements: ['Monthly reports', 'Patient statistics', 'Budget utilization'],
            reportingSchedule: 'Monthly',
            utilization: {
              used: 0,
              remaining: 200000,
              percentage: 0
            }
          },
          {
            id: '3',
            title: 'Women Empowerment Fund',
            source: 'Corporate Foundation',
            type: 'corporate',
            amount: 100000,
            currency: 'USD',
            status: 'utilized',
            applicationDate: '2023-08-01',
            approvalDate: '2023-09-15',
            receivedDate: '2023-10-01',
            purpose: 'Skills training and microfinance for women entrepreneurs',
            program: 'Women Empowerment Initiative',
            requirements: ['Annual report', 'Success stories', 'Financial audit'],
            reportingSchedule: 'Annual',
            utilization: {
              used: 95000,
              remaining: 5000,
              percentage: 95
            }
          },
          {
            id: '4',
            title: 'Environmental Conservation Project',
            source: 'Private Donor',
            type: 'donation',
            amount: 75000,
            currency: 'USD',
            status: 'completed',
            applicationDate: '2023-05-01',
            approvalDate: '2023-06-01',
            receivedDate: '2023-07-01',
            purpose: 'Tree planting and environmental awareness programs',
            program: 'Environmental Conservation Project',
            requirements: ['Final report', 'Photo documentation', 'Impact metrics'],
            reportingSchedule: 'Final',
            utilization: {
              used: 75000,
              remaining: 0,
              percentage: 100
            }
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching funding:', error);
      // Set empty array on error
      setFunding([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredFunding = funding.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.source.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'received': return 'bg-green-100 text-green-800';
      case 'approved': return 'bg-blue-100 text-blue-800';
      case 'utilized': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'applied': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'grant': return '🎯';
      case 'donation': return '💝';
      case 'government': return '🏛️';
      case 'corporate': return '🏢';
      case 'international': return '🌍';
      default: return '💰';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'grant': return 'bg-blue-100 text-blue-800';
      case 'donation': return 'bg-pink-100 text-pink-800';
      case 'government': return 'bg-indigo-100 text-indigo-800';
      case 'corporate': return 'bg-gray-100 text-gray-800';
      case 'international': return 'bg-green-100 text-green-800';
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
            Funding Management
          </h1>
          <p className="text-gray-600 text-lg">
            Track and manage your NGO funding sources and utilization
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search funding..."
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
                <option value="grant">Grant</option>
                <option value="donation">Donation</option>
                <option value="government">Government</option>
                <option value="corporate">Corporate</option>
                <option value="international">International</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="applied">Applied</option>
                <option value="approved">Approved</option>
                <option value="received">Received</option>
                <option value="utilized">Utilized</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <button
              onClick={() => console.log('New funding modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              New Funding
            </button>
          </div>
        </div>

        {/* Funding Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFunding.map((item) => (
            <div
              key={item.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getTypeIcon(item.type)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight">{item.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                      {item.type}
                    </span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                  {item.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Source:</span>
                  <span className="text-gray-800 text-xs">{item.source}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Amount:</span>
                  <span className="text-gray-800 font-semibold">{item.currency} {item.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Program:</span>
                  <span className="text-gray-800 text-xs">{item.program}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Reporting:</span>
                  <span className="text-gray-800 text-xs">{item.reportingSchedule}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Utilization:</h4>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item.utilization.percentage}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Used: {item.currency} {item.utilization.used.toLocaleString()}</span>
                  <span>Remaining: {item.currency} {item.utilization.remaining.toLocaleString()}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Requirements:</h4>
                <div className="flex flex-wrap gap-1">
                  {item.requirements.slice(0, 2).map((req, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
                    >
                      {req}
                    </span>
                  ))}
                  {item.requirements.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{item.requirements.length - 2} more
                    </span>
                  )}
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.purpose}</p>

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

        {filteredFunding.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💰</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No funding found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NGOFunding;
