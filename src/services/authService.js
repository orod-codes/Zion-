const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { User, Role, UserRole } = require('../models');
const config = require('../config');
const { sendEmail } = require('./emailService');
const { sendSMS } = require('./smsService');

class AuthService {
  /**
   * Generate JWT tokens
   */
  static generateTokens(user) {
    const payload = {
      userId: user.id,
      email: user.email,
      roles: user.Roles?.map(role => role.name) || []
    };

    const accessToken = jwt.sign(payload, config.jwt.secret, {
      expiresIn: config.jwt.expiresIn
    });

    const refreshToken = jwt.sign(
      { userId: user.id },
      config.jwt.secret,
      { expiresIn: config.jwt.refreshExpiresIn }
    );

    return { accessToken, refreshToken };
  }

  /**
   * Register a new user
   */
  static async register(userData) {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({
        where: {
          $or: [
            { email: userData.email },
            { phone: userData.phone }
          ]
        }
      });

      if (existingUser) {
        throw new Error('User with this email or phone already exists');
      }

      // Create user
      const user = await User.create(userData);

      // Assign default role (farmer)
      const farmerRole = await Role.findOne({ where: { name: 'farmer' } });
      if (farmerRole) {
        await UserRole.create({
          userId: user.id,
          roleId: farmerRole.id
        });
      }

      // Generate tokens
      const tokens = this.generateTokens(user);

      // Update user with refresh token
      await user.update({ refreshToken: tokens.refreshToken });

      // Send verification email/SMS
      await this.sendVerification(user);

      return {
        user: user.toJSON(),
        tokens,
        message: 'User registered successfully. Please verify your account.'
      };
    } catch (error) {
      throw new Error(`Registration failed: ${error.message}`);
    }
  }

  /**
   * Login user
   */
  static async login(email, password) {
    try {
      // Find user with roles
      const user = await User.findOne({
        where: { email },
        include: [{
          model: Role,
          through: { attributes: [] },
          where: { isActive: true }
        }]
      });

      if (!user) {
        throw new Error('Invalid email or password');
      }

      if (!user.isActive) {
        throw new Error('Account is deactivated');
      }

      // Check password
      if (!user.comparePassword(password)) {
        throw new Error('Invalid email or password');
      }

      // Update last login
      await user.update({ lastLogin: new Date() });

      // Generate tokens
      const tokens = this.generateTokens(user);

      // Update refresh token
      await user.update({ refreshToken: tokens.refreshToken });

      return {
        user: user.toJSON(),
        tokens,
        message: 'Login successful'
      };
    } catch (error) {
      throw new Error(`Login failed: ${error.message}`);
    }
  }

  /**
   * Refresh access token
   */
  static async refreshToken(refreshToken) {
    try {
      const decoded = jwt.verify(refreshToken, config.jwt.secret);
      
      const user = await User.findByPk(decoded.userId, {
        include: [{
          model: Role,
          through: { attributes: [] },
          where: { isActive: true }
        }]
      });

      if (!user || user.refreshToken !== refreshToken) {
        throw new Error('Invalid refresh token');
      }

      if (!user.isActive) {
        throw new Error('Account is deactivated');
      }

      // Generate new tokens
      const tokens = this.generateTokens(user);

      // Update refresh token
      await user.update({ refreshToken: tokens.refreshToken });

      return {
        user: user.toJSON(),
        tokens,
        message: 'Token refreshed successfully'
      };
    } catch (error) {
      throw new Error(`Token refresh failed: ${error.message}`);
    }
  }

  /**
   * Logout user
   */
  static async logout(userId) {
    try {
      await User.update(
        { refreshToken: null },
        { where: { id: userId } }
      );

      return { message: 'Logout successful' };
    } catch (error) {
      throw new Error(`Logout failed: ${error.message}`);
    }
  }

  /**
   * Send verification code
   */
  static async sendVerification(user) {
    try {
      const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
      
      // Store verification code (in production, use Redis or database)
      // For now, we'll use a simple approach
      await user.update({ 
        resetPasswordToken: verificationCode,
        resetPasswordExpires: new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
      });

      // Send SMS
      if (user.phone) {
        await sendSMS(user.phone, `Your FMS verification code is: ${verificationCode}`);
      }

      // Send Email
      if (user.email) {
        await sendEmail(user.email, 'Account Verification', {
          name: user.firstName,
          code: verificationCode
        }, 'verification');
      }

      return { message: 'Verification code sent successfully' };
    } catch (error) {
      throw new Error(`Failed to send verification: ${error.message}`);
    }
  }

  /**
   * Verify user account
   */
  static async verifyAccount(userId, verificationCode) {
    try {
      const user = await User.findByPk(userId);

      if (!user) {
        throw new Error('User not found');
      }

      if (user.isVerified) {
        throw new Error('Account already verified');
      }

      if (!user.resetPasswordToken || user.resetPasswordToken !== verificationCode) {
        throw new Error('Invalid verification code');
      }

      if (user.resetPasswordExpires < new Date()) {
        throw new Error('Verification code expired');
      }

      // Verify user
      await user.update({
        isVerified: true,
        resetPasswordToken: null,
        resetPasswordExpires: null
      });

      return { message: 'Account verified successfully' };
    } catch (error) {
      throw new Error(`Verification failed: ${error.message}`);
    }
  }

  /**
   * Request password reset
   */
  static async requestPasswordReset(email) {
    try {
      const user = await User.findOne({ where: { email } });

      if (!user) {
        // Don't reveal if email exists
        return { message: 'If the email exists, a reset link has been sent' };
      }

      const resetToken = jwt.sign(
        { userId: user.id, type: 'password_reset' },
        config.jwt.secret,
        { expiresIn: '1h' }
      );

      await user.update({
        resetPasswordToken: resetToken,
        resetPasswordExpires: new Date(Date.now() + 60 * 60 * 1000) // 1 hour
      });

      // Send reset email
      await sendEmail(email, 'Password Reset Request', {
        name: user.firstName,
        resetLink: `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`
      }, 'password-reset');

      return { message: 'Password reset link sent to your email' };
    } catch (error) {
      throw new Error(`Password reset request failed: ${error.message}`);
    }
  }

  /**
   * Reset password
   */
  static async resetPassword(token, newPassword) {
    try {
      const decoded = jwt.verify(token, config.jwt.secret);

      if (decoded.type !== 'password_reset') {
        throw new Error('Invalid reset token');
      }

      const user = await User.findByPk(decoded.userId);

      if (!user || user.resetPasswordToken !== token) {
        throw new Error('Invalid or expired reset token');
      }

      if (user.resetPasswordExpires < new Date()) {
        throw new Error('Reset token expired');
      }

      // Update password
      await user.update({
        password: newPassword,
        resetPasswordToken: null,
        resetPasswordExpires: null
      });

      return { message: 'Password reset successfully' };
    } catch (error) {
      throw new Error(`Password reset failed: ${error.message}`);
    }
  }

  /**
   * Change password
   */
  static async changePassword(userId, currentPassword, newPassword) {
    try {
      const user = await User.findByPk(userId);

      if (!user) {
        throw new Error('User not found');
      }

      if (!user.comparePassword(currentPassword)) {
        throw new Error('Current password is incorrect');
      }

      await user.update({ password: newPassword });

      return { message: 'Password changed successfully' };
    } catch (error) {
      throw new Error(`Password change failed: ${error.message}`);
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(userId, updateData) {
    try {
      const user = await User.findByPk(userId);

      if (!user) {
        throw new Error('User not found');
      }

      // Remove sensitive fields
      delete updateData.password;
      delete updateData.email; // Email change should be separate process
      delete updateData.isVerified;
      delete updateData.isActive;

      await user.update(updateData);

      return {
        user: user.toJSON(),
        message: 'Profile updated successfully'
      };
    } catch (error) {
      throw new Error(`Profile update failed: ${error.message}`);
    }
  }

  /**
   * Get user profile
   */
  static async getProfile(userId) {
    try {
      const user = await User.findByPk(userId, {
        include: [{
          model: Role,
          through: { attributes: [] },
          where: { isActive: true }
        }],
        attributes: { exclude: ['password', 'refreshToken', 'resetPasswordToken', 'resetPasswordExpires'] }
      });

      if (!user) {
        throw new Error('User not found');
      }

      return user.toJSON();
    } catch (error) {
      throw new Error(`Failed to get profile: ${error.message}`);
    }
  }
}

module.exports = AuthService;
