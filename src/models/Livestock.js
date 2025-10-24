module.exports = (sequelize, DataTypes) => {
  const Livestock = sequelize.define('Livestock', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    farmId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Farms',
        key: 'id'
      }
    },
    species: {
      type: DataTypes.ENUM(
        'cattle', 'sheep', 'goat', 'chicken', 'donkey', 'horse', 'mule', 
        'camel', 'pig', 'bee', 'fish', 'other'
      ),
      allowNull: false
    },
    breed: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    localBreedName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Local breed name in Amharic, Oromo, etc.'
    },
    gender: {
      type: DataTypes.ENUM('male', 'female'),
      allowNull: false
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Age in months'
    },
    weight: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Weight in kg'
    },
    color: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    identificationNumber: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: true,
      comment: 'Tag number, ear tag, etc.'
    },
    birthDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    acquisitionDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    acquisitionMethod: {
      type: DataTypes.ENUM('purchase', 'birth', 'gift', 'exchange', 'inheritance'),
      allowNull: false
    },
    acquisitionCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Acquisition cost in ETB'
    },
    purpose: {
      type: DataTypes.ENUM('meat', 'milk', 'eggs', 'breeding', 'draft', 'wool', 'honey', 'mixed'),
      allowNull: false
    },
    healthStatus: {
      type: DataTypes.ENUM('healthy', 'sick', 'injured', 'pregnant', 'lactating'),
      defaultValue: 'healthy',
      allowNull: false
    },
    vaccinationStatus: {
      type: DataTypes.ENUM('up_to_date', 'overdue', 'never_vaccinated'),
      defaultValue: 'never_vaccinated',
      allowNull: false
    },
    lastVaccinationDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    nextVaccinationDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    breedingStatus: {
      type: DataTypes.ENUM('not_ready', 'ready', 'pregnant', 'lactating', 'sterile'),
      defaultValue: 'not_ready',
      allowNull: false
    },
    lastBreedingDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    expectedDeliveryDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    productivity: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Productivity data (milk yield, egg production, etc.)'
    },
    feedRequirements: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Daily feed requirements'
    },
    housingType: {
      type: DataTypes.ENUM('open_field', 'shelter', 'barn', 'cage', 'hive', 'pond'),
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    aiRecommendations: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'AI-generated health and feeding recommendations'
    }
  }, {
    tableName: 'Livestock',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['farmId']
      },
      {
        fields: ['species']
      },
      {
        fields: ['gender']
      },
      {
        fields: ['healthStatus']
      },
      {
        fields: ['purpose']
      },
      {
        unique: true,
        fields: ['identificationNumber']
      }
    ]
  });

  return Livestock;
};
