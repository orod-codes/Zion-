module.exports = (sequelize, DataTypes) => {
  const WeatherData = sequelize.define('WeatherData', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    regionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Regions',
        key: 'id'
      }
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    temperature: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Temperature in Celsius'
    },
    minTemperature: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Minimum temperature in Celsius'
    },
    maxTemperature: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Maximum temperature in Celsius'
    },
    humidity: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Humidity percentage'
    },
    rainfall: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Rainfall in mm'
    },
    windSpeed: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Wind speed in km/h'
    },
    windDirection: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Wind direction in degrees'
    },
    pressure: {
      type: DataTypes.DECIMAL(7, 2),
      allowNull: true,
      comment: 'Atmospheric pressure in hPa'
    },
    visibility: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Visibility in km'
    },
    uvIndex: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'UV Index'
    },
    cloudCover: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Cloud cover percentage'
    },
    weatherCondition: {
      type: DataTypes.ENUM(
        'clear', 'partly_cloudy', 'cloudy', 'overcast', 'rain', 'heavy_rain',
        'thunderstorm', 'fog', 'mist', 'haze', 'dust', 'sandstorm'
      ),
      allowNull: true
    },
    soilMoisture: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Soil moisture percentage'
    },
    evapotranspiration: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Evapotranspiration in mm'
    },
    dataSource: {
      type: DataTypes.ENUM('weather_station', 'satellite', 'api', 'manual'),
      allowNull: false,
      defaultValue: 'api'
    },
    stationId: {
      type: DataTypes.STRING(50),
      allowNull: true,
      comment: 'Weather station ID'
    },
    quality: {
      type: DataTypes.ENUM('excellent', 'good', 'fair', 'poor'),
      defaultValue: 'good',
      allowNull: false
    },
    aiPredictions: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'AI-generated weather predictions'
    },
    alerts: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Weather alerts and warnings'
    }
  }, {
    tableName: 'WeatherData',
    timestamps: true,
    indexes: [
      {
        fields: ['regionId']
      },
      {
        fields: ['date']
      },
      {
        fields: ['dataSource']
      },
      {
        unique: true,
        fields: ['regionId', 'date', 'dataSource']
      }
    ]
  });

  return WeatherData;
};
