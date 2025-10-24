module.exports = (sequelize, DataTypes) => {
  const RawMaterial = sequelize.define('RawMaterial', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    processingFacilityId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'ProcessingFacilities',
        key: 'id'
      }
    },
    materialType: {
      type: DataTypes.ENUM('crop', 'livestock', 'fish', 'forest_product', 'dairy', 'grain', 'fruit', 'vegetable', 'spice', 'other'),
      allowNull: false
    },
    materialName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100]
      }
    },
    localName: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Local name in Amharic, Oromo, etc.'
    },
    source: {
      type: DataTypes.ENUM('own_farm', 'local_supplier', 'imported', 'cooperative', 'market'),
      allowNull: false
    },
    supplierName: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    supplierContact: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    purchaseDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 3),
      allowNull: false,
      comment: 'Quantity purchased'
    },
    unit: {
      type: DataTypes.ENUM('kg', 'tons', 'liters', 'pieces', 'bags', 'crates'),
      allowNull: false
    },
    unitPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Price per unit in ETB'
    },
    totalCost: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Total cost in ETB'
    },
    quality: {
      type: DataTypes.ENUM('premium', 'good', 'fair', 'poor'),
      allowNull: true
    },
    moistureContent: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Moisture content percentage'
    },
    proteinContent: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Protein content percentage'
    },
    fatContent: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Fat content percentage'
    },
    fiberContent: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Fiber content percentage'
    },
    shelfLife: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Shelf life in days'
    },
    storageCondition: {
      type: DataTypes.ENUM('room_temperature', 'refrigerated', 'frozen', 'dried', 'vacuum_sealed'),
      allowNull: true
    },
    storageLocation: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    batchNumber: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    certification: {
      type: DataTypes.ENUM('organic', 'conventional', 'gmo_free', 'halal', 'kosher', 'none'),
      defaultValue: 'conventional'
    },
    contaminationCheck: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    contaminationResults: {
      type: DataTypes.TEXT,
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
    tableName: 'RawMaterials',
    timestamps: true,
    indexes: [
      {
        fields: ['processingFacilityId']
      },
      {
        fields: ['materialType']
      },
      {
        fields: ['source']
      },
      {
        fields: ['purchaseDate']
      },
      {
        fields: ['quality']
      }
    ]
  });

  return RawMaterial;
};
