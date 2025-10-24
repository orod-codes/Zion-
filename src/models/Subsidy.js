module.exports = (sequelize, DataTypes) => {
  const Subsidy = sequelize.define('Subsidy', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    applicantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    farmId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'Farms',
        key: 'id'
      }
    },
    subsidyType: {
      type: DataTypes.ENUM(
        'fertilizer', 'seed', 'irrigation', 'equipment', 'livestock', 
        'training', 'insurance', 'credit', 'other'
      ),
      allowNull: false
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    requestedAmount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      validate: {
        min: 0
      },
      comment: 'Requested amount in ETB'
    },
    approvedAmount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      validate: {
        min: 0
      },
      comment: 'Approved amount in ETB'
    },
    disbursedAmount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      validate: {
        min: 0
      },
      comment: 'Disbursed amount in ETB'
    },
    status: {
      type: DataTypes.ENUM(
        'draft', 'submitted', 'under_review', 'approved', 'rejected', 
        'disbursed', 'completed', 'cancelled'
      ),
      defaultValue: 'draft',
      allowNull: false
    },
    applicationDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    reviewDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    approvalDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    disbursementDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    completionDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    reviewerId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    approverId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
    rejectionReason: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    requirements: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Application requirements checklist'
    },
    documents: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of uploaded document URLs'
    },
    eligibilityScore: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'AI-generated eligibility score (0-100)'
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
      defaultValue: 'medium',
      allowNull: false
    },
    season: {
      type: DataTypes.ENUM('belg', 'meher', 'year_round'),
      allowNull: true
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    expectedImpact: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Expected impact on farm productivity'
    },
    actualImpact: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Actual impact after implementation'
    },
    followUpDate: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    tableName: 'Subsidies',
    timestamps: true,
    paranoid: true,
    indexes: [
      {
        fields: ['applicantId']
      },
      {
        fields: ['farmId']
      },
      {
        fields: ['subsidyType']
      },
      {
        fields: ['status']
      },
      {
        fields: ['applicationDate']
      },
      {
        fields: ['priority']
      },
      {
        fields: ['season', 'year']
      }
    ]
  });

  return Subsidy;
};
