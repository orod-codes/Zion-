import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useI18n } from '../../i18n/I18nContext';
import { useAuth } from '../../context/AuthContext';
import { fmsApiService } from '../../services/fmsApiService';
import PageMeta from '../../components/common/PageMeta';
import DataTable, { Column } from '../../components/ui/DataTable';
import EmptyState from '../../components/ui/EmptyState';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import { useToastHelpers } from '../../components/ui/Toast';

interface Crop {
  id: string;
  name: string;
  variety: string;
  category: string;
  plantingDate: string;
  expectedHarvestDate: string;
  area: number;
  unit: string;
  status: 'planted' | 'growing' | 'ready' | 'harvested';
  yield: number;
  farmer: {
    id: string;
    name: string;
  };
  location: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

const CropList: React.FC = () => {
  const { t } = useI18n();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { success, error } = useToastHelpers();
  
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCrops, setSelectedCrops] = useState<Crop[]>([]);

  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    try {
      setLoading(true);
      // In a real app, you would call the API here
      // const response = await fmsApiService.get('/crops');
      // setCrops(response.data);
      
      // Mock data for demonstration
      const mockCrops: Crop[] = [
        {
          id: '1',
          name: 'Maize',
          variety: 'Hybrid 511',
          category: 'Cereal',
          plantingDate: '2024-03-15',
          expectedHarvestDate: '2024-08-15',
          area: 2.5,
          unit: 'hectares',
          status: 'growing',
          yield: 0,
          farmer: { id: '1', name: 'Alemayehu Kebede' },
          location: 'Oromia, Ethiopia',
          notes: 'Using organic fertilizer',
          createdAt: '2024-03-15T10:00:00Z',
          updatedAt: '2024-03-15T10:00:00Z',
        },
        {
          id: '2',
          name: 'Wheat',
          variety: 'Durum',
          category: 'Cereal',
          plantingDate: '2024-02-20',
          expectedHarvestDate: '2024-07-20',
          area: 1.8,
          unit: 'hectares',
          status: 'ready',
          yield: 3.2,
          farmer: { id: '2', name: 'Meron Tesfaye' },
          location: 'Amhara, Ethiopia',
          notes: 'Ready for harvest',
          createdAt: '2024-02-20T09:00:00Z',
          updatedAt: '2024-07-15T14:30:00Z',
        },
        {
          id: '3',
          name: 'Teff',
          variety: 'White Teff',
          category: 'Cereal',
          plantingDate: '2024-04-01',
          expectedHarvestDate: '2024-09-01',
          area: 3.0,
          unit: 'hectares',
          status: 'planted',
          yield: 0,
          farmer: { id: '3', name: 'Tewodros Assefa' },
          location: 'SNNP, Ethiopia',
          notes: 'Traditional variety',
          createdAt: '2024-04-01T08:00:00Z',
          updatedAt: '2024-04-01T08:00:00Z',
        },
      ];
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setCrops(mockCrops);
    } catch (err) {
      error('Failed to load crops', 'Please try again later');
      console.error('Failed to fetch crops:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCrop = async (cropId: string) => {
    try {
      // In a real app, you would call the API here
      // await fmsApiService.delete(`/crops/${cropId}`);
      
      setCrops(prev => prev.filter(crop => crop.id !== cropId));
      success('Crop deleted successfully');
    } catch (err) {
      error('Failed to delete crop', 'Please try again');
      console.error('Failed to delete crop:', err);
    }
  };

  const handleBulkDelete = async () => {
    try {
      // In a real app, you would call the API here
      // await fmsApiService.post('/crops/bulk-delete', { ids: selectedCrops.map(c => c.id) });
      
      setCrops(prev => prev.filter(crop => !selectedCrops.some(selected => selected.id === crop.id)));
      setSelectedCrops([]);
      success(`${selectedCrops.length} crops deleted successfully`);
    } catch (err) {
      error('Failed to delete crops', 'Please try again');
      console.error('Failed to delete crops:', err);
    }
  };

  const getStatusBadge = (status: Crop['status']) => {
    const statusConfig = {
      planted: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200', label: 'Planted' },
      growing: { color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200', label: 'Growing' },
      ready: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200', label: 'Ready' },
      harvested: { color: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200', label: 'Harvested' },
    };

    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const columns: Column<Crop>[] = [
    {
      key: 'name',
      title: t('products.productName'),
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">{value}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{row.variety}</div>
        </div>
      ),
      sortable: true,
    },
    {
      key: 'category',
      title: t('products.category'),
      sortable: true,
    },
    {
      key: 'farmer',
      title: 'Farmer',
      render: (value) => (value as any).name,
      sortable: true,
    },
    {
      key: 'area',
      title: 'Area',
      render: (value, row) => `${value} ${row.unit}`,
      sortable: true,
    },
    {
      key: 'status',
      title: t('products.status'),
      render: (value) => getStatusBadge(value as Crop['status']),
      sortable: true,
    },
    {
      key: 'plantingDate',
      title: 'Planting Date',
      render: (value) => new Date(value as string).toLocaleDateString(),
      sortable: true,
    },
    {
      key: 'yield',
      title: 'Yield (tons)',
      render: (value) => value ? `${value}` : '-',
      sortable: true,
    },
    {
      key: 'actions',
      title: t('common.actions'),
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/crops/${row.id}`)}
            className="text-brand-500 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300"
            title={t('common.view')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button
            onClick={() => navigate(`/crops/${row.id}/edit`)}
            className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
            title={t('common.edit')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => handleDeleteCrop(row.id)}
            className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
            title={t('common.delete')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <SkeletonLoader variant="text" width="200px" height="2rem" />
          <SkeletonLoader variant="text" width="400px" height="1rem" className="mt-2" />
        </div>
        <SkeletonLoader variant="table" rows={5} columns={8} />
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Crop Management | FMS Ethiopia"
        description="Manage crops, track growth, and monitor harvests"
      />
      
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="fms-animate-fade-in">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Crop Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage and track your agricultural crops
            </p>
          </div>
          
          <div className="flex items-center gap-3 fms-animate-slide-up">
            <button
              onClick={() => console.log('Export crops')}
              className="fms-button-secondary"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t('common.export')}
            </button>
            
            <button
              onClick={() => navigate('/crops/new')}
              className="fms-button-primary"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Crop
            </button>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedCrops.length > 0 && (
          <div className="fms-card p-4 fms-animate-slide-up">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {selectedCrops.length} crop(s) selected
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleBulkDelete}
                  className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium"
                >
                  Delete Selected
                </button>
                <button
                  onClick={() => setSelectedCrops([])}
                  className="text-gray-500 hover:text-gray-600 dark:text-gray-400 dark:hover:text-gray-300 text-sm font-medium"
                >
                  Clear Selection
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Data Table */}
        <DataTable
          data={crops}
          columns={columns}
          loading={loading}
          emptyMessage="No crops found. Start by adding your first crop."
          searchable={true}
          sortable={true}
          filterable={true}
          pagination={true}
          pageSize={10}
          selectable={true}
          onSelectionChange={setSelectedCrops}
          onRowClick={(crop) => navigate(`/crops/${crop.id}`)}
          className="fms-animate-fade-in"
        />
      </div>
    </>
  );
};

export default CropList;
