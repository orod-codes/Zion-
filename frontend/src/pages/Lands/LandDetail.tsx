import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { apiService, API_ENDPOINTS } from '../../services/apiService';
import PageMeta from '../../components/common/PageMeta';

interface Land {
  id: string;
  title: string;
  description: string;
  size: number;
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
  additionalInfo?: {
    climate?: string;
    rainfall?: string;
    elevation?: string;
    nearbyFacilities?: string[];
    legalDocuments?: string[];
  };
}

interface TransactionData {
  type: 'rent' | 'buy' | 'invest';
  duration?: number; // for rent (months)
  investmentAmount?: number; // for investment
  notes?: string;
}

const LandDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user, hasRole } = useAuth();
  const navigate = useNavigate();
  const [land, setLand] = useState<Land | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [transactionData, setTransactionData] = useState<TransactionData>({
    type: 'buy',
    duration: 12,
    investmentAmount: 0,
    notes: '',
  });
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (id) {
      fetchLand();
    }
  }, [id]);

  const fetchLand = async () => {
    try {
      setIsLoading(true);
      const response = await apiService.get(API_ENDPOINTS.LANDS.GET(id!));
      if (response.success) {
        setLand(response.data);
        setTransactionData(prev => ({ ...prev, type: response.data.type }));
      }
    } catch (error) {
      console.error('Failed to fetch land:', error);
      // Mock data for development
      setLand({
        id: id!,
        title: 'Premium Farmland in Oromia',
        description: 'Beautiful farmland with excellent soil quality and water access. Perfect for crop cultivation and livestock farming. This land has been carefully maintained and offers excellent potential for agricultural development.',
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
        additionalInfo: {
          climate: 'Temperate',
          rainfall: '800-1200mm annually',
          elevation: '1800m above sea level',
          nearbyFacilities: ['School', 'Health Center', 'Market', 'Bank'],
          legalDocuments: ['Land Certificate', 'Tax Clearance', 'Survey Report']
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTransaction = async () => {
    if (!land || !user) return;

    try {
      setIsProcessing(true);
      const transactionPayload = {
        landId: land.id,
        type: transactionData.type,
        amount: land.price,
        ...(transactionData.type === 'rent' && { duration: transactionData.duration }),
        ...(transactionData.type === 'invest' && { investmentAmount: transactionData.investmentAmount }),
        notes: transactionData.notes,
      };

      let endpoint;
      switch (transactionData.type) {
        case 'rent':
          endpoint = API_ENDPOINTS.LANDS.RENT(land.id);
          break;
        case 'buy':
          endpoint = API_ENDPOINTS.LANDS.BUY(land.id);
          break;
        case 'invest':
          endpoint = API_ENDPOINTS.LANDS.INVEST(land.id);
          break;
        default:
          throw new Error('Invalid transaction type');
      }

      const response = await apiService.post(endpoint, transactionPayload);
      if (response.success) {
        setShowTransactionModal(false);
        navigate('/lands');
        // Show success message
      }
    } catch (error) {
      console.error('Failed to process transaction:', error);
      // Show error message
    } finally {
      setIsProcessing(false);
    }
  };

  const canEditLand = () => {
    if (!land || !user) return false;
    if (hasRole('admin')) return true;
    if (hasRole('supervisor')) return true;
    if (hasRole('farmer') && land.owner.id === user.id) return true;
    return false;
  };

  const canDeleteLand = () => {
    if (!land || !user) return false;
    if (hasRole('admin')) return true;
    if (hasRole('supervisor')) return true;
    if (hasRole('farmer') && land.owner.id === user.id) return true;
    return false;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (!land) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Land not found
        </h2>
        <Link
          to="/lands"
          className="text-brand-500 hover:text-brand-600"
        >
          Back to lands
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title={`${land.title} | FMS Ethiopia`}
        description={land.description}
      />
      
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <li><Link to="/" className="hover:text-brand-500">Home</Link></li>
            <li>/</li>
            <li><Link to="/lands" className="hover:text-brand-500">Lands</Link></li>
            <li>/</li>
            <li className="text-gray-900 dark:text-white">{land.title}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Land Image */}
            <div>
              {land.imageUrl ? (
                <img
                  src={land.imageUrl}
                  alt={land.title}
                  className="w-full h-96 object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-96 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              )}
            </div>

            {/* Land Information */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {land.title}
                </h1>
                <div className="flex space-x-2">
                  <span className={`px-3 py-1 text-sm rounded-full ${
                    land.type === 'rent' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400' :
                    land.type === 'buy' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                    'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
                  }`}>
                    {land.type.charAt(0).toUpperCase() + land.type.slice(1)}
                  </span>
                  <span className={`px-3 py-1 text-sm rounded-full ${
                    land.status === 'available' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                    land.status === 'rented' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                    land.status === 'sold' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' :
                    'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
                  }`}>
                    {land.status.charAt(0).toUpperCase() + land.status.slice(1)}
                  </span>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {land.description}
              </p>

              {/* Key Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-brand-500">{land.size}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Hectares</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-brand-500">ETB {land.price.toLocaleString()}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Price</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-brand-500">ETB {land.pricePerHectare.toLocaleString()}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Per Hectare</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-brand-500">{land.soilType}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Soil Type</div>
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Location
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Region:</span>
                    <p className="font-medium text-gray-900 dark:text-white">{land.location.region}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Zone:</span>
                    <p className="font-medium text-gray-900 dark:text-white">{land.location.zone}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Woreda:</span>
                    <p className="font-medium text-gray-900 dark:text-white">{land.location.woreda}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">Kebele:</span>
                    <p className="font-medium text-gray-900 dark:text-white">{land.location.kebele}</p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Features & Access
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${land.waterAccess ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">Water Access</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${land.roadAccess ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">Road Access</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${land.electricityAccess ? 'bg-yellow-500' : 'bg-gray-300'}`}></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">Electricity</span>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              {land.additionalInfo && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Additional Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {land.additionalInfo.climate && (
                      <div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">Climate:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{land.additionalInfo.climate}</p>
                      </div>
                    )}
                    {land.additionalInfo.rainfall && (
                      <div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">Rainfall:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{land.additionalInfo.rainfall}</p>
                      </div>
                    )}
                    {land.additionalInfo.elevation && (
                      <div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">Elevation:</span>
                        <p className="font-medium text-gray-900 dark:text-white">{land.additionalInfo.elevation}</p>
                      </div>
                    )}
                  </div>
                  
                  {land.additionalInfo.nearbyFacilities && land.additionalInfo.nearbyFacilities.length > 0 && (
                    <div className="mt-4">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Nearby Facilities:</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {land.additionalInfo.nearbyFacilities.map((facility, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-xs rounded-full">
                            {facility}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Owner Information */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Land Owner
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Name:</span>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {land.owner.firstName} {land.owner.lastName}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Email:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{land.owner.email}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Phone:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{land.owner.phone}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Actions
              </h3>
              
              {land.status === 'available' && (hasRole('investor') || hasRole('buyer')) && (
                <button
                  onClick={() => setShowTransactionModal(true)}
                  className="w-full bg-brand-500 text-white py-3 px-6 rounded-lg hover:bg-brand-600 transition-colors font-medium mb-4"
                >
                  {land.type === 'rent' ? 'Rent This Land' : 
                   land.type === 'buy' ? 'Buy This Land' : 
                   'Invest in This Land'}
                </button>
              )}
              
              <div className="space-y-3">
                {canEditLand() && (
                  <Link
                    to={`/lands/${land.id}/edit`}
                    className="block w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-center font-medium"
                  >
                    Edit Land
                  </Link>
                )}
                
                {canDeleteLand() && (
                  <button className="block w-full bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 py-3 px-6 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/30 transition-colors font-medium">
                    Delete Land
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Modal */}
      {showTransactionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {land.type === 'rent' ? 'Rent Land' : 
               land.type === 'buy' ? 'Buy Land' : 
               'Invest in Land'}
            </h3>
            
            <div className="space-y-4">
              {land.type === 'rent' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Rental Duration (months)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={transactionData.duration}
                    onChange={(e) => setTransactionData(prev => ({ ...prev, duration: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>
              )}
              
              {land.type === 'invest' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Investment Amount (ETB)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={transactionData.investmentAmount}
                    onChange={(e) => setTransactionData(prev => ({ ...prev, investmentAmount: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={transactionData.notes}
                  onChange={(e) => setTransactionData(prev => ({ ...prev, notes: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Any special requirements or questions..."
                />
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Total Amount:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    ETB {land.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowTransactionModal(false)}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleTransaction}
                disabled={isProcessing}
                className="flex-1 bg-brand-500 text-white py-2 px-4 rounded-lg hover:bg-brand-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Processing...' : 'Proceed'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LandDetail;
