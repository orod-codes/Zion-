/**
 * LandInquiry Model
 * Represents inquiries about land listings
 */

module.exports = (sequelize, DataTypes) => {
  const LandInquiry = sequelize.define('LandInquiry', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    landId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Lands',
        key: 'id'
      },
      comment: 'Land being inquired about'
    },
    inquirerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      },
      comment: 'User making the inquiry'
    },
    inquiryType: {
      type: DataTypes.ENUM('rental', 'purchase', 'investment', 'partnership', 'general'),
      allowNull: false,
      comment: 'Type of inquiry'
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
      comment: 'Inquiry message'
    },
    proposedAmount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true,
      comment: 'Proposed amount for rental/purchase'
    },
    proposedDuration: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Proposed duration in months (for rentals)'
    },
    contactPreference: {
      type: DataTypes.ENUM('phone', 'email', 'sms', 'whatsapp'),
      allowNull: false,
      defaultValue: 'phone',
      comment: 'Preferred contact method'
    },
    status: {
      type: DataTypes.ENUM('pending', 'responded', 'negotiating', 'accepted', 'rejected', 'expired'),
      allowNull: false,
      defaultValue: 'pending',
      comment: 'Inquiry status'
    },
    response: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Response to the inquiry'
    },
    responseDate: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Date when response was sent'
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      comment: 'Whether inquiry is active'
    }
  }, {
    tableName: 'LandInquiries',
    timestamps: true,
    indexes: [
      {
        fields: ['landId']
      },
      {
        fields: ['inquirerId']
      },
      {
        fields: ['inquiryType']
      },
      {
        fields: ['status']
      },
      {
        fields: ['createdAt']
      }
    ]
  });

  LandInquiry.associate = (models) => {
    // LandInquiry belongs to Land
    LandInquiry.belongsTo(models.Land, {
      foreignKey: 'landId',
      as: 'land',
      onDelete: 'CASCADE'
    });

    // LandInquiry belongs to User (inquirer)
    LandInquiry.belongsTo(models.User, {
      foreignKey: 'inquirerId',
      as: 'inquirer',
      onDelete: 'CASCADE'
    });
  };

  return LandInquiry;
};
