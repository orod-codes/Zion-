/**
 * Supervisor Service
 * Handles business logic for supervisor operations
 */

const { Supervisor, User, Farm, Product, Land, Transaction, Role, UserRole } = require('../models');
const { Op } = require('sequelize');
const bcrypt = require('bcryptjs');

class SupervisorService {
  /**
   * Create a new supervisor (only admins can do this)
   */
  async createSupervisor(adminId, supervisorData) {
    try {
      // Verify admin has permission to create supervisors
      const admin = await User.findByPk(adminId, {
        include: [{
          model: Role,
          as: 'roles',
          where: { name: 'admin' }
        }]
      });

      if (!admin) {
        throw new Error('Only admins can create supervisors');
      }

      // Create user account for supervisor
      const hashedPassword = await bcrypt.hash(supervisorData.password, 12);
      
      const user = await User.create({
        firstName: supervisorData.firstName,
        lastName: supervisorData.lastName,
        email: supervisorData.email,
        phone: supervisorData.phone,
        password: hashedPassword,
        isActive: true,
        isVerified: true
      });

      // Assign supervisor role
      const supervisorRole = await Role.findOne({ where: { name: 'supervisor' } });
      if (supervisorRole) {
        await UserRole.create({
          userId: user.id,
          roleId: supervisorRole.id
        });
      }

      // Create supervisor profile
      const supervisor = await Supervisor.create({
        userId: user.id,
        adminId: adminId,
        region: supervisorData.region,
        zone: supervisorData.zone,
        woreda: supervisorData.woreda,
        kebele: supervisorData.kebele,
        maxFarmers: supervisorData.maxFarmers || 50,
        notes: supervisorData.notes
      });

      return await this.getSupervisorById(supervisor.id);
    } catch (error) {
      throw new Error(`Failed to create supervisor: ${error.message}`);
    }
  }

  /**
   * Get supervisor by ID
   */
  async getSupervisorById(supervisorId) {
    try {
      const supervisor = await Supervisor.findByPk(supervisorId, {
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'firstName', 'lastName', 'email', 'phone', 'isActive']
          },
          {
            model: User,
            as: 'admin',
            attributes: ['id', 'firstName', 'lastName', 'email']
          },
          {
            model: Farm,
            as: 'managedFarms',
            attributes: ['id', 'name', 'size', 'sizeUnit', 'isActive']
          }
        ]
      });

      if (!supervisor) {
        throw new Error('Supervisor not found');
      }

      return supervisor;
    } catch (error) {
      throw new Error(`Failed to get supervisor: ${error.message}`);
    }
  }

  /**
   * Get all supervisors with pagination and filters
   */
  async getSupervisors(options = {}) {
    try {
      const {
        page = 1,
        limit = 20,
        region,
        zone,
        woreda,
        isActive,
        adminId
      } = options;

      const offset = (page - 1) * limit;
      const whereClause = {};

      if (region) whereClause.region = region;
      if (zone) whereClause.zone = zone;
      if (woreda) whereClause.woreda = woreda;
      if (isActive !== undefined) whereClause.isActive = isActive;
      if (adminId) whereClause.adminId = adminId;

      const supervisors = await Supervisor.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: User,
            as: 'user',
            attributes: ['id', 'firstName', 'lastName', 'email', 'phone', 'isActive']
          },
          {
            model: User,
            as: 'admin',
            attributes: ['id', 'firstName', 'lastName', 'email']
          }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']]
      });

      return {
        supervisors: supervisors.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(supervisors.count / limit),
          totalItems: supervisors.count,
          itemsPerPage: parseInt(limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get supervisors: ${error.message}`);
    }
  }

  /**
   * Update supervisor information
   */
  async updateSupervisor(supervisorId, updateData) {
    try {
      const supervisor = await Supervisor.findByPk(supervisorId, {
        include: [{ model: User, as: 'user' }]
      });

      if (!supervisor) {
        throw new Error('Supervisor not found');
      }

      // Update supervisor profile
      await supervisor.update({
        region: updateData.region || supervisor.region,
        zone: updateData.zone || supervisor.zone,
        woreda: updateData.woreda || supervisor.woreda,
        kebele: updateData.kebele || supervisor.kebele,
        maxFarmers: updateData.maxFarmers || supervisor.maxFarmers,
        notes: updateData.notes || supervisor.notes,
        isActive: updateData.isActive !== undefined ? updateData.isActive : supervisor.isActive
      });

      // Update user information if provided
      if (updateData.firstName || updateData.lastName || updateData.email || updateData.phone) {
        await supervisor.user.update({
          firstName: updateData.firstName || supervisor.user.firstName,
          lastName: updateData.lastName || supervisor.user.lastName,
          email: updateData.email || supervisor.user.email,
          phone: updateData.phone || supervisor.user.phone
        });
      }

      return await this.getSupervisorById(supervisorId);
    } catch (error) {
      throw new Error(`Failed to update supervisor: ${error.message}`);
    }
  }

  /**
   * Create farmer account (supervisors can create farmers)
   */
  async createFarmer(supervisorId, farmerData) {
    try {
      const supervisor = await Supervisor.findByPk(supervisorId);
      if (!supervisor) {
        throw new Error('Supervisor not found');
      }

      if (supervisor.currentFarmers >= supervisor.maxFarmers) {
        throw new Error('Maximum number of farmers reached for this supervisor');
      }

      // Create user account for farmer
      const hashedPassword = await bcrypt.hash(farmerData.password, 12);
      
      const user = await User.create({
        firstName: farmerData.firstName,
        lastName: farmerData.lastName,
        email: farmerData.email,
        phone: farmerData.phone,
        password: hashedPassword,
        isActive: true,
        isVerified: true
      });

      // Assign farmer role
      const farmerRole = await Role.findOne({ where: { name: 'farmer' } });
      if (farmerRole) {
        await UserRole.create({
          userId: user.id,
          roleId: farmerRole.id
        });
      }

      // Create farm for the farmer
      const farm = await Farm.create({
        name: farmerData.farmName || `${farmerData.firstName}'s Farm`,
        description: farmerData.farmDescription,
        size: farmerData.farmSize || 1,
        sizeUnit: farmerData.sizeUnit || 'hectare',
        soilType: farmerData.soilType || 'loamy',
        waterSource: farmerData.waterSource || 'rainfall',
        latitude: farmerData.latitude,
        longitude: farmerData.longitude,
        ownerId: user.id,
        kebeleId: farmerData.kebeleId,
        supervisorId: supervisorId
      });

      // Update supervisor's current farmers count
      await supervisor.update({
        currentFarmers: supervisor.currentFarmers + 1
      });

      return {
        user,
        farm
      };
    } catch (error) {
      throw new Error(`Failed to create farmer: ${error.message}`);
    }
  }

  /**
   * Get farmers managed by supervisor
   */
  async getManagedFarmers(supervisorId, options = {}) {
    try {
      const {
        page = 1,
        limit = 20,
        isActive
      } = options;

      const offset = (page - 1) * limit;
      const whereClause = { supervisorId };

      if (isActive !== undefined) whereClause.isActive = isActive;

      const farms = await Farm.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: User,
            as: 'owner',
            attributes: ['id', 'firstName', 'lastName', 'email', 'phone', 'isActive']
          }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']]
      });

      return {
        farmers: farms.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(farms.count / limit),
          totalItems: farms.count,
          itemsPerPage: parseInt(limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get managed farmers: ${error.message}`);
    }
  }

  /**
   * Create product listing
   */
  async createProduct(supervisorId, productData) {
    try {
      const supervisor = await Supervisor.findByPk(supervisorId);
      if (!supervisor) {
        throw new Error('Supervisor not found');
      }

      const product = await Product.create({
        ...productData,
        supervisorId: supervisorId
      });

      return await Product.findByPk(product.id, {
        include: [
          {
            model: Farm,
            as: 'farm',
            include: [{ model: User, as: 'owner', attributes: ['firstName', 'lastName'] }]
          },
          {
            model: Supervisor,
            as: 'supervisor',
            include: [{ model: User, as: 'user', attributes: ['firstName', 'lastName'] }]
          }
        ]
      });
    } catch (error) {
      throw new Error(`Failed to create product: ${error.message}`);
    }
  }

  /**
   * Update product listing
   */
  async updateProduct(productId, supervisorId, updateData) {
    try {
      const product = await Product.findOne({
        where: { id: productId, supervisorId: supervisorId }
      });

      if (!product) {
        throw new Error('Product not found or access denied');
      }

      await product.update(updateData);

      return await Product.findByPk(productId, {
        include: [
          {
            model: Farm,
            as: 'farm',
            include: [{ model: User, as: 'owner', attributes: ['firstName', 'lastName'] }]
          },
          {
            model: Supervisor,
            as: 'supervisor',
            include: [{ model: User, as: 'user', attributes: ['firstName', 'lastName'] }]
          }
        ]
      });
    } catch (error) {
      throw new Error(`Failed to update product: ${error.message}`);
    }
  }

  /**
   * Create land listing
   */
  async createLand(supervisorId, landData) {
    try {
      const supervisor = await Supervisor.findByPk(supervisorId);
      if (!supervisor) {
        throw new Error('Supervisor not found');
      }

      const land = await Land.create({
        ...landData,
        supervisorId: supervisorId
      });

      return await Land.findByPk(land.id, {
        include: [
          {
            model: Farm,
            as: 'farm',
            include: [{ model: User, as: 'owner', attributes: ['firstName', 'lastName'] }]
          },
          {
            model: Supervisor,
            as: 'supervisor',
            include: [{ model: User, as: 'user', attributes: ['firstName', 'lastName'] }]
          }
        ]
      });
    } catch (error) {
      throw new Error(`Failed to create land listing: ${error.message}`);
    }
  }

  /**
   * Update land listing
   */
  async updateLand(landId, supervisorId, updateData) {
    try {
      const land = await Land.findOne({
        where: { id: landId, supervisorId: supervisorId }
      });

      if (!land) {
        throw new Error('Land listing not found or access denied');
      }

      await land.update(updateData);

      return await Land.findByPk(landId, {
        include: [
          {
            model: Farm,
            as: 'farm',
            include: [{ model: User, as: 'owner', attributes: ['firstName', 'lastName'] }]
          },
          {
            model: Supervisor,
            as: 'supervisor',
            include: [{ model: User, as: 'user', attributes: ['firstName', 'lastName'] }]
          }
        ]
      });
    } catch (error) {
      throw new Error(`Failed to update land listing: ${error.message}`);
    }
  }

  /**
   * Get supervisor dashboard data
   */
  async getSupervisorDashboard(supervisorId) {
    try {
      const supervisor = await Supervisor.findByPk(supervisorId);
      if (!supervisor) {
        throw new Error('Supervisor not found');
      }

      // Get managed farms count
      const managedFarmsCount = await Farm.count({
        where: { supervisorId: supervisorId, isActive: true }
      });

      // Get active products count
      const activeProductsCount = await Product.count({
        where: { supervisorId: supervisorId, isActive: true, isAvailable: true }
      });

      // Get active land listings count
      const activeLandsCount = await Land.count({
        where: { supervisorId: supervisorId, isActive: true, isAvailable: true }
      });

      // Get recent transactions
      const recentTransactions = await Transaction.findAll({
        where: {
          [Op.or]: [
            { sellerId: { [Op.in]: await this.getManagedFarmerIds(supervisorId) } }
          ]
        },
        include: [
          {
            model: User,
            as: 'buyer',
            attributes: ['firstName', 'lastName']
          },
          {
            model: User,
            as: 'seller',
            attributes: ['firstName', 'lastName']
          },
          {
            model: Product,
            as: 'product',
            attributes: ['name', 'category']
          },
          {
            model: Land,
            as: 'land',
            attributes: ['title', 'landType']
          }
        ],
        limit: 10,
        order: [['createdAt', 'DESC']]
      });

      // Get monthly revenue
      const currentMonth = new Date();
      currentMonth.setDate(1);
      const monthlyRevenue = await Transaction.sum('amount', {
        where: {
          sellerId: { [Op.in]: await this.getManagedFarmerIds(supervisorId) },
          status: 'completed',
          createdAt: { [Op.gte]: currentMonth }
        }
      });

      return {
        supervisor: {
          id: supervisor.id,
          region: supervisor.region,
          zone: supervisor.zone,
          woreda: supervisor.woreda,
          maxFarmers: supervisor.maxFarmers,
          currentFarmers: supervisor.currentFarmers
        },
        stats: {
          managedFarms: managedFarmsCount,
          activeProducts: activeProductsCount,
          activeLands: activeLandsCount,
          monthlyRevenue: monthlyRevenue || 0
        },
        recentTransactions
      };
    } catch (error) {
      throw new Error(`Failed to get supervisor dashboard: ${error.message}`);
    }
  }

  /**
   * Get managed farmer IDs
   */
  async getManagedFarmerIds(supervisorId) {
    const farms = await Farm.findAll({
      where: { supervisorId: supervisorId },
      attributes: ['ownerId']
    });
    return farms.map(farm => farm.ownerId);
  }

  /**
   * Delete supervisor
   */
  async deleteSupervisor(supervisorId) {
    try {
      const supervisor = await Supervisor.findByPk(supervisorId, {
        include: [{ model: User, as: 'user' }]
      });

      if (!supervisor) {
        throw new Error('Supervisor not found');
      }

      // Check if supervisor has managed farms
      const managedFarmsCount = await Farm.count({
        where: { supervisorId: supervisorId }
      });

      if (managedFarmsCount > 0) {
        throw new Error('Cannot delete supervisor with managed farms. Please reassign farms first.');
      }

      // Delete supervisor profile
      await supervisor.destroy();

      // Deactivate user account
      await supervisor.user.update({ isActive: false });

      return { message: 'Supervisor deleted successfully' };
    } catch (error) {
      throw new Error(`Failed to delete supervisor: ${error.message}`);
    }
  }
}

module.exports = new SupervisorService();
