module.exports = (sequelize, DataTypes) => {
  const WaterQuality = sequelize.define('WaterQuality', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    pondId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Ponds',
        key: 'id'
      }
    },
    measurementDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    temperature: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Water temperature in Celsius'
    },
    ph: {
      type: DataTypes.DECIMAL(4, 2),
      allowNull: true,
      comment: 'pH level (6.5-8.5 optimal)'
    },
    dissolvedOxygen: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Dissolved oxygen in mg/L'
    },
    ammonia: {
      type: DataTypes.DECIMAL(6, 3),
      allowNull: true,
      comment: 'Ammonia level in mg/L'
    },
    nitrite: {
      type: DataTypes.DECIMAL(6, 3),
      allowNull: true,
      comment: 'Nitrite level in mg/L'
    },
    nitrate: {
      type: DataTypes.DECIMAL(6, 3),
      allowNull: true,
      comment: 'Nitrate level in mg/L'
    },
    turbidity: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Turbidity in NTU'
    },
    alkalinity: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Alkalinity in mg/L CaCO3'
    },
    hardness: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Water hardness in mg/L CaCO3'
    },
    salinity: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Salinity in ppt'
    },
    waterLevel: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Water level in meters'
    },
    waterColor: {
      type: DataTypes.ENUM('clear', 'green', 'brown', 'blue_green', 'red', 'yellow'),
      allowNull: true
    },
    algaePresence: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    algaeType: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    overallQuality: {
      type: DataTypes.ENUM('excellent', 'good', 'fair', 'poor', 'critical'),
      allowNull: true
    },
    recommendations: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'AI-generated recommendations'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'WaterQuality',
    timestamps: true,
    indexes: [
      {
        fields: ['pondId']
      },
      {
        fields: ['measurementDate']
      },
      {
        fields: ['overallQuality']
      }
    ]
  });

  return WaterQuality;
};
