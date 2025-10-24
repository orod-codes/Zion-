module.exports = (sequelize, DataTypes) => {
  const ProcessingFacility = sequelize.define('ProcessingFacility', {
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
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100]
      }
    },
    facilityType: {
      type: DataTypes.ENUM('mill', 'dairy', 'meat_processing', 'grain_processing', 'oil_extraction', 'juice_processing', 'packaging', 'storage', 'mixed'),
      allowNull: false
    },
    capacity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Processing capacity per day'
    },
    capacityUnit: {
      type: DataTypes.ENUM('kg', 'tons', 'liters', 'pieces', 'bags'),
      allowNull: true
    },
    establishmentDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    licenseNumber: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    licenseExpiryDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    certification: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of certifications (ISO, HACCP, etc.)'
    },
    equipment: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'List of processing equipment'
    },
    energySource: {
      type: DataTypes.ENUM('electricity', 'solar', 'biogas', 'diesel', 'mixed'),
      allowNull: true
    },
    waterSource: {
      type: DataTypes.ENUM('municipal', 'borehole', 'river', 'well', 'rain'),
      allowNull: true
    },
    wasteManagement: {
      type: DataTypes.ENUM('composting', 'biogas', 'recycling', 'disposal', 'treatment'),
      allowNull: true
    },
    qualityControl: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    qualityStandards: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Quality standards followed'
    },
    operatingHours: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Operating hours per day'
    },
    workforce: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Number of employees'
    },
    status: {
      type: DataTypes.ENUM('operational', 'maintenance', 'upgrading', 'inactive'),
      defaultValue: 'operational'
    },
    lastInspectionDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    nextInspectionDate: {
      type: DataTypes.DATE,
      allowNull: true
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
    tableName: 'ProcessingFacilities',
    timestamps: true,
    indexes: [
      {
        fields: ['farmId']
      },
      {
        fields: ['facilityType']
      },
      {
        fields: ['status']
      },
      {
        fields: ['establishmentDate']
      }
    ]
  });

  return ProcessingFacility;
};
