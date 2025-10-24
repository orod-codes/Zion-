module.exports = (sequelize, DataTypes) => {
  const Pond = sequelize.define('Pond', {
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
    pondType: {
      type: DataTypes.ENUM('earthen', 'concrete', 'plastic', 'cage', 'tank'),
      allowNull: false,
      comment: 'Type of pond structure'
    },
    dimensions: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Length, width, depth in meters'
    },
    volume: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Volume in cubic meters'
    },
    waterSource: {
      type: DataTypes.ENUM('natural', 'borehole', 'river', 'rain', 'municipal'),
      allowNull: false
    },
    aerationSystem: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    filtrationSystem: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    constructionDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    lastMaintenanceDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    nextMaintenanceDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('active', 'maintenance', 'inactive', 'renovation'),
      defaultValue: 'active'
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
    tableName: 'Ponds',
    timestamps: true,
    indexes: [
      {
        fields: ['farmId']
      },
      {
        fields: ['pondType']
      },
      {
        fields: ['status']
      }
    ]
  });

  return Pond;
};
