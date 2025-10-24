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

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  currency: string;
  unit: string;
  quantity: number;
  available: boolean;
  images: string[];
  farmer: {
    id: string;
    name: string;
    location: string;
  };
  tags: string[];
  rating: number;
  reviews: number;
  createdAt: string;
  updatedAt: string;
}

const ProductList: React.FC = () => {
  const { t } = useI18n();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { success, error } = useToastHelpers();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>('');
  const [filterAvailable, setFilterAvailable] = useState<string>('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // In a real app, you would call the API here
      // const response = await fmsApiService.get('/products');
      // setProducts(response.data);
      
      // Mock data for demonstration
      const mockProducts: Product[] = [
        {
          id: '1',
          name: 'Fresh Organic Tomatoes',
          description: 'Freshly harvested organic tomatoes from local farms',
          category: 'Vegetables',
          price: 25,
          currency: 'ETB',
          unit: 'kg',
          quantity: 50,
          available: true,
          images: ['/images/tomatoes.jpg'],
          farmer: { id: '1', name: 'Alemayehu Kebede', location: 'Oromia, Ethiopia' },
          tags: ['organic', 'fresh', 'local'],
          rating: 4.5,
          reviews: 23,
          createdAt: '2024-03-15T10:00:00Z',
          updatedAt: '2024-03-15T10:00:00Z',
        },
        {
          id: '2',
          name: 'Premium Coffee Beans',
          description: 'High-quality Arabica coffee beans from Sidama region',
          category: 'Beverages',
          price: 180,
          currency: 'ETB',
          unit: 'kg',
          quantity: 25,
          available: true,
          images: ['/images/coffee.jpg'],
          farmer: { id: '2', name: 'Meron Tesfaye', location: 'SNNP, Ethiopia' },
          tags: ['premium', 'arabica', 'sidama'],
          rating: 4.8,
          reviews: 45,
          createdAt: '2024-03-10T09:00:00Z',
          updatedAt: '2024-03-12T14:30:00Z',
        },
        {
          id: '3',
          name: 'Fresh Lettuce',
          description: 'Crisp and fresh lettuce perfect for salads',
          category: 'Vegetables',
          price: 15,
          currency: 'ETB',
          unit: 'piece',
          quantity: 100,
          available: true,
          images: ['/images/lettuce.jpg'],
          farmer: { id: '3', name: 'Tewodros Assefa', location: 'Amhara, Ethiopia' },
          tags: ['fresh', 'salad', 'healthy'],
          rating: 4.2,
          reviews: 12,
          createdAt: '2024-03-20T08:00:00Z',
          updatedAt: '2024-03-20T08:00:00Z',
        },
        {
          id: '4',
          name: 'Organic Honey',
          description: 'Pure organic honey from local beekeepers',
          category: 'Dairy & Products',
          price: 120,
          currency: 'ETB',
          unit: 'jar',
          quantity: 30,
          available: false,
          images: ['/images/honey.jpg'],
          farmer: { id: '4', name: 'Kebede Hailu', location: 'Tigray, Ethiopia' },
          tags: ['organic', 'pure', 'natural'],
          rating: 4.7,
          reviews: 18,
          createdAt: '2024-03-05T11:00:00Z',
          updatedAt: '2024-03-18T16:45:00Z',
        },
        {
          id: '5',
          name: 'Fresh Carrots',
          description: 'Sweet and crunchy carrots from highland farms',
          category: 'Vegetables',
          price: 20,
          currency: 'ETB',
          unit: 'kg',
          quantity: 75,
          available: true,
          images: ['/images/carrots.jpg'],
          farmer: { id: '5', name: 'Selamawit Gebre', location: 'Oromia, Ethiopia' },
          tags: ['fresh', 'sweet', 'highland'],
          rating: 4.3,
          reviews: 31,
          createdAt: '2024-03-18T07:00:00Z',
          updatedAt: '2024-03-18T07:00:00Z',
        },
      ];
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProducts(mockProducts);
    } catch (err) {
      error('Failed to load products', 'Please try again later');
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    try {
      // In a real app, you would call the API here
      // await fmsApiService.delete(`/products/${productId}`);
      
      setProducts(prev => prev.filter(product => product.id !== productId));
      success('Product deleted successfully');
    } catch (err) {
      error('Failed to delete product', 'Please try again');
      console.error('Failed to delete product:', err);
    }
  };

  const handleBulkDelete = async () => {
    try {
      // In a real app, you would call the API here
      // await fmsApiService.post('/products/bulk-delete', { ids: selectedProducts.map(p => p.id) });
      
      setProducts(prev => prev.filter(product => !selectedProducts.some(selected => selected.id === product.id)));
      setSelectedProducts([]);
      success(`${selectedProducts.length} products deleted successfully`);
    } catch (err) {
      error('Failed to delete products', 'Please try again');
      console.error('Failed to delete products:', err);
    }
  };

  const handleToggleAvailability = async (productId: string) => {
    try {
      const product = products.find(p => p.id === productId);
      if (!product) return;

      // In a real app, you would call the API here
      // await fmsApiService.put(`/products/${productId}`, { available: !product.available });
      
      setProducts(prev => prev.map(p => 
        p.id === productId ? { ...p, available: !p.available } : p
      ));
      success(`Product ${!product.available ? 'activated' : 'deactivated'} successfully`);
    } catch (err) {
      error('Failed to update product', 'Please try again');
      console.error('Failed to update product:', err);
    }
  };

  const getAvailabilityBadge = (available: boolean) => {
    return available ? (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
        Available
      </span>
    ) : (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
        Out of Stock
      </span>
    );
  };

  const getRatingStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    if (hasHalfStar) {
      stars.push('☆');
    }
    while (stars.length < 5) {
      stars.push('☆');
    }

    return (
      <div className="flex items-center gap-1">
        <span className="text-yellow-400">{stars.join('')}</span>
        <span className="text-sm text-gray-500 dark:text-gray-400">({rating})</span>
      </div>
    );
  };

  const categories = ['All', 'Vegetables', 'Fruits', 'Cereals', 'Beverages', 'Dairy & Products', 'Spices'];

  const columns: Column<Product>[] = [
    {
      key: 'name',
      title: t('products.productName'),
      render: (value, row) => (
        <div className="flex items-center gap-3">
          {row.images.length > 0 ? (
            <img
              src={row.images[0]}
              alt={value as string}
              className="w-12 h-12 rounded-lg object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/placeholder-product.jpg';
              }}
            />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
          <div>
            <div className="font-medium text-gray-900 dark:text-gray-100">{value}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{row.farmer.name}</div>
          </div>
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
      key: 'price',
      title: 'Price',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900 dark:text-gray-100">
            {row.currency} {value}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">per {row.unit}</div>
        </div>
      ),
      sortable: true,
    },
    {
      key: 'quantity',
      title: 'Stock',
      render: (value) => (
        <span className={`font-medium ${(value as number) > 10 ? 'text-green-600 dark:text-green-400' : (value as number) > 0 ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'}`}>
          {value}
        </span>
      ),
      sortable: true,
    },
    {
      key: 'available',
      title: 'Status',
      render: (value) => getAvailabilityBadge(value as boolean),
      sortable: true,
    },
    {
      key: 'rating',
      title: 'Rating',
      render: (value, row) => (
        <div>
          {getRatingStars(value as number)}
          <div className="text-xs text-gray-500 dark:text-gray-400">{row.reviews} reviews</div>
        </div>
      ),
      sortable: true,
    },
    {
      key: 'actions',
      title: t('common.actions'),
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/products/${row.id}`)}
            className="text-brand-500 hover:text-brand-600 dark:text-brand-400 dark:hover:text-brand-300"
            title={t('common.view')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button
            onClick={() => navigate(`/products/${row.id}/edit`)}
            className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
            title={t('common.edit')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => handleToggleAvailability(row.id)}
            className={`${row.available ? 'text-yellow-500 hover:text-yellow-600 dark:text-yellow-400 dark:hover:text-yellow-300' : 'text-green-500 hover:text-green-600 dark:text-green-400 dark:hover:text-green-300'}`}
            title={row.available ? 'Deactivate' : 'Activate'}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={row.available ? "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728" : "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"} />
            </svg>
          </button>
          <button
            onClick={() => handleDeleteProduct(row.id)}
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

  const filteredProducts = products.filter(product => {
    const categoryMatch = !filterCategory || filterCategory === 'All' || product.category === filterCategory;
    const availabilityMatch = !filterAvailable || 
      (filterAvailable === 'available' && product.available) ||
      (filterAvailable === 'unavailable' && !product.available);
    
    return categoryMatch && availabilityMatch;
  });

  if (loading) {
    return (
      <div className="p-6">
        <div className="mb-6">
          <SkeletonLoader variant="text" width="200px" height="2rem" />
          <SkeletonLoader variant="text" width="400px" height="1rem" className="mt-2" />
        </div>
        <SkeletonLoader variant="table" rows={5} columns={7} />
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Product Management | FMS Ethiopia"
        description="Manage agricultural products, inventory, and sales"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900 dark:to-emerald-900 p-6 space-y-8">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-teal-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-emerald-400/10 to-green-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative z-10">
          <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
            <div className="relative z-10">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                Product Management 🛍️
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Manage your agricultural products and inventory
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 fms-animate-slide-up">
            <button
              onClick={() => console.log('Export products')}
              className="group relative px-6 py-3 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 text-blue-700 dark:text-blue-300 font-semibold rounded-2xl hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/40 dark:hover:to-blue-700/40 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t('common.export')}
            </button>
            
            <button
              onClick={() => navigate('/products/new')}
              className="group relative px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-2xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Product
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-slide-up relative z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">🔍 Filters</h3>
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-4 py-2 bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 w-48"
                >
                  <option value="">All Categories</option>
                  {categories.slice(1).map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Availability
                </label>
                <select
                  value={filterAvailable}
                  onChange={(e) => setFilterAvailable(e.target.value)}
                  className="px-4 py-2 bg-white/80 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 w-48"
                >
                  <option value="">All</option>
                  <option value="available">Available</option>
                  <option value="unavailable">Out of Stock</option>
                </select>
              </div>
              
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setFilterCategory('');
                    setFilterAvailable('');
                  }}
                  className="px-6 py-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedProducts.length > 0 && (
          <div className="relative bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-yellow-200/50 dark:border-yellow-800/50 fms-animate-slide-up relative z-10">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-yellow-800 dark:text-yellow-200">
                  {selectedProducts.length} product(s) selected ⚡
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleBulkDelete}
                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
                  >
                    Delete Selected
                  </button>
                  <button
                    onClick={() => setSelectedProducts([])}
                    className="px-4 py-2 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
                  >
                    Clear Selection
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Data Table */}
        <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20 fms-animate-fade-in relative z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-3xl"></div>
          <div className="relative z-10">
            <DataTable
              data={filteredProducts}
              columns={columns}
              loading={loading}
              emptyMessage="No products found. Start by adding your first product."
              searchable={true}
              sortable={true}
              filterable={true}
              pagination={true}
              pageSize={10}
              selectable={true}
              onSelectionChange={setSelectedProducts}
              onRowClick={(product) => navigate(`/products/${product.id}`)}
              className="fms-animate-fade-in"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductList;