const { sequelize } = require('../config/sequelize');
const { DataTypes } = require('sequelize');

// Import all models
const User = require('./User')(sequelize, DataTypes);
const Role = require('./Role')(sequelize, DataTypes);
const UserRole = require('./UserRole')(sequelize, DataTypes);
const Farm = require('./Farm')(sequelize, DataTypes);
const Crop = require('./Crop')(sequelize, DataTypes);
const CropCycle = require('./CropCycle')(sequelize, DataTypes);
const Livestock = require('./Livestock')(sequelize, DataTypes);
const LivestockHealth = require('./LivestockHealth')(sequelize, DataTypes);
const WeatherData = require('./WeatherData')(sequelize, DataTypes);
const MarketPrice = require('./MarketPrice')(sequelize, DataTypes);
const ProductListing = require('./ProductListing')(sequelize, DataTypes);
const Transaction = require('./Transaction')(sequelize, DataTypes);
const Subsidy = require('./Subsidy')(sequelize, DataTypes);
const Notification = require('./Notification')(sequelize, DataTypes);
const Cooperative = require('./Cooperative')(sequelize, DataTypes);
const Region = require('./Region')(sequelize, DataTypes);
const Zone = require('./Zone')(sequelize, DataTypes);
const Woreda = require('./Woreda')(sequelize, DataTypes);
const Kebele = require('./Kebele')(sequelize, DataTypes);

// Import new sector models
const Pond = require('./Pond')(sequelize, DataTypes);
const FishStock = require('./FishStock')(sequelize, DataTypes);
const WaterQuality = require('./WaterQuality')(sequelize, DataTypes);
const FeedingLog = require('./FeedingLog')(sequelize, DataTypes);
const Plantation = require('./Plantation')(sequelize, DataTypes);
const Tree = require('./Tree')(sequelize, DataTypes);
const ForestProduct = require('./ForestProduct')(sequelize, DataTypes);
const EnvironmentalAlert = require('./EnvironmentalAlert')(sequelize, DataTypes);
const ProcessingFacility = require('./ProcessingFacility')(sequelize, DataTypes);
const RawMaterial = require('./RawMaterial')(sequelize, DataTypes);
const ProductionBatch = require('./ProductionBatch')(sequelize, DataTypes);
const QualityCheck = require('./QualityCheck')(sequelize, DataTypes);
const AIInsight = require('./AIInsight')(sequelize, DataTypes);

// Import new role-based models
const Supervisor = require('./Supervisor')(sequelize, DataTypes);
const Product = require('./Product')(sequelize, DataTypes);
const Land = require('./Land')(sequelize, DataTypes);
const Order = require('./Order')(sequelize, DataTypes);
const OrderItem = require('./OrderItem')(sequelize, DataTypes);
const LandInquiry = require('./LandInquiry')(sequelize, DataTypes);
const PaymentLog = require('./PaymentLog')(sequelize, DataTypes);

// Define associations
const defineAssociations = () => {
  // User associations
  User.belongsToMany(Role, { through: UserRole, foreignKey: 'userId' });
  Role.belongsToMany(User, { through: UserRole, foreignKey: 'roleId' });
  
  User.hasMany(Farm, { foreignKey: 'ownerId', as: 'farms' });
  User.hasMany(Transaction, { foreignKey: 'userId', as: 'transactions' });
  User.hasMany(Subsidy, { foreignKey: 'applicantId', as: 'subsidies' });
  User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });
  User.belongsTo(Cooperative, { foreignKey: 'cooperativeId', as: 'cooperative' });
  User.belongsTo(Kebele, { foreignKey: 'kebeleId', as: 'kebele' });
  
  // Farm associations
  Farm.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });
  Farm.belongsTo(Kebele, { foreignKey: 'kebeleId', as: 'kebele' });
  Farm.hasMany(CropCycle, { foreignKey: 'farmId', as: 'cropCycles' });
  Farm.hasMany(Livestock, { foreignKey: 'farmId', as: 'livestock' });
  Farm.hasMany(Subsidy, { foreignKey: 'farmId', as: 'subsidies' });
  
  // Crop associations
  Crop.hasMany(CropCycle, { foreignKey: 'cropId', as: 'cropCycles' });
  
  // CropCycle associations
  CropCycle.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  CropCycle.belongsTo(Crop, { foreignKey: 'cropId', as: 'crop' });
  
  // Livestock associations
  Livestock.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  Livestock.hasMany(LivestockHealth, { foreignKey: 'livestockId', as: 'healthRecords' });
  
  // LivestockHealth associations
  LivestockHealth.belongsTo(Livestock, { foreignKey: 'livestockId', as: 'livestock' });
  
  // WeatherData associations
  WeatherData.belongsTo(Region, { foreignKey: 'regionId', as: 'region' });
  
  // MarketPrice associations
  MarketPrice.belongsTo(Region, { foreignKey: 'regionId', as: 'region' });
  MarketPrice.belongsTo(Crop, { foreignKey: 'cropId', as: 'crop' });
  
  // ProductListing associations
  ProductListing.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });
  ProductListing.belongsTo(Crop, { foreignKey: 'cropId', as: 'crop' });
  ProductListing.belongsTo(Region, { foreignKey: 'regionId', as: 'region' });
  
  // Transaction associations
  Transaction.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  Transaction.belongsTo(ProductListing, { foreignKey: 'productListingId', as: 'productListing' });
  
  // Subsidy associations
  Subsidy.belongsTo(User, { foreignKey: 'applicantId', as: 'applicant' });
  Subsidy.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  
  // Notification associations
  Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  
  // Cooperative associations
  Cooperative.hasMany(User, { foreignKey: 'cooperativeId', as: 'members' });
  Cooperative.belongsTo(Region, { foreignKey: 'regionId', as: 'region' });
  
  // Geographic associations
  Region.hasMany(Zone, { foreignKey: 'regionId', as: 'zones' });
  Region.hasMany(WeatherData, { foreignKey: 'regionId', as: 'weatherData' });
  Region.hasMany(MarketPrice, { foreignKey: 'regionId', as: 'marketPrices' });
  Region.hasMany(ProductListing, { foreignKey: 'regionId', as: 'productListings' });
  Region.hasMany(Cooperative, { foreignKey: 'regionId', as: 'cooperatives' });
  
  Zone.belongsTo(Region, { foreignKey: 'regionId', as: 'region' });
  Zone.hasMany(Woreda, { foreignKey: 'zoneId', as: 'woredas' });
  
  Woreda.belongsTo(Zone, { foreignKey: 'zoneId', as: 'zone' });
  Woreda.hasMany(Kebele, { foreignKey: 'woredaId', as: 'kebeles' });
  
  Kebele.belongsTo(Woreda, { foreignKey: 'woredaId', as: 'woreda' });
  Kebele.hasMany(User, { foreignKey: 'kebeleId', as: 'users' });
  Kebele.hasMany(Farm, { foreignKey: 'kebeleId', as: 'farms' });

  // Fisheries associations
  Farm.hasMany(Pond, { foreignKey: 'farmId', as: 'ponds' });
  Pond.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  Pond.hasMany(FishStock, { foreignKey: 'pondId', as: 'fishStocks' });
  Pond.hasMany(WaterQuality, { foreignKey: 'pondId', as: 'waterQuality' });
  Pond.hasMany(FeedingLog, { foreignKey: 'pondId', as: 'feedingLogs' });
  
  FishStock.belongsTo(Pond, { foreignKey: 'pondId', as: 'pond' });
  FishStock.hasMany(FeedingLog, { foreignKey: 'fishStockId', as: 'feedingLogs' });
  
  WaterQuality.belongsTo(Pond, { foreignKey: 'pondId', as: 'pond' });
  FeedingLog.belongsTo(Pond, { foreignKey: 'pondId', as: 'pond' });
  FeedingLog.belongsTo(FishStock, { foreignKey: 'fishStockId', as: 'fishStock' });

  // Forestry associations
  Farm.hasMany(Plantation, { foreignKey: 'farmId', as: 'plantations' });
  Plantation.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  Plantation.hasMany(Tree, { foreignKey: 'plantationId', as: 'trees' });
  Plantation.hasMany(ForestProduct, { foreignKey: 'plantationId', as: 'forestProducts' });
  Plantation.hasMany(EnvironmentalAlert, { foreignKey: 'plantationId', as: 'environmentalAlerts' });
  
  Tree.belongsTo(Plantation, { foreignKey: 'plantationId', as: 'plantation' });
  Tree.hasMany(ForestProduct, { foreignKey: 'treeId', as: 'forestProducts' });
  
  ForestProduct.belongsTo(Plantation, { foreignKey: 'plantationId', as: 'plantation' });
  ForestProduct.belongsTo(Tree, { foreignKey: 'treeId', as: 'tree' });
  
  EnvironmentalAlert.belongsTo(Plantation, { foreignKey: 'plantationId', as: 'plantation' });
  EnvironmentalAlert.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });

  // Agro-Processing associations
  Farm.hasMany(ProcessingFacility, { foreignKey: 'farmId', as: 'processingFacilities' });
  ProcessingFacility.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  ProcessingFacility.hasMany(RawMaterial, { foreignKey: 'processingFacilityId', as: 'rawMaterials' });
  ProcessingFacility.hasMany(ProductionBatch, { foreignKey: 'processingFacilityId', as: 'productionBatches' });
  
  RawMaterial.belongsTo(ProcessingFacility, { foreignKey: 'processingFacilityId', as: 'processingFacility' });
  
  ProductionBatch.belongsTo(ProcessingFacility, { foreignKey: 'processingFacilityId', as: 'processingFacility' });
  ProductionBatch.hasMany(QualityCheck, { foreignKey: 'productionBatchId', as: 'qualityChecks' });
  
  QualityCheck.belongsTo(ProductionBatch, { foreignKey: 'productionBatchId', as: 'productionBatch' });

  // AI Insights associations
  Farm.hasMany(AIInsight, { foreignKey: 'farmId', as: 'aiInsights' });
  AIInsight.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });

  // New role-based associations
  // Supervisor associations
  User.hasMany(Supervisor, { foreignKey: 'userId', as: 'supervisorProfile' });
  User.hasMany(Supervisor, { foreignKey: 'adminId', as: 'createdSupervisors' });
  Supervisor.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  Supervisor.belongsTo(User, { foreignKey: 'adminId', as: 'admin' });
  Supervisor.hasMany(Farm, { foreignKey: 'supervisorId', as: 'managedFarms' });
  Supervisor.hasMany(Product, { foreignKey: 'supervisorId', as: 'managedProducts' });
  Supervisor.hasMany(Land, { foreignKey: 'supervisorId', as: 'managedLands' });

  // Product associations
  Farm.hasMany(Product, { foreignKey: 'farmId', as: 'products' });
  Product.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  Product.belongsTo(Supervisor, { foreignKey: 'supervisorId', as: 'supervisor' });
  Product.hasMany(Transaction, { foreignKey: 'productId', as: 'transactions' });
  Product.hasMany(OrderItem, { foreignKey: 'productId', as: 'orderItems' });

  // Land associations
  Farm.hasMany(Land, { foreignKey: 'farmId', as: 'lands' });
  Land.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  Land.belongsTo(Supervisor, { foreignKey: 'supervisorId', as: 'supervisor' });
  Land.hasMany(Transaction, { foreignKey: 'landId', as: 'transactions' });
  Land.hasMany(LandInquiry, { foreignKey: 'landId', as: 'inquiries' });

  // Order associations
  User.hasMany(Order, { foreignKey: 'buyerId', as: 'orders' });
  Order.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });
  Order.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' });

  // OrderItem associations
  OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });
  OrderItem.belongsTo(Product, { foreignKey: 'productId', as: 'product' });

  // LandInquiry associations
  LandInquiry.belongsTo(Land, { foreignKey: 'landId', as: 'land' });
  LandInquiry.belongsTo(User, { foreignKey: 'inquirerId', as: 'inquirer' });

  // PaymentLog associations
  PaymentLog.belongsTo(Transaction, { foreignKey: 'transactionId', as: 'transaction' });

  // Update existing Transaction associations
  Transaction.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });
  Transaction.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });
  Transaction.belongsTo(Farm, { foreignKey: 'farmId', as: 'farm' });
  Transaction.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
  Transaction.belongsTo(Land, { foreignKey: 'landId', as: 'land' });
  Transaction.hasMany(PaymentLog, { foreignKey: 'transactionId', as: 'paymentLogs' });
};

// Initialize associations
defineAssociations();

const models = {
  sequelize,
  User,
  Role,
  UserRole,
  Farm,
  Crop,
  CropCycle,
  Livestock,
  LivestockHealth,
  WeatherData,
  MarketPrice,
  ProductListing,
  Transaction,
  Subsidy,
  Notification,
  Cooperative,
  Region,
  Zone,
  Woreda,
  Kebele,
  // New sector models
  Pond,
  FishStock,
  WaterQuality,
  FeedingLog,
  Plantation,
  Tree,
  ForestProduct,
  EnvironmentalAlert,
  ProcessingFacility,
  RawMaterial,
  ProductionBatch,
  QualityCheck,
  AIInsight,
  // New role-based models
  Supervisor,
  Product,
  Land,
  Order,
  OrderItem,
  LandInquiry,
  PaymentLog
};

module.exports = models;
