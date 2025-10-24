/**
 * Supervisor Model
 * Represents supervisors who manage farmers and their content
 */

module.exports = (sequelize, DataTypes) => {
  const Supervisor = sequelize.define('Supervisor', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      },
      comment: 'Reference to User table'
    },
    adminId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      },
      comment: 'Admin who created this supervisor'
    },
    region: {
      type: DataTypes.STRING(100),
      allowNull: false,
      comment: 'Geographic region of responsibility'
    },
    zone: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Zone within the region'
    },
    woreda: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Woreda (district) of responsibility'
    },
    kebele: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Kebele (sub-district) of responsibility'
    },
    maxFarmers: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 50,
      comment: 'Maximum number of farmers this supervisor can manage'
    },
    currentFarmers: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      comment: 'Current number of farmers being managed'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      comment: 'Whether the supervisor is active'
    },
    lastActivity: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Last activity timestamp'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Additional notes about the supervisor'
    }
  }, {
    tableName: 'Supervisors',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['userId']
      },
      {
        fields: ['adminId']
      },
      {
        fields: ['region', 'zone', 'woreda']
      },
      {
        fields: ['isActive']
      }
    ]
  });

  Supervisor.associate = (models) => {
    // Supervisor belongs to User (the supervisor's user account)
    Supervisor.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'user',
      onDelete: 'CASCADE'
    });

    // Supervisor belongs to User (the admin who created them)
    Supervisor.belongsTo(models.User, {
      foreignKey: 'adminId',
      as: 'admin',
      onDelete: 'CASCADE'
    });

    // Supervisor has many Farmers
    Supervisor.hasMany(models.Farm, {
      foreignKey: 'supervisorId',
      as: 'managedFarms',
      onDelete: 'SET NULL'
    });

    // Supervisor has many Products (through managed farms)
    Supervisor.hasMany(models.Product, {
      foreignKey: 'supervisorId',
      as: 'managedProducts',
      onDelete: 'SET NULL'
    });

    // Supervisor has many Land Listings (through managed farms)
    Supervisor.hasMany(models.Land, {
      foreignKey: 'supervisorId',
      as: 'managedLands',
      onDelete: 'SET NULL'
    });
  };

  return Supervisor;
};
