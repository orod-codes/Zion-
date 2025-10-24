module.exports = (sequelize, DataTypes) => {
  const Woreda = sequelize.define('Woreda', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    zoneId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Zones',
        key: 'id'
      }
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    nameAmharic: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    nameOromo: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    code: {
      type: DataTypes.STRING(10),
      allowNull: false
    },
    capital: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    area: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Area in square kilometers'
    },
    population: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'Woredas',
    timestamps: true,
    indexes: [
      {
        fields: ['zoneId']
      },
      {
        fields: ['code']
      },
      {
        fields: ['isActive']
      }
    ]
  });

  return Woreda;
};
