module.exports = (sequelize, DataTypes) => {
  const Cooperative = sequelize.define('Cooperative', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    regionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Regions',
        key: 'id'
      }
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    nameAmharic: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    nameOromo: {
      type: DataTypes.STRING(200),
      allowNull: true
    },
    registrationNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    type: {
      type: DataTypes.ENUM(
        'agricultural', 'livestock', 'marketing', 'credit', 'consumer', 'multi_purpose'
      ),
      allowNull: false
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: true,
      validate: {
        isEmail: true
      }
    },
    website: {
      type: DataTypes.STRING(255),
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
    establishedDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    registrationDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    totalMembers: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      validate: {
        min: 0
      }
    },
    totalCapital: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
      comment: 'Total capital in ETB'
    },
    annualTurnover: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true,
      comment: 'Annual turnover in ETB'
    },
    mainActivities: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of main activities'
    },
    services: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of services provided'
    },
    leadership: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Leadership structure and contact info'
    },
    bankAccount: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Bank account information'
    },
    certification: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Certifications and accreditations'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    verifiedBy: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    verifiedAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    performanceMetrics: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Performance metrics and KPIs'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'Cooperatives',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['regionId']
      },
      {
        unique: true,
        fields: ['registrationNumber']
      },
      {
        fields: ['type']
      },
      {
        fields: ['isActive']
      },
      {
        fields: ['isVerified']
      }
    ]
  });

  return Cooperative;
};
