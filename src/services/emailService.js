const nodemailer = require('nodemailer');
const config = require('../config');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: config.email.smtp.host,
      port: config.email.smtp.port,
      secure: config.email.smtp.port === 465,
      auth: {
        user: config.email.smtp.user,
        pass: config.email.smtp.pass
      }
    });
  }

  /**
   * Send email
   */
  async sendEmail(to, subject, templateData, templateName = 'default') {
    try {
      const html = this.getEmailTemplate(templateName, templateData);
      
      const mailOptions = {
        from: `"FMS Ethiopia" <${config.email.smtp.user}>`,
        to,
        subject,
        html
      };

      const result = await this.transporter.sendMail(mailOptions);
      return result;
    } catch (error) {
      throw new Error(`Email sending failed: ${error.message}`);
    }
  }

  /**
   * Get email template
   */
  getEmailTemplate(templateName, data) {
    const templates = {
      verification: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Account Verification</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2c5530; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .code { font-size: 24px; font-weight: bold; color: #2c5530; text-align: center; padding: 20px; background: white; border-radius: 5px; }
            .footer { text-align: center; padding: 20px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>FMS Ethiopia</h1>
              <h2>Account Verification</h2>
            </div>
            <div class="content">
              <p>Hello ${data.name},</p>
              <p>Welcome to the Farming Management System (FMS) for Ethiopia!</p>
              <p>Please use the following verification code to activate your account:</p>
              <div class="code">${data.code}</div>
              <p>This code will expire in 10 minutes.</p>
              <p>If you didn't create an account with FMS, please ignore this email.</p>
            </div>
            <div class="footer">
              <p>© 2024 FMS Ethiopia. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      
      passwordReset: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Password Reset</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2c5530; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .button { display: inline-block; padding: 12px 24px; background: #2c5530; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; padding: 20px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>FMS Ethiopia</h1>
              <h2>Password Reset Request</h2>
            </div>
            <div class="content">
              <p>Hello ${data.name},</p>
              <p>You have requested to reset your password for your FMS account.</p>
              <p>Click the button below to reset your password:</p>
              <a href="${data.resetLink}" class="button">Reset Password</a>
              <p>This link will expire in 1 hour.</p>
              <p>If you didn't request a password reset, please ignore this email.</p>
            </div>
            <div class="footer">
              <p>© 2024 FMS Ethiopia. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      
      welcome: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Welcome to FMS</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2c5530; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .feature { margin: 15px 0; padding: 15px; background: white; border-radius: 5px; }
            .footer { text-align: center; padding: 20px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>FMS Ethiopia</h1>
              <h2>Welcome to the Farming Management System!</h2>
            </div>
            <div class="content">
              <p>Hello ${data.name},</p>
              <p>Welcome to FMS Ethiopia! Your account has been successfully verified.</p>
              <p>With FMS, you can:</p>
              <div class="feature">
                <strong>📊 Manage Your Farm:</strong> Track crops, livestock, and farm activities
              </div>
              <div class="feature">
                <strong>🌤️ Weather Monitoring:</strong> Get real-time weather updates and alerts
              </div>
              <div class="feature">
                <strong>💰 Financial Tracking:</strong> Monitor expenses, income, and profitability
              </div>
              <div class="feature">
                <strong>🛒 Market Access:</strong> Connect with buyers and track market prices
              </div>
              <div class="feature">
                <strong>🤖 AI Insights:</strong> Get personalized recommendations for your farm
              </div>
              <p>Start exploring the platform and make the most of your farming journey!</p>
            </div>
            <div class="footer">
              <p>© 2024 FMS Ethiopia. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      
      default: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>FMS Notification</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #2c5530; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .footer { text-align: center; padding: 20px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>FMS Ethiopia</h1>
            </div>
            <div class="content">
              <p>Hello ${data.name || 'User'},</p>
              <p>${data.message || 'You have a new notification from FMS.'}</p>
            </div>
            <div class="footer">
              <p>© 2024 FMS Ethiopia. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    return templates[templateName] || templates.default;
  }
}

// Create singleton instance
const emailService = new EmailService();

// Export functions for backward compatibility
const sendEmail = (to, subject, templateData, templateName) => {
  return emailService.sendEmail(to, subject, templateData, templateName);
};

module.exports = {
  EmailService,
  sendEmail
};
