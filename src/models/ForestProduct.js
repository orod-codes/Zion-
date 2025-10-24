module.exports = (sequelize, DataTypes) => {
  const ForestProduct = sequelize.define('ForestProduct', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    treeId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Trees',
        key: 'id'
      }
    },
    plantationId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Plantations',
        key: 'id'
      }
    },
    productType: {
      type: DataTypes.ENUM('timber', 'firewood', 'charcoal', 'fruits', 'nuts', 'seeds', 'leaves', 'bark', 'resin', 'honey', 'mushrooms', 'medicinal'),
      allowNull: false
    },
    productName: {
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
    harvestDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 3),
      allowNull: false,
      comment: 'Quantity harvested'
    },
    unit: {
      type: DataTypes.ENUM('kg', 'tons', 'pieces', 'bundles', 'cubic_meters', 'liters', 'bags'),
      allowNull: false
    },
    quality: {
      type: DataTypes.ENUM('premium', 'good', 'fair', 'poor'),
      allowNull: true
    },
    grade: {
      type: DataTypes.STRING(50),
      allowNull: true,
      comment: 'Product grade classification'
    },
    moistureContent: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Moisture content percentage'
    },
    processingMethod: {
      type: DataTypes.ENUM('raw', 'dried', 'processed', 'refined', 'packaged'),
      allowNull: true
    },
    storageMethod: {
      type: DataTypes.ENUM('fresh', 'dried', 'frozen', 'canned', 'preserved'),
      allowNull: true
    },
    shelfLife: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Shelf life in days'
    },
    marketPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Market price per unit in ETB'
    },
    totalValue: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Total value in ETB'
    },
    destination: {
      type: DataTypes.ENUM('local_market', 'export', 'processing', 'consumption', 'storage'),
      allowNull: true
    },
    buyer: {
      type: DataTypes.STRING(200),
      allowNull: true,
      comment: 'Buyer information'
    },
    certification: {
      type: DataTypes.ENUM('organic', 'sustainable', 'fsc', 'none'),
      defaultValue: 'none'
    },
    carbonFootprint: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Carbon footprint in kg CO2'
    },
    sustainabilityScore: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Sustainability score (0-100)'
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
    tableName: 'ForestProducts',
    timestamps: true,
    indexes: [
      {
        fields: ['treeId']
      },
      {
        fields: ['plantationId']
      },
      {
        fields: ['productType']
      },
      {
        fields: ['harvestDate']
      },
      {
        fields: ['quality']
      }
    ]
  });

  return ForestProduct;
};
