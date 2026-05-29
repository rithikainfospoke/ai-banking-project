const Transaction = require('../models/Transaction');

exports.uploadTransaction = async (req, res) => {

  try {

    const {

      transactionId,
      customerName,
      accountNumber,
      amount,
      transactionType

    } = req.body;

    let riskStatus = 'Normal';

    let suspiciousReason = '';

    let recommendation = '';

    let aiSummary = '';

    // AI/RULE LOGIC

    if (amount > 100000) {

      riskStatus = 'High Risk';

      suspiciousReason =
        'High value transaction detected';

      recommendation =
        'Escalate';

      aiSummary =
        'Transaction amount exceeds safe threshold and requires immediate review.';
    }

    else if (amount > 50000) {

      riskStatus = 'Watch';

      suspiciousReason =
        'Moderately high transaction amount';

      recommendation =
        'Monitor';

      aiSummary =
        'Transaction appears unusual based on customer behavior.';
    }

    const transaction =
      new Transaction({

        transactionId,
        customerName,
        accountNumber,
        amount,
        transactionType,

        riskStatus,
        suspiciousReason,
        recommendation,
        aiSummary,

        fileUrl: req.file?.path

      });

    await transaction.save();

    res.status(201).json({

      success: true,

      message:
        'Transaction uploaded successfully',

      transaction

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

};

exports.getAllTransactions = async (req, res) => {

  try {

    const transactions =
      await Transaction.find()
      .sort({ uploadedAt: -1 });

    res.status(200).json({

      success: true,

      transactions

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

};