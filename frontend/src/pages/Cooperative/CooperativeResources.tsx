import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Resource {
  id: string;
  name: string;
  type: 'equipment' | 'land' | 'facility' | 'vehicle';
  description: string;
  status: 'available' | 'in-use' | 'maintenance' | 'reserved';
  location: string;
  owner: string;
  sharedBy: string[];
  maintenanceDate: string;
  value: number;
  image?: string;
}

const CooperativeResources: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [resources, setResources] = useState<Resource[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/cooperative/resources');
      
      if (response.success && response.data && Array.isArray(response.data)) {
        setResources(response.data);
      } else {
        // Fallback to mock data
        setResources([
          {
            id: '1',
            name: 'Tractor Model X',
            type: 'equipment',
            description: 'Heavy-duty tractor for field operations',
            status: 'available',
            location: 'Central Farm',
            owner: 'Cooperative',
            sharedBy: ['John Doe', 'Jane Smith'],
            maintenanceDate: '2024-01-15',
            value: 2500000
          },
          {
            id: '2',
            name: 'Irrigation System',
            type: 'equipment',
            description: 'Automated irrigation system for 50 acres',
            status: 'in-use',
            location: 'North Field',
            owner: 'Cooperative',
            sharedBy: ['Mike Johnson', 'Sarah Wilson'],
            maintenanceDate: '2024-02-01',
            value: 1800000
          },
          {
            id: '3',
            name: 'Storage Warehouse',
            type: 'facility',
            description: 'Climate-controlled storage for crops',
            status: 'available',
            location: 'Main Complex',
            owner: 'Cooperative',
            sharedBy: ['All Members'],
            maintenanceDate: '2024-01-20',
            value: 5000000
          },
          {
            id: '4',
            name: 'Delivery Truck',
            type: 'vehicle',
            description: 'Medium-duty truck for product delivery',
            status: 'maintenance',
            location: 'Service Center',
            owner: 'Cooperative',
            sharedBy: ['Delivery Team'],
            maintenanceDate: '2024-01-10',
            value: 1200000
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching resources:', error);
      // Set empty array on error
      setResources([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || resource.type === filterType;
    const matchesStatus = filterStatus === 'all' || resource.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'in-use': return 'bg-blue-100 text-blue-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'reserved': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'equipment': return '🚜';
      case 'land': return '🌾';
      case 'facility': return '🏭';
      case 'vehicle': return '🚛';
      default: return '📦';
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
            Shared Resources
          </h1>
          <p className="text-gray-600 text-lg">
            Manage and track cooperative shared resources and equipment
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="equipment">Equipment</option>
                <option value="land">Land</option>
                <option value="facility">Facility</option>
                <option value="vehicle">Vehicle</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="available">Available</option>
                <option value="in-use">In Use</option>
                <option value="maintenance">Maintenance</option>
                <option value="reserved">Reserved</option>
              </select>
            </div>
            <button
              onClick={() => console.log('Add resource modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              Add Resource
            </button>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <div
              key={resource.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getTypeIcon(resource.type)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{resource.name}</h3>
                    <p className="text-sm text-gray-600 capitalize">{resource.type}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(resource.status)}`}>
                  {resource.status}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4">{resource.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-800">{resource.location}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Owner:</span>
                  <span className="text-gray-800">{resource.owner}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Value:</span>
                  <span className="text-gray-800 font-semibold">₦{resource.value.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Maintenance:</span>
                  <span className="text-gray-800">{new Date(resource.maintenanceDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Shared By:</h4>
                <div className="flex flex-wrap gap-1">
                  {resource.sharedBy.map((member, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full"
                    >
                      {member}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm">
                  Reserve
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm">
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🚜</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No resources found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CooperativeResources;
