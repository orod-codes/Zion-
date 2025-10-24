import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useI18n } from '../../i18n/I18nContext';
import { useAuth } from '../../context/AuthContext';
import { fmsApiService } from '../../services/fmsApiService';
import PageMeta from '../../components/common/PageMeta';
import { useToastHelpers } from '../../components/ui/Toast';

interface CropFormData {
  name: string;
  variety: string;
  category: string;
  plantingDate: string;
  expectedHarvestDate: string;
  area: number;
  unit: string;
  location: string;
  notes: string;
  farmerId: string;
}

const CropForm: React.FC = () => {
  const { t } = useI18n();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { success, error } = useToastHelpers();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CropFormData>({
    name: '',
    variety: '',
    category: '',
    plantingDate: '',
    expectedHarvestDate: '',
    area: 0,
    unit: 'hectares',
    location: '',
    notes: '',
    farmerId: user?.id || '',
  });
  
  const [errors, setErrors] = useState<Partial<CropFormData>>({});

  const isEditing = Boolean(id);

  useEffect(() => {
    if (isEditing) {
      fetchCrop();
    }
  }, [id, isEditing]);

  const fetchCrop = async () => {
    try {
      setLoading(true);
      // In a real app, you would call the API here
      // const response = await fmsApiService.get(`/crops/${id}`);
      // setFormData(response.data);
      
      // Mock data for demonstration
      const mockCrop: CropFormData = {
        name: 'Maize',
        variety: 'Hybrid 511',
        category: 'Cereal',
        plantingDate: '2024-03-15',
        expectedHarvestDate: '2024-08-15',
        area: 2.5,
        unit: 'hectares',
        location: 'Oromia, Ethiopia',
        notes: 'Using organic fertilizer',
        farmerId: user?.id || '',
      };
      
      setFormData(mockCrop);
    } catch (err) {
      error('Failed to load crop data', 'Please try again later');
      console.error('Failed to fetch crop:', err);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<CropFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = t('validation.required');
    }

    if (!formData.variety.trim()) {
      newErrors.variety = t('validation.required');
    }

    if (!formData.category.trim()) {
      newErrors.category = t('validation.required');
    }

    if (!formData.plantingDate) {
      newErrors.plantingDate = t('validation.required');
    }

    if (!formData.expectedHarvestDate) {
      newErrors.expectedHarvestDate = t('validation.required');
    }

    if (formData.area <= 0) {
      newErrors.area = t('validation.positive');
    }

    if (!formData.location.trim()) {
      newErrors.location = t('validation.required');
    }

    // Validate date logic
    if (formData.plantingDate && formData.expectedHarvestDate) {
      const plantingDate = new Date(formData.plantingDate);
      const harvestDate = new Date(formData.expectedHarvestDate);
      
      if (harvestDate <= plantingDate) {
        newErrors.expectedHarvestDate = 'Harvest date must be after planting date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof CropFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      
      if (isEditing) {
        // Update existing crop
        // await fmsApiService.put(`/crops/${id}`, formData);
        success('Crop updated successfully');
      } else {
        // Create new crop
        // await fmsApiService.post('/crops', formData);
        success('Crop created successfully');
      }
      
      navigate('/crops');
    } catch (err) {
      error(
        isEditing ? 'Failed to update crop' : 'Failed to create crop',
        'Please try again'
      );
      console.error('Failed to save crop:', err);
    } finally {
      setLoading(false);
    }
  };

  const cropCategories = [
    'Cereal',
    'Legume',
    'Vegetable',
    'Fruit',
    'Spice',
    'Oil Crop',
    'Fiber Crop',
    'Other',
  ];

  const areaUnits = [
    'hectares',
    'acres',
    'square meters',
    'square feet',
  ];

  if (loading && isEditing) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title={`${isEditing ? 'Edit' : 'Add'} Crop | FMS Ethiopia`}
        description={`${isEditing ? 'Edit' : 'Add'} crop information and track growth`}
      />
      
      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 fms-animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => navigate('/crops')}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {isEditing ? 'Edit Crop' : 'Add New Crop'}
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            {isEditing ? 'Update crop information and track progress' : 'Add a new crop to track its growth and harvest'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8 fms-animate-slide-up">
          <div className="fms-card p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Basic Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Crop Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Crop Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={`fms-input ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="e.g., Maize, Wheat, Teff"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
                )}
              </div>

              {/* Variety */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Variety *
                </label>
                <input
                  type="text"
                  value={formData.variety}
                  onChange={(e) => handleInputChange('variety', e.target.value)}
                  className={`fms-input ${errors.variety ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="e.g., Hybrid 511, Durum, White Teff"
                />
                {errors.variety && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.variety}</p>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className={`fms-input ${errors.category ? 'border-red-500 focus:ring-red-500' : ''}`}
                >
                  <option value="">Select category</option>
                  {cropCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.category}</p>
                )}
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className={`fms-input ${errors.location ? 'border-red-500 focus:ring-red-500' : ''}`}
                  placeholder="e.g., Oromia, Ethiopia"
                />
                {errors.location && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.location}</p>
                )}
              </div>
            </div>
          </div>

          <div className="fms-card p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Planting Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Planting Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Planting Date *
                </label>
                <input
                  type="date"
                  value={formData.plantingDate}
                  onChange={(e) => handleInputChange('plantingDate', e.target.value)}
                  className={`fms-input ${errors.plantingDate ? 'border-red-500 focus:ring-red-500' : ''}`}
                />
                {errors.plantingDate && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.plantingDate}</p>
                )}
              </div>

              {/* Expected Harvest Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Expected Harvest Date *
                </label>
                <input
                  type="date"
                  value={formData.expectedHarvestDate}
                  onChange={(e) => handleInputChange('expectedHarvestDate', e.target.value)}
                  className={`fms-input ${errors.expectedHarvestDate ? 'border-red-500 focus:ring-red-500' : ''}`}
                />
                {errors.expectedHarvestDate && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.expectedHarvestDate}</p>
                )}
              </div>

              {/* Area */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Area *
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={formData.area}
                    onChange={(e) => handleInputChange('area', parseFloat(e.target.value) || 0)}
                    className={`fms-input flex-1 ${errors.area ? 'border-red-500 focus:ring-red-500' : ''}`}
                    placeholder="0.0"
                  />
                  <select
                    value={formData.unit}
                    onChange={(e) => handleInputChange('unit', e.target.value)}
                    className="fms-input w-32"
                  >
                    {areaUnits.map(unit => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
                {errors.area && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.area}</p>
                )}
              </div>
            </div>
          </div>

          <div className="fms-card p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Additional Information
            </h2>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                rows={4}
                className="fms-input"
                placeholder="Add any additional notes about this crop..."
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate('/crops')}
              className="fms-button-secondary"
              disabled={loading}
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              className="fms-button-primary"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {isEditing ? 'Updating...' : 'Creating...'}
                </div>
              ) : (
                isEditing ? t('common.save') : 'Create Crop'
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CropForm;
