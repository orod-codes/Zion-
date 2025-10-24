module.exports = (sequelize, DataTypes) => {
  const QualityCheck = sequelize.define('QualityCheck', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    productionBatchId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'ProductionBatches',
        key: 'id'
      }
    },
    checkDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    checkType: {
      type: DataTypes.ENUM('raw_material', 'in_process', 'finished_product', 'packaging', 'storage', 'shelf_life'),
      allowNull: false
    },
    checkedBy: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Name of person who performed the check'
    },
    checkMethod: {
      type: DataTypes.ENUM('visual', 'chemical', 'microbiological', 'physical', 'sensory', 'instrumental'),
      allowNull: true
    },
    parameters: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Quality parameters checked'
    },
    results: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Test results and measurements'
    },
    standards: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Quality standards used for comparison'
    },
    compliance: {
      type: DataTypes.ENUM('compliant', 'non_compliant', 'marginal', 'pending'),
      allowNull: true
    },
    overallGrade: {
      type: DataTypes.ENUM('excellent', 'good', 'fair', 'poor', 'reject'),
      allowNull: true
    },
    defects: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'List of defects found'
    },
    correctiveActions: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Corrective actions taken'
    },
    retestRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    retestDate: {
      type: DataTypes.DATE,
      allowNull: true
    },
    certificateNumber: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    labReference: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Laboratory reference number'
    },
    cost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Cost of quality check in ETB'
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
    tableName: 'QualityChecks',
    timestamps: true,
    indexes: [
      {
        fields: ['productionBatchId']
      },
      {
        fields: ['checkType']
      },
      {
        fields: ['checkDate']
      },
      {
        fields: ['compliance']
      },
      {
        fields: ['overallGrade']
      }
    ]
  });

  return QualityCheck;
};
