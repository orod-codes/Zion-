const AuthService = require('../services/authService');
const { validate, schemas } = require('../middleware/validation');

class AuthController {
  /**
   * Register a new user
   */
  static async register(req, res) {
    try {
      const result = await AuthService.register(req.body);
      
      res.status(201).json({
        success: true,
        data: result,
        message: 'User registered successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'REGISTRATION_FAILED'
      });
    }
  }

  /**
   * Login user
   */
  static async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login(email, password);
      
      res.json({
        success: true,
        data: result,
        message: 'Login successful'
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
        code: 'LOGIN_FAILED'
      });
    }
  }

  /**
   * Refresh access token
   */
  static async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;
      
      if (!refreshToken) {
        return res.status(400).json({
          success: false,
          message: 'Refresh token is required',
          code: 'REFRESH_TOKEN_REQUIRED'
        });
      }

      const result = await AuthService.refreshToken(refreshToken);
      
      res.json({
        success: true,
        data: result,
        message: 'Token refreshed successfully'
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
        code: 'TOKEN_REFRESH_FAILED'
      });
    }
  }

  /**
   * Logout user
   */
  static async logout(req, res) {
    try {
      const result = await AuthService.logout(req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'Logout successful'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
        code: 'LOGOUT_FAILED'
      });
    }
  }

  /**
   * Send verification code
   */
  static async sendVerification(req, res) {
    try {
      const { userId } = req.params;
      const user = await AuthService.getProfile(userId);
      
      const result = await AuthService.sendVerification(user);
      
      res.json({
        success: true,
        data: result,
        message: 'Verification code sent successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'VERIFICATION_SEND_FAILED'
      });
    }
  }

  /**
   * Verify user account
   */
  static async verifyAccount(req, res) {
    try {
      const { userId } = req.params;
      const { verificationCode } = req.body;
      
      const result = await AuthService.verifyAccount(userId, verificationCode);
      
      res.json({
        success: true,
        data: result,
        message: 'Account verified successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'VERIFICATION_FAILED'
      });
    }
  }

  /**
   * Request password reset
   */
  static async requestPasswordReset(req, res) {
    try {
      const { email } = req.body;
      const result = await AuthService.requestPasswordReset(email);
      
      res.json({
        success: true,
        data: result,
        message: 'Password reset request processed'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'PASSWORD_RESET_REQUEST_FAILED'
      });
    }
  }

  /**
   * Reset password
   */
  static async resetPassword(req, res) {
    try {
      const { token, newPassword } = req.body;
      const result = await AuthService.resetPassword(token, newPassword);
      
      res.json({
        success: true,
        data: result,
        message: 'Password reset successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'PASSWORD_RESET_FAILED'
      });
    }
  }

  /**
   * Change password
   */
  static async changePassword(req, res) {
    try {
      const { currentPassword, newPassword } = req.body;
      const result = await AuthService.changePassword(
        req.user.id,
        currentPassword,
        newPassword
      );
      
      res.json({
        success: true,
        data: result,
        message: 'Password changed successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'PASSWORD_CHANGE_FAILED'
      });
    }
  }

  /**
   * Get user profile
   */
  static async getProfile(req, res) {
    try {
      const result = await AuthService.getProfile(req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'Profile retrieved successfully'
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
        code: 'PROFILE_NOT_FOUND'
      });
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(req, res) {
    try {
      const result = await AuthService.updateProfile(req.user.id, req.body);
      
      res.json({
        success: true,
        data: result,
        message: 'Profile updated successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'PROFILE_UPDATE_FAILED'
      });
    }
  }

  /**
   * Get current user info
   */
  static async getMe(req, res) {
    try {
      res.json({
        success: true,
        data: {
          user: req.user,
          roles: req.userRoles
        },
        message: 'User info retrieved successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to get user info',
        code: 'GET_USER_INFO_FAILED'
      });
    }
  }
}

module.exports = AuthController;
