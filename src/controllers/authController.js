const authService = require('../services/authService');

class AuthController {
  async register(req, res, next) {
    try {
      const { email, username, password, fullName, role } = req.body;

      // Validation
      if (!email || !username || !password || !fullName) {
        return res.status(400).json({
          message: 'Email, username, password, and fullName are required'
        });
      }

      const result = await authService.registerUser({
        email,
        username,
        password,
        fullName,
        role
      });

      res.status(201).json({
        message: 'User registered successfully',
        user: result
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          message: 'Email and password are required'
        });
      }

      const result = await authService.loginUser(email, password);

      res.status(200).json({
        message: 'Login successful',
        user: result
      });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  }

  async verifyToken(req, res, next) {
    try {
      const token = req.headers.authorization?.split(' ')[1];

      if (!token) {
        return res.status(400).json({
          message: 'Token is required'
        });
      }

      const decoded = await authService.verifyToken(token);

      res.status(200).json({
        message: 'Token is valid',
        user: decoded
      });
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  }
}

module.exports = new AuthController();
