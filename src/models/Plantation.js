module.exports = (sequelize, DataTypes) => {
  const Plantation = sequelize.define('Plantation', {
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
    plantationType: {
      type: DataTypes.ENUM('agroforestry', 'forest', 'orchard', 'woodlot', 'windbreak', 'riparian'),
      allowNull: false
    },
    area: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      comment: 'Area in hectares'
    },
    soilType: {
      type: DataTypes.ENUM('clay', 'sandy', 'loamy', 'silty', 'rocky', 'mixed'),
      allowNull: true
    },
    soilPh: {
      type: DataTypes.DECIMAL(4, 2),
      allowNull: true,
      comment: 'Soil pH level'
    },
    elevation: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: true,
      comment: 'Elevation in meters above sea level'
    },
    slope: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Slope percentage'
    },
    aspect: {
      type: DataTypes.ENUM('north', 'south', 'east', 'west', 'northeast', 'northwest', 'southeast', 'southwest'),
      allowNull: true,
      comment: 'Slope aspect'
    },
    establishmentDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    expectedMaturityDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    irrigationSystem: {
      type: DataTypes.ENUM('none', 'drip', 'sprinkler', 'flood', 'manual'),
      defaultValue: 'none'
    },
    waterSource: {
      type: DataTypes.ENUM('rain', 'borehole', 'river', 'well', 'municipal'),
      allowNull: true
    },
    fertilizerApplication: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    lastFertilizerDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    pestControl: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    lastPestControlDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('planning', 'establishing', 'growing', 'mature', 'harvesting', 'replanting'),
      defaultValue: 'establishing'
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
    tableName: 'Plantations',
    timestamps: true,
    indexes: [
      {
        fields: ['farmId']
      },
      {
        fields: ['plantationType']
      },
      {
        fields: ['status']
      },
      {
        fields: ['establishmentDate']
      }
    ]
  });

  return Plantation;
};
