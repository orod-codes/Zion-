module.exports = (sequelize, DataTypes) => {
  const Notification = sequelize.define('Notification', {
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
      }
    },
    type: {
      type: DataTypes.ENUM(
        'weather_alert', 'pest_alert', 'disease_alert', 'market_price', 
        'subsidy_update', 'payment_confirmation', 'harvest_reminder',
        'vaccination_reminder', 'irrigation_reminder', 'general', 'system'
      ),
      allowNull: false
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
      defaultValue: 'medium',
      allowNull: false
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    messageAmharic: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    messageOromo: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    messageSomali: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    data: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Additional data related to the notification'
    },
    channel: {
      type: DataTypes.ENUM('sms', 'email', 'push', 'ussd', 'in_app'),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('pending', 'sent', 'delivered', 'failed', 'read'),
      defaultValue: 'pending',
      allowNull: false
    },
    scheduledAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'When to send the notification'
    },
    sentAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    deliveredAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    readAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    failureReason: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    retryCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    maxRetries: {
      type: DataTypes.INTEGER,
      defaultValue: 3
    },
    externalId: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'External service message ID'
    },
    cost: {
      type: DataTypes.DECIMAL(8, 4),
      allowNull: true,
      comment: 'Cost of sending notification in ETB'
    },
    language: {
      type: DataTypes.ENUM('amharic', 'oromo', 'somali', 'english'),
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'Notifications',
    timestamps: true,
    indexes: [
      {
        fields: ['userId']
      },
      {
        fields: ['type']
      },
      {
        fields: ['status']
      },
      {
        fields: ['channel']
      },
      {
        fields: ['scheduledAt']
      },
      {
        fields: ['priority']
      },
      {
        fields: ['isActive']
      }
    ]
  });

  return Notification;
};
