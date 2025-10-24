import React, { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { usePermissions } from '../../hooks/usePermissions';

// Crop Management Component
export const CropManagement: React.FC = () => {
  const { t } = useI18n();
  const { canCreateProduct, canUpdateProduct } = usePermissions();
  const [crops, setCrops] = useState([
    { id: 1, name: 'Maize', variety: 'Hybrid 123', plantingDate: '2024-01-15', status: 'Growing', yield: '2.5 tons/ha' },
    { id: 2, name: 'Wheat', variety: 'Durum', plantingDate: '2024-02-01', status: 'Harvested', yield: '3.2 tons/ha' },
    { id: 3, name: 'Teff', variety: 'Local', plantingDate: '2024-01-20', status: 'Growing', yield: '1.8 tons/ha' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <span className="text-2xl mr-3">🌾</span>
          {t('dashboard.cropManagement')}
        </h3>
        {canCreateProduct && (
          <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
            {t('common.add')} Crop
          </button>
        )}
      </div>

      <div className="space-y-4">
        {crops.map((crop) => (
          <div key={crop.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-gray-900">{crop.name} - {crop.variety}</h4>
                <p className="text-sm text-gray-600">Planted: {crop.plantingDate}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    crop.status === 'Growing' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {crop.status}
                  </span>
                  <span className="text-sm text-gray-600">Yield: {crop.yield}</span>
                </div>
              </div>
              {canUpdateProduct && (
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  {t('common.edit')}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Weather Widget Component
export const WeatherWidget: React.FC = () => {
  const { t } = useI18n();
  const [weather] = useState({
    temperature: 28,
    humidity: 65,
    rainfall: 12,
    windSpeed: 8,
    forecast: 'Partly Cloudy'
  });

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <span className="text-2xl mr-3">🌤️</span>
        {t('dashboard.weather')}
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{weather.temperature}°C</div>
          <div className="text-sm text-gray-600">Temperature</div>
        </div>
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{weather.humidity}%</div>
          <div className="text-sm text-gray-600">Humidity</div>
        </div>
        <div className="text-center p-3 bg-purple-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">{weather.rainfall}mm</div>
          <div className="text-sm text-gray-600">Rainfall</div>
        </div>
        <div className="text-center p-3 bg-yellow-50 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600">{weather.windSpeed} km/h</div>
          <div className="text-sm text-gray-600">Wind Speed</div>
        </div>
      </div>
      
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm font-medium text-gray-900">Forecast: {weather.forecast}</div>
        <div className="text-xs text-gray-600 mt-1">Good conditions for farming activities</div>
      </div>
    </div>
  );
};

// Market Prices Component
export const MarketPrices: React.FC = () => {
  const { t } = useI18n();
  const [prices] = useState([
    { crop: 'Maize', price: '₦45,000', change: '+5%', trend: 'up' },
    { crop: 'Wheat', price: '₦52,000', change: '+2%', trend: 'up' },
    { crop: 'Teff', price: '₦38,000', change: '-1%', trend: 'down' },
    { crop: 'Sorghum', price: '₦41,000', change: '+3%', trend: 'up' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <span className="text-2xl mr-3">💰</span>
        {t('dashboard.marketPrices')}
      </h3>
      
      <div className="space-y-3">
        {prices.map((price, index) => (
          <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div>
              <div className="font-medium text-gray-900">{price.crop}</div>
              <div className="text-sm text-gray-600">Per ton</div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-gray-900">{price.price}</div>
              <div className={`text-sm flex items-center ${
                price.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                <span className="mr-1">{price.trend === 'up' ? '↗️' : '↘️'}</span>
                {price.change}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Farm Activities Component
export const FarmActivities: React.FC = () => {
  const { t } = useI18n();
  const [activities] = useState([
    { id: 1, task: 'Irrigation', field: 'Field A', status: 'In Progress', time: '2 hours ago' },
    { id: 2, task: 'Fertilizer Application', field: 'Field B', status: 'Completed', time: '4 hours ago' },
    { id: 3, task: 'Pest Control', field: 'Field C', status: 'Scheduled', time: 'Tomorrow' },
  ]);

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
        <span className="text-2xl mr-3">🚜</span>
        {t('dashboard.farmActivities')}
      </h3>
      
      <div className="space-y-3">
        {activities.map((activity) => (
          <div key={activity.id} className="p-3 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-medium text-gray-900">{activity.task}</div>
                <div className="text-sm text-gray-600">{activity.field}</div>
                <div className="text-xs text-gray-500 mt-1">{activity.time}</div>
              </div>
              <span className={`text-xs px-2 py-1 rounded ${
                activity.status === 'Completed' ? 'bg-green-100 text-green-800' :
                activity.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {activity.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
