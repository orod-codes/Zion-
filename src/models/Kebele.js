module.exports = (sequelize, DataTypes) => {
  const Kebele = sequelize.define('Kebele', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    woredaId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Woredas',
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
    altitude: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Average altitude in meters'
    },
    soilType: {
      type: DataTypes.ENUM(
        'clay', 'sandy', 'loamy', 'silty', 'peaty', 'chalky', 'black_cotton', 'red_soil'
      ),
      allowNull: true
    },
    waterAvailability: {
      type: DataTypes.ENUM('abundant', 'sufficient', 'limited', 'scarce'),
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'Kebeles',
    timestamps: true,
    indexes: [
      {
        fields: ['woredaId']
      },
      {
        fields: ['code']
      },
      {
        fields: ['isActive']
      }
    ]
  });

  return Kebele;
};
