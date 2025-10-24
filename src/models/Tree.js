module.exports = (sequelize, DataTypes) => {
  const Tree = sequelize.define('Tree', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    plantationId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Plantations',
        key: 'id'
      }
    },
    species: {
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
    scientificName: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    treeType: {
      type: DataTypes.ENUM('timber', 'fruit', 'nut', 'medicinal', 'ornamental', 'fuel', 'fodder', 'mixed'),
      allowNull: false
    },
    plantingDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    ageInYears: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Age in years'
    },
    height: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Height in meters'
    },
    diameter: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Diameter at breast height (DBH) in cm'
    },
    canopySpread: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Canopy spread in meters'
    },
    trunkCircumference: {
      type: DataTypes.DECIMAL(6, 2),
      allowNull: true,
      comment: 'Trunk circumference in cm'
    },
    expectedMaturityAge: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Expected maturity age in years'
    },
    expectedLifespan: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Expected lifespan in years'
    },
    growthRate: {
      type: DataTypes.ENUM('slow', 'moderate', 'fast', 'very_fast'),
      allowNull: true
    },
    healthStatus: {
      type: DataTypes.ENUM('excellent', 'good', 'fair', 'poor', 'dead'),
      defaultValue: 'good'
    },
    lastPruningDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    lastFertilizerDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    lastPestControlDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    floweringSeason: {
      type: DataTypes.ENUM('jan', 'feb', 'mar', 'apr', 'may', 'jun', 
                          'jul', 'aug', 'sep', 'oct', 'nov', 'dec', 'year_round'),
      allowNull: true
    },
    fruitingSeason: {
      type: DataTypes.ENUM('jan', 'feb', 'mar', 'apr', 'may', 'jun', 
                          'jul', 'aug', 'sep', 'oct', 'nov', 'dec', 'year_round'),
      allowNull: true
    },
    carbonSequestration: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Carbon sequestration in kg CO2/year'
    },
    economicValue: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Estimated economic value in ETB'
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
    tableName: 'Trees',
    timestamps: true,
    indexes: [
      {
        fields: ['plantationId']
      },
      {
        fields: ['species']
      },
      {
        fields: ['treeType']
      },
      {
        fields: ['healthStatus']
      },
      {
        fields: ['plantingDate']
      }
    ]
  });

  return Tree;
};
