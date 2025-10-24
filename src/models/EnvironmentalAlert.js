module.exports = (sequelize, DataTypes) => {
  const EnvironmentalAlert = sequelize.define('EnvironmentalAlert', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    plantationId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Plantations',
        key: 'id'
      }
    },
    farmId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Farms',
        key: 'id'
      }
    },
    alertType: {
      type: DataTypes.ENUM('deforestation', 'soil_erosion', 'drought', 'flood', 'pest_outbreak', 'disease_outbreak', 'fire_risk', 'climate_change', 'pollution', 'biodiversity_loss'),
      allowNull: false
    },
    severity: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'critical'),
      allowNull: false
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [5, 200]
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    location: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'GPS coordinates and location details'
    },
    affectedArea: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Affected area in hectares'
    },
    detectedDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    expectedImpact: {
      type: DataTypes.ENUM('minimal', 'moderate', 'significant', 'severe'),
      allowNull: true
    },
    estimatedLoss: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Estimated financial loss in ETB'
    },
    recommendedActions: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of recommended actions'
    },
    mitigationMeasures: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Mitigation measures taken'
    },
    status: {
      type: DataTypes.ENUM('active', 'investigating', 'mitigating', 'resolved', 'false_alarm'),
      defaultValue: 'active'
    },
    resolutionDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    reportedBy: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Who reported the alert'
    },
    verifiedBy: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Who verified the alert'
    },
    aiConfidence: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'AI confidence score (0-100)'
    },
    dataSource: {
      type: DataTypes.ENUM('satellite', 'sensor', 'manual', 'ai_prediction', 'weather_station'),
      allowNull: true
    },
    attachments: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of file attachments (images, documents)'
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
    tableName: 'EnvironmentalAlerts',
    timestamps: true,
    indexes: [
      {
        fields: ['plantationId']
      },
      {
        fields: ['farmId']
      },
      {
        fields: ['alertType']
      },
      {
        fields: ['severity']
      },
      {
        fields: ['status']
      },
      {
        fields: ['detectedDate']
      }
    ]
  });

  return EnvironmentalAlert;
};
