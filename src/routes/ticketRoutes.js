const express = require('express');
const ticketController = require('../controllers/ticketController');
const authenticateToken = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Create ticket
router.post('/tickets', ticketController.createTicket);

// Get user's tickets
router.get('/tickets', ticketController.getUserTickets);

// Get specific ticket
router.get('/tickets/:ticketId', ticketController.getTicket);

// Update ticket (agent/admin)
router.patch('/tickets/:ticketId', authorize('agent', 'admin'), ticketController.updateTicket);

// Get all tickets (admin only)
router.get('/admin/tickets', authorize('admin'), ticketController.getAllTickets);

module.exports = router;
