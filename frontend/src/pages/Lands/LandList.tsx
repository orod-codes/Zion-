import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { apiService, API_ENDPOINTS } from '../../services/apiService';
import PageMeta from '../../components/common/PageMeta';

interface Land {
  id: string;
  title: string;
  description: string;
  size: number; // in hectares
  price: number;
  pricePerHectare: number;
  location: {
    region: string;
    zone: string;
    woreda: string;
    kebele: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };
  type: 'rent' | 'buy' | 'invest';
  status: 'available' | 'rented' | 'sold' | 'invested';
  soilType: string;
  waterAccess: boolean;
  roadAccess: boolean;
  electricityAccess: boolean;
  imageUrl?: string;
  owner: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  createdAt: string;
  updatedAt: string;
}

interface LandFilters {
  type: string;
  status: string;
  minSize: number;
  maxSize: number;
  minPrice: number;
  maxPrice: number;
  region: string;
  soilType: string;
  waterAccess: boolean | null;
  roadAccess: boolean | null;
  electricityAccess: boolean | null;
  search: string;
}

const LandList: React.FC = () => {
  const { user, hasRole } = useAuth();
  const [lands, setLands] = useState<Land[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState<LandFilters>({
    type: '',
    status: 'available',
    minSize: 0,
    maxSize: 1000,
    minPrice: 0,
    maxPrice: 10000000,
    region: '',
    soilType: '',
    waterAccess: null,
    roadAccess: null,
    electricityAccess: null,
    search: '',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const regions = [
    'Addis Ababa',
    'Afar',
    'Amhara',
    'Benishangul-Gumuz',
    'Dire Dawa',
    'Gambela',
    'Harari',
    'Oromia',
    'Sidama',
    'SNNPR',
    'Somali',
    'South West Ethiopia',
    'Tigray'
  ];

  const soilTypes = [
    'Clay',
    'Sandy',
    'Loamy',
    'Silty',
    'Rocky',
    'Volcanic',
    'Mixed'
  ];

  useEffect(() => {
    fetchLands();
  }, [currentPage, filters]);

  const fetchLands = async () => {
    try {
      setIsLoading(true);
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '12',
        ...(filters.type && { type: filters.type }),
        ...(filters.status && { status: filters.status }),
        ...(filters.minSize > 0 && { minSize: filters.minSize.toString() }),
        ...(filters.maxSize < 1000 && { maxSize: filters.maxSize.toString() }),
        ...(filters.minPrice > 0 && { minPrice: filters.minPrice.toString() }),
        ...(filters.maxPrice < 10000000 && { maxPrice: filters.maxPrice.toString() }),
        ...(filters.region && { region: filters.region }),
        ...(filters.soilType && { soilType: filters.soilType }),
        ...(filters.waterAccess !== null && { waterAccess: filters.waterAccess.toString() }),
        ...(filters.roadAccess !== null && { roadAccess: filters.roadAccess.toString() }),
        ...(filters.electricityAccess !== null && { electricityAccess: filters.electricityAccess.toString() }),
        ...(filters.search && { search: filters.search }),
      });

      const response = await apiService.get(`${API_ENDPOINTS.LANDS.LIST}?${params}`);
      if (response.success) {
        setLands(response.data.lands);
        setTotalPages(response.data.totalPages);
      }
    } catch (error) {
      console.error('Failed to fetch lands:', error);
      // Mock data for development
      setLands([
        {
          id: '1',
          title: 'Premium Farmland in Oromia',
          description: 'Beautiful farmland with excellent soil quality and water access. Perfect for crop cultivation and livestock farming.',
          size: 25.5,
          price: 2500000,
          pricePerHectare: 98039,
          location: {
            region: 'Oromia',
            zone: 'West Shewa',
            woreda: 'Ambo',
            kebele: 'Kebele 01',
            coordinates: { latitude: 8.9833, longitude: 37.8500 }
          },
          type: 'buy',
          status: 'available',
          soilType: 'Loamy',
          waterAccess: true,
          roadAccess: true,
          electricityAccess: false,
          owner: {
            id: '1',
            firstName: 'John',
            lastName: 'Farmer',
            email: 'john.farmer@example.com',
            phone: '+251911234567',
          },
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
        {
          id: '2',
          title: 'Investment Opportunity - Coffee Plantation',
          description: 'Established coffee plantation with mature trees. Great investment opportunity with existing infrastructure.',
          size: 15.0,
          price: 1800000,
          pricePerHectare: 120000,
          location: {
            region: 'SNNPR',
            zone: 'Gedeo',
            woreda: 'Dilla',
            kebele: 'Kebele 03',
          },
          type: 'invest',
          status: 'available',
          soilType: 'Volcanic',
          waterAccess: true,
          roadAccess: true,
          electricityAccess: true,
          owner: {
            id: '2',
            firstName: 'Jane',
            lastName: 'Grower',
            email: 'jane.grower@example.com',
            phone: '+251922345678',
          },
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ]);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (key: keyof LandFilters, value: string | number | boolean | null) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      status: 'available',
      minSize: 0,
      maxSize: 1000,
      minPrice: 0,
      maxPrice: 10000000,
      region: '',
      soilType: '',
      waterAccess: null,
      roadAccess: null,
      electricityAccess: null,
      search: '',
    });
    setCurrentPage(1);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'rent':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'buy':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'invest':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'rented':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'sold':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'invested':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Land Opportunities | FMS Ethiopia"
        description="Browse available farmland for rent, purchase, or investment"
      />
      
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Land Opportunities
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Discover farmland for rent, purchase, or investment
            </p>
          </div>
          {(hasRole('admin') || hasRole('supervisor') || hasRole('farmer')) && (
            <Link
              to="/lands/add"
              className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              List Land
            </Link>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Filters
            </h3>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="text-brand-500 hover:text-brand-600"
            >
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Search
                </label>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  placeholder="Search lands..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Type
                </label>
                <select
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="">All Types</option>
                  <option value="rent">For Rent</option>
                  <option value="buy">For Sale</option>
                  <option value="invest">Investment</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Region
                </label>
                <select
                  value={filters.region}
                  onChange={(e) => handleFilterChange('region', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="">All Regions</option>
                  {regions.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Soil Type
                </label>
                <select
                  value={filters.soilType}
                  onChange={(e) => handleFilterChange('soilType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="">All Soil Types</option>
                  {soilTypes.map(soilType => (
                    <option key={soilType} value={soilType}>{soilType}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Min Size (hectares)
                </label>
                <input
                  type="number"
                  value={filters.minSize}
                  onChange={(e) => handleFilterChange('minSize', Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Max Size (hectares)
                </label>
                <input
                  type="number"
                  value={filters.maxSize}
                  onChange={(e) => handleFilterChange('maxSize', Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Min Price (ETB)
                </label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Max Price (ETB)
                </label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div className="flex items-end">
                <button
                  onClick={clearFilters}
                  className="w-full px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Lands Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lands.map((land) => (
            <div key={land.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              {land.imageUrl ? (
                <img
                  src={land.imageUrl}
                  alt={land.title}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              )}
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {land.title}
                  </h3>
                  <div className="flex space-x-1">
                    <span className={`px-2 py-1 text-xs rounded-full ${getTypeColor(land.type)}`}>
                      {land.type.charAt(0).toUpperCase() + land.type.slice(1)}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(land.status)}`}>
                      {land.status.charAt(0).toUpperCase() + land.status.slice(1)}
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                  {land.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Size:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {land.size} hectares
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Price:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ETB {land.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Per hectare:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      ETB {land.pricePerHectare.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Location:</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {land.location.region}
                    </span>
                  </div>
                </div>
                
                {/* Features */}
                <div className="flex items-center space-x-4 mb-4 text-xs">
                  <div className="flex items-center">
                    <svg className={`w-4 h-4 mr-1 ${land.waterAccess ? 'text-blue-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 4a3 3 0 00-3 3v6a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H5zm-1 9v-1h5v2H5a1 1 0 01-1-1zm7 1h4a1 1 0 001-1v-1h-5v2zm0-4h5V8h-5v2zM9 8H4v2h5V8z" clipRule="evenodd" />
                    </svg>
                    <span className={land.waterAccess ? 'text-blue-600' : 'text-gray-400'}>Water</span>
                  </div>
                  <div className="flex items-center">
                    <svg className={`w-4 h-4 mr-1 ${land.roadAccess ? 'text-green-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                    <span className={land.roadAccess ? 'text-green-600' : 'text-gray-400'}>Road</span>
                  </div>
                  <div className="flex items-center">
                    <svg className={`w-4 h-4 mr-1 ${land.electricityAccess ? 'text-yellow-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                    <span className={land.electricityAccess ? 'text-yellow-600' : 'text-gray-400'}>Electricity</span>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Link
                    to={`/lands/${land.id}`}
                    className="flex-1 text-center px-3 py-2 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors text-sm"
                  >
                    View Details
                  </Link>
                  
                  {land.status === 'available' && (hasRole('investor') || hasRole('buyer')) && (
                    <button className="px-3 py-2 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-900/30 transition-colors text-sm">
                      {land.type === 'rent' ? 'Rent' : land.type === 'buy' ? 'Buy' : 'Invest'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 rounded-lg ${
                  currentPage === page
                    ? 'bg-brand-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}

        {lands.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              No land opportunities found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your filters or check back later for new opportunities.
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default LandList;
