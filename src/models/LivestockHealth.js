module.exports = (sequelize, DataTypes) => {
  const LivestockHealth = sequelize.define('LivestockHealth', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    livestockId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Livestock',
        key: 'id'
      }
    },
    recordDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    healthStatus: {
      type: DataTypes.ENUM('healthy', 'sick', 'injured', 'pregnant', 'lactating'),
      allowNull: false
    },
    temperature: {
      type: DataTypes.DECIMAL(4, 1),
      allowNull: true,
      comment: 'Body temperature in Celsius'
    },
    weight: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Weight in kg'
    },
    symptoms: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of symptoms observed'
    },
    diagnosis: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    treatment: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    medication: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of medications given'
    },
    veterinarian: {
      type: DataTypes.STRING(200),
      allowNull: true,
      comment: 'Veterinarian name or clinic'
    },
    cost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Treatment cost in ETB'
    },
    followUpDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    vaccinationType: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    vaccinationDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    nextVaccinationDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    dewormingDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    nextDewormingDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    breedingActivity: {
      type: DataTypes.ENUM('mating', 'pregnancy_check', 'delivery', 'artificial_insemination'),
      allowNull: true
    },
    pregnancyStatus: {
      type: DataTypes.ENUM('not_pregnant', 'pregnant', 'unknown'),
      allowNull: true
    },
    expectedDeliveryDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    productivity: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Productivity data (milk yield, egg count, etc.)'
    },
    feedIntake: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Daily feed intake in kg'
    },
    waterIntake: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Daily water intake in liters'
    },
    behavior: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Behavioral observations'
    },
    environmentalFactors: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Environmental factors affecting health'
    },
    aiAnalysis: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'AI analysis of health data'
    },
    recommendations: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Recommendations for care'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'LivestockHealth',
    timestamps: true,
    indexes: [
      {
        fields: ['livestockId']
      },
      {
        fields: ['recordDate']
      },
      {
        fields: ['healthStatus']
      },
      {
        fields: ['vaccinationDate']
      }
    ]
  });

  return LivestockHealth;
};
