import React, { useState, useEffect } from 'react';
import { fmsApiService } from '../../services/fmsApiService';

interface Equipment {
  id: string;
  name: string;
  type: 'tractor' | 'irrigation' | 'harvesting' | 'processing' | 'transport';
  model: string;
  status: 'available' | 'in-use' | 'maintenance' | 'reserved';
  location: string;
  owner: string;
  purchaseDate: string;
  lastMaintenance: string;
  nextMaintenance: string;
  value: number;
  usageHours: number;
  sharedBy: string[];
  specifications: {
    capacity?: string;
    fuelType?: string;
    power?: string;
    dimensions?: string;
  };
}

const CooperativeEquipment: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  // const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    try {
      setLoading(true);
      const response = await fmsApiService.get('/cooperative/equipment');
      
      if (response.success && response.data) {
        setEquipment(response.data);
      } else {
        // Fallback to mock data
        setEquipment([
          {
            id: '1',
            name: 'John Deere 6120M Tractor',
            type: 'tractor',
            model: '6120M',
            status: 'available',
            location: 'Central Farm',
            owner: 'Cooperative',
            purchaseDate: '2023-01-15',
            lastMaintenance: '2024-01-10',
            nextMaintenance: '2024-04-10',
            value: 2500000,
            usageHours: 450,
            sharedBy: ['John Doe', 'Jane Smith', 'Mike Johnson'],
            specifications: {
              capacity: '75 HP',
              fuelType: 'Diesel',
              power: '55 kW',
              dimensions: '4.2m x 2.1m x 2.8m'
            }
          },
          {
            id: '2',
            name: 'Center Pivot Irrigation System',
            type: 'irrigation',
            model: 'CP-500',
            status: 'in-use',
            location: 'North Field',
            owner: 'Cooperative',
            purchaseDate: '2023-03-20',
            lastMaintenance: '2024-01-05',
            nextMaintenance: '2024-03-05',
            value: 1800000,
            usageHours: 320,
            sharedBy: ['Sarah Wilson', 'David Brown'],
            specifications: {
              capacity: '500m radius',
              fuelType: 'Electric',
              power: '15 kW',
              dimensions: '1000m x 1000m coverage'
            }
          },
          {
            id: '3',
            name: 'Combine Harvester',
            type: 'harvesting',
            model: 'New Holland CR8.90',
            status: 'maintenance',
            location: 'Service Center',
            owner: 'Cooperative',
            purchaseDate: '2022-11-10',
            lastMaintenance: '2024-01-15',
            nextMaintenance: '2024-02-15',
            value: 3500000,
            usageHours: 280,
            sharedBy: ['All Members'],
            specifications: {
              capacity: '8.5 kg/s',
              fuelType: 'Diesel',
              power: '400 HP',
              dimensions: '9.5m x 3.2m x 3.8m'
            }
          }
        ]);
      }
    } catch (error) {
      console.error('Error fetching equipment:', error);
      // Set empty array on error
      setEquipment([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredEquipment = equipment.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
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
      case 'tractor': return '🚜';
      case 'irrigation': return '💧';
      case 'harvesting': return '🌾';
      case 'processing': return '⚙️';
      case 'transport': return '🚛';
      default: return '🔧';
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
            Shared Equipment
          </h1>
          <p className="text-gray-600 text-lg">
            Manage and track cooperative shared equipment and machinery
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search equipment..."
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
                <option value="tractor">Tractor</option>
                <option value="irrigation">Irrigation</option>
                <option value="harvesting">Harvesting</option>
                <option value="processing">Processing</option>
                <option value="transport">Transport</option>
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
              onClick={() => console.log('Add equipment modal')}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
            >
              Add Equipment
            </button>
          </div>
        </div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEquipment.map((item) => (
            <div
              key={item.id}
              className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{getTypeIcon(item.type)}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.model}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                  {item.status}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Location:</span>
                  <span className="text-gray-800">{item.location}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Value:</span>
                  <span className="text-gray-800 font-semibold">₦{item.value.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Usage Hours:</span>
                  <span className="text-gray-800">{item.usageHours.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Next Maintenance:</span>
                  <span className="text-gray-800">{new Date(item.nextMaintenance).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Specifications:</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {item.specifications.capacity && (
                    <div className="bg-orange-50 p-2 rounded">
                      <div className="font-medium text-orange-800">Capacity</div>
                      <div className="text-orange-600">{item.specifications.capacity}</div>
                    </div>
                  )}
                  {item.specifications.power && (
                    <div className="bg-orange-50 p-2 rounded">
                      <div className="font-medium text-orange-800">Power</div>
                      <div className="text-orange-600">{item.specifications.power}</div>
                    </div>
                  )}
                  {item.specifications.fuelType && (
                    <div className="bg-orange-50 p-2 rounded">
                      <div className="font-medium text-orange-800">Fuel</div>
                      <div className="text-orange-600">{item.specifications.fuelType}</div>
                    </div>
                  )}
                  {item.specifications.dimensions && (
                    <div className="bg-orange-50 p-2 rounded">
                      <div className="font-medium text-orange-800">Size</div>
                      <div className="text-orange-600">{item.specifications.dimensions}</div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Shared By:</h4>
                <div className="flex flex-wrap gap-1">
                  {item.sharedBy.map((member, index) => (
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

        {filteredEquipment.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🚜</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No equipment found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CooperativeEquipment;
