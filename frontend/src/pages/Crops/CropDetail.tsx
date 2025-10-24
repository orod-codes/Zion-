import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useI18n } from '../../i18n/I18nContext';
import { useAuth } from '../../context/AuthContext';
import { fmsApiService } from '../../services/fmsApiService';
import PageMeta from '../../components/common/PageMeta';
import { useToastHelpers } from '../../components/ui/Toast';
import MetricCard from '../../components/dashboard/MetricCard';

interface CropDetail {
  id: string;
  name: string;
  variety: string;
  category: string;
  plantingDate: string;
  expectedHarvestDate: string;
  actualHarvestDate?: string;
  area: number;
  unit: string;
  location: string;
  notes: string;
  farmerId: string;
  farmerName: string;
  status: 'planted' | 'growing' | 'ready' | 'harvested';
  yield?: number;
  yieldUnit?: string;
  createdAt: string;
  updatedAt: string;
}

interface CropActivity {
  id: string;
  type: 'planting' | 'watering' | 'fertilizing' | 'harvesting' | 'note';
  description: string;
  date: string;
  performedBy: string;
}

const CropDetail: React.FC = () => {
  const { t } = useI18n();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { error } = useToastHelpers();
  
  const [loading, setLoading] = useState(true);
  const [crop, setCrop] = useState<CropDetail | null>(null);
  const [activities, setActivities] = useState<CropActivity[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (id) {
      fetchCropDetail();
      fetchCropActivities();
    }
  }, [id]);

  const fetchCropDetail = async () => {
    try {
      setLoading(true);
      // In a real app, you would call the API here
      // const response = await fmsApiService.get(`/crops/${id}`);
      // setCrop(response.data);
      
      // Mock data for demonstration
      const mockCrop: CropDetail = {
        id: id!,
        name: 'Maize',
        variety: 'Hybrid 511',
        category: 'Cereal',
        plantingDate: '2024-03-15',
        expectedHarvestDate: '2024-08-15',
        area: 2.5,
        unit: 'hectares',
        location: 'Oromia, Ethiopia',
        notes: 'Using organic fertilizer and drip irrigation system',
        farmerId: user?.id || '',
        farmerName: user?.name || 'John Doe',
        status: 'growing',
        yield: 8.5,
        yieldUnit: 'tons',
        createdAt: '2024-03-10T10:00:00Z',
        updatedAt: '2024-03-15T14:30:00Z',
      };
      
      setCrop(mockCrop);
    } catch (err) {
      error('Failed to load crop details', 'Please try again later');
      console.error('Failed to fetch crop:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCropActivities = async () => {
    try {
      // In a real app, you would call the API here
      // const response = await fmsApiService.get(`/crops/${id}/activities`);
      // setActivities(response.data);
      
      // Mock data for demonstration
      const mockActivities: CropActivity[] = [
        {
          id: '1',
          type: 'planting',
          description: 'Seeds planted in prepared soil',
          date: '2024-03-15T08:00:00Z',
          performedBy: 'John Doe',
        },
        {
          id: '2',
          type: 'watering',
          description: 'First watering after planting',
          date: '2024-03-16T06:00:00Z',
          performedBy: 'John Doe',
        },
        {
          id: '3',
          type: 'fertilizing',
          description: 'Applied organic fertilizer',
          date: '2024-03-20T10:00:00Z',
          performedBy: 'John Doe',
        },
        {
          id: '4',
          type: 'note',
          description: 'Crops showing good growth, no pests detected',
          date: '2024-04-01T14:00:00Z',
          performedBy: 'John Doe',
        },
      ];
      
      setActivities(mockActivities);
    } catch (err) {
      console.error('Failed to fetch crop activities:', err);
    }
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      // await fmsApiService.delete(`/crops/${id}`);
      navigate('/crops');
    } catch (err) {
      error('Failed to delete crop', 'Please try again');
      console.error('Failed to delete crop:', err);
    } finally {
      setLoading(false);
      setShowDeleteModal(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planted':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'growing':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'ready':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'harvested':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'planting':
        return '🌱';
      case 'watering':
        return '💧';
      case 'fertilizing':
        return '🌿';
      case 'harvesting':
        return '🌾';
      case 'note':
        return '📝';
      default:
        return '📋';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const calculateDaysToHarvest = () => {
    if (!crop) return 0;
    const harvestDate = new Date(crop.expectedHarvestDate);
    const today = new Date();
    const diffTime = harvestDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const calculateGrowthProgress = () => {
    if (!crop) return 0;
    const plantingDate = new Date(crop.plantingDate);
    const harvestDate = new Date(crop.expectedHarvestDate);
    const today = new Date();
    
    const totalDays = harvestDate.getTime() - plantingDate.getTime();
    const elapsedDays = today.getTime() - plantingDate.getTime();
    
    return Math.min(Math.max((elapsedDays / totalDays) * 100, 0), 100);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (!crop) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Crop Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The crop you're looking for doesn't exist or has been removed.
          </p>
          <button
            onClick={() => navigate('/crops')}
            className="fms-button-primary"
          >
            Back to Crops
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title={`${crop.name} - ${crop.variety} | FMS Ethiopia`}
        description={`View details and track progress for ${crop.name} crop`}
      />
      
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 fms-animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/crops')}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {crop.name} - {crop.variety}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {crop.category} • {crop.location}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(crop.status)}`}>
                {crop.status.charAt(0).toUpperCase() + crop.status.slice(1)}
              </span>
              
              {user?.role === 'admin' || user?.role === 'supervisor' || user?.id === crop.farmerId ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/crops/${id}/edit`)}
                    className="fms-button-secondary"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setShowDeleteModal(true)}
                    className="fms-button-danger"
                  >
                    Delete
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 fms-animate-slide-up">
          <MetricCard
            title="Area"
            value={`${crop.area} ${crop.unit}`}
            icon="🌾"
            color="green"
          />
          <MetricCard
            title="Days to Harvest"
            value={calculateDaysToHarvest()}
            icon="📅"
            color="blue"
          />
          <MetricCard
            title="Growth Progress"
            value={`${Math.round(calculateGrowthProgress())}%`}
            icon="📈"
            color="purple"
          />
          {crop.yield && (
            <MetricCard
              title="Expected Yield"
              value={`${crop.yield} ${crop.yieldUnit || 'tons'}`}
              icon="⚖️"
              color="orange"
            />
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="fms-card p-6 fms-animate-fade-in">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                Basic Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Crop Name
                  </label>
                  <p className="text-gray-900 dark:text-gray-100 font-medium">{crop.name}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Variety
                  </label>
                  <p className="text-gray-900 dark:text-gray-100 font-medium">{crop.variety}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Category
                  </label>
                  <p className="text-gray-900 dark:text-gray-100 font-medium">{crop.category}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Location
                  </label>
                  <p className="text-gray-900 dark:text-gray-100 font-medium">{crop.location}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Planting Date
                  </label>
                  <p className="text-gray-900 dark:text-gray-100 font-medium">{formatDate(crop.plantingDate)}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Expected Harvest
                  </label>
                  <p className="text-gray-900 dark:text-gray-100 font-medium">{formatDate(crop.expectedHarvestDate)}</p>
                </div>
              </div>
              
              {crop.notes && (
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                    Notes
                  </label>
                  <p className="text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                    {crop.notes}
                  </p>
                </div>
              )}
            </div>

            {/* Recent Activities */}
            <div className="fms-card p-6 fms-animate-fade-in">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                Recent Activities
              </h2>
              
              <div className="space-y-4">
                {activities.length > 0 ? (
                  activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="text-2xl">{getActivityIcon(activity.type)}</div>
                      <div className="flex-1">
                        <p className="text-gray-900 dark:text-gray-100 font-medium">
                          {activity.description}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {formatDateTime(activity.date)} • {activity.performedBy}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">No activities recorded yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Growth Progress */}
            <div className="fms-card p-6 fms-animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Growth Progress
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                    <span>Progress</span>
                    <span>{Math.round(calculateGrowthProgress())}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-brand-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${calculateGrowthProgress()}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <p>Planted: {formatDate(crop.plantingDate)}</p>
                  <p>Expected Harvest: {formatDate(crop.expectedHarvestDate)}</p>
                  {calculateDaysToHarvest() > 0 && (
                    <p className="text-brand-600 dark:text-brand-400 font-medium">
                      {calculateDaysToHarvest()} days remaining
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Farmer Information */}
            <div className="fms-card p-6 fms-animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Farmer Information
              </h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                    Farmer Name
                  </label>
                  <p className="text-gray-900 dark:text-gray-100">{crop.farmerName}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                    Created
                  </label>
                  <p className="text-gray-900 dark:text-gray-100">{formatDate(crop.createdAt)}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                    Last Updated
                  </label>
                  <p className="text-gray-900 dark:text-gray-100">{formatDate(crop.updatedAt)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Delete Crop
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to delete this crop? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="fms-button-secondary"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="fms-button-danger"
                disabled={loading}
              >
                {loading ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CropDetail;
