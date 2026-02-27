const INTENTS = {
  GREETING: 'greeting',
  BILLING_INQUIRY: 'billing_inquiry',
  TECHNICAL_SUPPORT: 'technical_support',
  PRODUCT_INFORMATION: 'product_information',
  COMPLAINT: 'complaint',
  REFUND_REQUEST: 'refund_request',
  GENERAL_QUESTION: 'general_question',
  ESCALATION_REQUIRED: 'escalation_required'
};

const ROLES = {
  CUSTOMER: 'customer',
  AGENT: 'agent',
  ADMIN: 'admin'
};

const TICKET_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  RESOLVED: 'resolved',
  CLOSED: 'closed'
};

const TICKET_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
};

const CONVERSATION_STATUS = {
  ACTIVE: 'active',
  CLOSED: 'closed',
  ESCALATED: 'escalated'
};

const SENTIMENT = {
  POSITIVE: 'positive',
  NEUTRAL: 'neutral',
  NEGATIVE: 'negative'
};

module.exports = {
  INTENTS,
  ROLES,
  TICKET_STATUS,
  TICKET_PRIORITY,
  CONVERSATION_STATUS,
  SENTIMENT
};
