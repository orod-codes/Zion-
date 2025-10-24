import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Harvest {
  id: string;
  crop: string;
  quantity: number;
  unit: string;
  quality: 'premium' | 'standard' | 'basic';
  harvestDate: string;
  farmer: string;
  location: string;
  price: number;
  status: 'pending' | 'approved' | 'sold' | 'rejected';
  notes?: string;
}

const CooperativeHarvest: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [harvests, setHarvests] = useState<Harvest[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCrop, setFilterCrop] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchHarvests();
  }, []);

  const fetchHarvests = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/cooperative/harvest');
      
      if (response.success && response.data) {
        setHarvests(response.data);
      } else {
        // Fallback to mock data
        setHarvests([
          {
            id: '1',
            crop: 'Maize',
            quantity: 500,
            unit: 'kg',
            quality: 'premium',
            harvestDate: '2024-01-15',
            farmer: 'John Doe',
            location: 'North Field',
            price: 150,
            status: 'approved',
            notes: 'Excellent quality maize'
          },
          {
            id: '2',
            crop: 'Rice',
            quantity: 300,
            unit: 'kg',
            quality: 'standard',
            harvestDate: '2024-01-18',
            farmer: 'Jane Smith',
            location: 'South Field',
            price: 200,
            status: 'pending',
            notes: 'Good quality rice'
          },
          {
            id: '3',
            crop: 'Wheat',
            quantity: 750,
            unit: 'kg',
            quality: 'premium',
            harvestDate: '2024-01-20',
            farmer: 'Mike Johnson',
            location: 'East Field',
            price: 180,
            status: 'sold',
            notes: 'Premium wheat for export'
          },
          {
            id: '4',
            crop: 'Soybeans',
            quantity: 200,
            unit: 'kg',
            quality: 'basic',
            harvestDate: '2024-01-22',
            farmer: 'Sarah Wilson',
            location: 'West Field',
            price: 120,
            status: 'rejected',
            notes: 'Quality below standards'
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching harvests:', error);
      // Set empty array on error
      setHarvests([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredHarvests = harvests.filter(harvest => {
    const matchesSearch = harvest.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         harvest.farmer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCrop = filterCrop === 'all' || harvest.crop === filterCrop;
    const matchesStatus = filterStatus === 'all' || harvest.status === filterStatus;
    return matchesSearch && matchesCrop && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'sold': return 'bg-blue-100 text-blue-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'premium': return 'bg-purple-100 text-purple-800';
      case 'standard': return 'bg-blue-100 text-blue-800';
      case 'basic': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCropIcon = (crop: string) => {
    switch (crop.toLowerCase()) {
      case 'maize': return '🌽';
      case 'rice': return '🌾';
      case 'wheat': return '🌾';
      case 'soybeans': return '🫘';
      case 'beans': return '🫘';
      default: return '🌱';
    }
  };

  const uniqueCrops = [...new Set(harvests.map(h => h.crop))];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-white/20 rounded-lg w-64 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 bg-white/20 rounded-xl"></div>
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
            Collective Harvest
          </h1>
          <p className="text-gray-600 text-lg">
            Manage and track cooperative harvest collection and sales
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search harvests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
              <select
                value={filterCrop}
                onChange={(e) => setFilterCrop(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Crops</option>
                {uniqueCrops.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="sold">Sold</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <button
              onClick={() => console.log('Add harvest modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              Add Harvest
            </button>
          </div>
        </div>

        {/* Harvest Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHarvests.map((harvest) => (
            <div
              key={harvest.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getCropIcon(harvest.crop)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{harvest.crop}</h3>
                    <p className="text-sm text-gray-600">{harvest.farmer}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(harvest.status)}`}>
                  {harvest.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="text-gray-800 font-semibold">{harvest.quantity} {harvest.unit}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Quality:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityColor(harvest.quality)}`}>
                    {harvest.quality}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Price:</span>
                  <span className="text-gray-800 font-semibold">₦{harvest.price}/kg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Harvest Date:</span>
                  <span className="text-gray-800">{new Date(harvest.harvestDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-800">{harvest.location}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Value:</span>
                  <span className="text-gray-800 font-semibold">₦{(harvest.quantity * harvest.price).toLocaleString()}</span>
                </div>
              </div>

              {harvest.notes && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Notes:</h4>
                  <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">{harvest.notes}</p>
                </div>
              )}

              <div className="flex space-x-2">
                {harvest.status === 'pending' && (
                  <>
                    <button className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm">
                      Approve
                    </button>
                    <button className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm">
                      Reject
                    </button>
                  </>
                )}
                {harvest.status === 'approved' && (
                  <button className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
                    Mark as Sold
                  </button>
                )}
                <button className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm">
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredHarvests.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌾</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No harvests found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CooperativeHarvest;
