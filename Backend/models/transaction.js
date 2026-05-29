const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({

  transactionId: {
    type: String
  },

  customerName: {
    type: String
  },

  accountNumber: {
    type: String
  },

  amount: {
    type: Number
  },

  transactionType: {
    type: String
  },

  riskStatus: {
    type: String,
    enum: ['Normal', 'Watch', 'High Risk'],
    default: 'Normal'
  },

  aiSummary: {
    type: String
  },

  suspiciousReason: {
    type: String
  },

  recommendation: {
    type: String
  },

  fileUrl: {
    type: String
  },

  uploadedAt: {
    type: Date,
    default: Date.now
  }

});

module.exports =
  mongoose.model(
    'Transaction',
    transactionSchema
  );