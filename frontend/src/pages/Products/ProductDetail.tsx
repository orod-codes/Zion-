import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { useAuth } from '../../context/AuthContext';
import { apiService, API_ENDPOINTS } from '../../services/apiService';
import PageMeta from '../../components/common/PageMeta';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl?: string;
  farmer: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
  specifications?: {
    weight?: string;
    origin?: string;
    harvestDate?: string;
    organic?: boolean;
  };
}

interface OrderData {
  quantity: number;
  deliveryAddress: string;
  notes?: string;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user, hasRole } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [orderData, setOrderData] = useState<OrderData>({
    quantity: 1,
    deliveryAddress: '',
    notes: '',
  });
  const [isOrdering, setIsOrdering] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setIsLoading(true);
      const response = await apiService.get(API_ENDPOINTS.PRODUCTS.GET(id!));
      if (response.success) {
        setProduct(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch product:', error);
      // Mock data for development
      setProduct({
        id: id!,
        name: 'Fresh Tomatoes',
        description: 'Organic tomatoes grown in the highlands of Ethiopia. These tomatoes are carefully cultivated using traditional farming methods and are rich in vitamins and minerals. Perfect for salads, cooking, and making fresh tomato sauce.',
        price: 25,
        quantity: 50,
        category: 'Vegetables',
        farmer: {
          id: '1',
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          phone: '+251911234567',
        },
        isAvailable: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        specifications: {
          weight: '500g per pack',
          origin: 'Oromia Region',
          harvestDate: '2024-01-15',
          organic: true,
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOrder = async () => {
    if (!product || !user) return;

    try {
      setIsOrdering(true);
      const orderPayload = {
        productId: product.id,
        quantity: orderData.quantity,
        deliveryAddress: orderData.deliveryAddress,
        notes: orderData.notes,
        totalAmount: product.price * orderData.quantity,
      };

      const response = await apiService.post(API_ENDPOINTS.ORDERS.CREATE, orderPayload);
      if (response.success) {
        setShowOrderModal(false);
        navigate('/orders');
        // Show success message
      }
    } catch (error) {
      console.error('Failed to place order:', error);
      // Show error message
    } finally {
      setIsOrdering(false);
    }
  };

  const canEditProduct = () => {
    if (!product || !user) return false;
    if (hasRole('admin')) return true;
    if (hasRole('supervisor')) return true;
    if (hasRole('farmer') && product.farmer.id === user.id) return true;
    return false;
  };

  const canDeleteProduct = () => {
    if (!product || !user) return false;
    if (hasRole('admin')) return true;
    if (hasRole('supervisor')) return true;
    if (hasRole('farmer') && product.farmer.id === user.id) return true;
    return false;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Product not found
        </h2>
        <Link
          to="/products"
          className="text-brand-500 hover:text-brand-600"
        >
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title={`${product.name} | FMS Ethiopia`}
        description={product.description}
      />
      
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <li><Link to="/" className="hover:text-brand-500">Home</Link></li>
            <li>/</li>
            <li><Link to="/products" className="hover:text-brand-500">Products</Link></li>
            <li>/</li>
            <li className="text-gray-900 dark:text-white">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="space-y-4">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            ) : (
              <div className="w-full h-96 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {product.name}
                </h1>
                <span className={`px-3 py-1 text-sm rounded-full ${
                  product.isAvailable 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                }`}>
                  {product.isAvailable ? 'Available' : 'Out of Stock'}
                </span>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {product.description}
              </p>
              
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-3xl font-bold text-brand-500">
                  ETB {product.price}
                </span>
                <span className="text-gray-500 dark:text-gray-400">
                  per unit
                </span>
              </div>
            </div>

            {/* Specifications */}
            {product.specifications && (
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Specifications
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {product.specifications.weight && (
                    <div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Weight:</span>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {product.specifications.weight}
                      </p>
                    </div>
                  )}
                  {product.specifications.origin && (
                    <div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Origin:</span>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {product.specifications.origin}
                      </p>
                    </div>
                  )}
                  {product.specifications.harvestDate && (
                    <div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Harvest Date:</span>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {new Date(product.specifications.harvestDate).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                  {product.specifications.organic !== undefined && (
                    <div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Organic:</span>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {product.specifications.organic ? 'Yes' : 'No'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Farmer Info */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Farmer Information
              </h3>
              <div className="space-y-2">
                <p className="text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Name:</span>
                  <span className="ml-2 font-medium text-gray-900 dark:text-white">
                    {product.farmer.firstName} {product.farmer.lastName}
                  </span>
                </p>
                <p className="text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Email:</span>
                  <span className="ml-2 font-medium text-gray-900 dark:text-white">
                    {product.farmer.email}
                  </span>
                </p>
                <p className="text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Phone:</span>
                  <span className="ml-2 font-medium text-gray-900 dark:text-white">
                    {product.farmer.phone}
                  </span>
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              {(hasRole('buyer') || hasRole('investor')) && product.isAvailable && (
                <button
                  onClick={() => setShowOrderModal(true)}
                  className="w-full bg-brand-500 text-white py-3 px-6 rounded-lg hover:bg-brand-600 transition-colors font-medium"
                >
                  Order Now
                </button>
              )}
              
              <div className="flex space-x-3">
                {canEditProduct() && (
                  <Link
                    to={`/products/${product.id}/edit`}
                    className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 px-6 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-center font-medium"
                  >
                    Edit Product
                  </Link>
                )}
                
                {canDeleteProduct() && (
                  <button className="flex-1 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 py-3 px-6 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/30 transition-colors font-medium">
                    Delete Product
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Place Order
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Quantity
                </label>
                <input
                  type="number"
                  min="1"
                  max={product.quantity}
                  value={orderData.quantity}
                  onChange={(e) => setOrderData(prev => ({ ...prev, quantity: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Delivery Address
                </label>
                <textarea
                  value={orderData.deliveryAddress}
                  onChange={(e) => setOrderData(prev => ({ ...prev, deliveryAddress: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Enter your delivery address..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={orderData.notes}
                  onChange={(e) => setOrderData(prev => ({ ...prev, notes: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Any special instructions..."
                />
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Total Amount:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    ETB {product.price * orderData.quantity}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowOrderModal(false)}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleOrder}
                disabled={isOrdering || !orderData.deliveryAddress}
                className="flex-1 bg-brand-500 text-white py-2 px-4 rounded-lg hover:bg-brand-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isOrdering ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetail;
