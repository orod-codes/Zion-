module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100]
      }
    },
    lastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100]
      }
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true
      }
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        len: [6, 255]
      }
    },
    dateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    gender: {
      type: DataTypes.ENUM('male', 'female', 'other'),
      allowNull: true
    },
    language: {
      type: DataTypes.ENUM('amharic', 'oromo', 'somali', 'english'),
      defaultValue: 'amharic',
      allowNull: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    isVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    lastLogin: {
      type: DataTypes.DATE,
      allowNull: true
    },
    profileImage: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    cooperativeId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Cooperatives',
        key: 'id'
      }
    },
    kebeleId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Kebeles',
        key: 'id'
      }
    },
    refreshToken: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    resetPasswordToken: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    resetPasswordExpires: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: 'Users',
    timestamps: true,
    paranoid: true, // Soft delete
    indexes: [
      {
        unique: true,
        fields: ['email']
      },
      {
        unique: true,
        fields: ['phone']
      },
      {
        fields: ['cooperativeId']
      },
      {
        fields: ['kebeleId']
      },
      {
        fields: ['isActive']
      }
    ],
    hooks: {
      beforeCreate: (user) => {
        // Hash password before creating user
        if (user.password) {
          const bcrypt = require('bcryptjs');
          user.password = bcrypt.hashSync(user.password, 12);
        }
      },
      beforeUpdate: (user) => {
        // Hash password before updating if it's changed
        if (user.changed('password')) {
          const bcrypt = require('bcryptjs');
          user.password = bcrypt.hashSync(user.password, 12);
        }
      }
    }
  });

  // Instance methods
  User.prototype.comparePassword = function(candidatePassword) {
    const bcrypt = require('bcryptjs');
    return bcrypt.compareSync(candidatePassword, this.password);
  };

  User.prototype.toJSON = function() {
    const values = Object.assign({}, this.get());
    delete values.password;
    delete values.refreshToken;
    delete values.resetPasswordToken;
    delete values.resetPasswordExpires;
    return values;
  };

  return User;
};
