const Ticket = require('../models/Ticket');

class TicketController {
  async createTicket(req, res, next) {
    try {
      const { subject, description, priority, category, conversationId } = req.body;
      const userId = req.user.userId;

      if (!subject || !description) {
        return res.status(400).json({
          message: 'Subject and description are required'
        });
      }

      const ticket = new Ticket({
        userId,
        subject,
        description,
        priority: priority || 'medium',
        category,
        conversationId
      });

      await ticket.save();

      res.status(201).json({
        message: 'Ticket created successfully',
        ticket
      });
    } catch (error) {
      next(error);
    }
  }

  async getTicket(req, res, next) {
    try {
      const { ticketId } = req.params;
      const ticket = await Ticket.findById(ticketId)
        .populate('userId')
        .populate('assignedAgent');

      if (!ticket) {
        return res.status(404).json({
          message: 'Ticket not found'
        });
      }

      // Check if user has permission to view
      if (req.user.role === 'customer' && ticket.userId.toString() !== req.user.userId) {
        return res.status(403).json({
          message: 'Unauthorized to view this ticket'
        });
      }

      res.status(200).json({
        success: true,
        ticket
      });
    } catch (error) {
      next(error);
    }
  }

  async getUserTickets(req, res, next) {
    try {
      const userId = req.user.userId;
      const tickets = await Ticket.find({ userId }).sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        count: tickets.length,
        tickets
      });
    } catch (error) {
      next(error);
    }
  }

  async updateTicket(req, res, next) {
    try {
      const { ticketId } = req.params;
      const { status, priority, resolution } = req.body;

      const ticket = await Ticket.findByIdAndUpdate(
        ticketId,
        { status, priority, resolution, updatedAt: Date.now() },
        { new: true }
      );

      if (!ticket) {
        return res.status(404).json({
          message: 'Ticket not found'
        });
      }

      res.status(200).json({
        message: 'Ticket updated successfully',
        ticket
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllTickets(req, res, next) {
    try {
      // Admin only
      if (req.user.role !== 'admin') {
        return res.status(403).json({
          message: 'Only admins can view all tickets'
        });
      }

      const tickets = await Ticket.find()
        .populate('userId')
        .populate('assignedAgent')
        .sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        count: tickets.length,
        tickets
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TicketController();
