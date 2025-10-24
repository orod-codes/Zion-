module.exports = (sequelize, DataTypes) => {
  const Farm = sequelize.define('Farm', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 200]
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    size: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    sizeUnit: {
      type: DataTypes.ENUM('hectare', 'acre', 'square_meter'),
      defaultValue: 'hectare',
      allowNull: false
    },
    soilType: {
      type: DataTypes.ENUM(
        'clay', 'sandy', 'loamy', 'silty', 'peaty', 'chalky', 'black_cotton', 'red_soil'
      ),
      allowNull: false
    },
    soilPh: {
      type: DataTypes.DECIMAL(3, 1),
      allowNull: true,
      validate: {
        min: 0,
        max: 14
      }
    },
    organicMatter: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Organic matter percentage'
    },
    waterSource: {
      type: DataTypes.ENUM('rainfall', 'irrigation', 'well', 'river', 'lake', 'mixed'),
      allowNull: false
    },
    irrigationType: {
      type: DataTypes.ENUM('drip', 'sprinkler', 'flood', 'furrow', 'none'),
      allowNull: true
    },
    latitude: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true,
      validate: {
        min: -90,
        max: 90
      }
    },
    longitude: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true,
      validate: {
        min: -180,
        max: 180
      }
    },
    altitude: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Altitude in meters above sea level'
    },
    ownerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    kebeleId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Kebeles',
        key: 'id'
      }
    },
    supervisorId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Supervisors',
        key: 'id'
      },
      comment: 'Supervisor managing this farm'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    registrationDate: {
      type: DataTypes.DATEONLY,
      defaultValue: DataTypes.NOW
    },
    certificationStatus: {
      type: DataTypes.ENUM('none', 'organic', 'fair_trade', 'rainforest_alliance'),
      defaultValue: 'none'
    },
    certificationNumber: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    certificationExpiry: {
      type: DataTypes.DATEONLY,
      allowNull: true
    }
  }, {
    tableName: 'Farms',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['ownerId']
      },
      {
        fields: ['kebeleId']
      },
      {
        fields: ['soilType']
      },
      {
        fields: ['isActive']
      },
      {
        fields: ['latitude', 'longitude']
      }
    ]
  });

  return Farm;
};
