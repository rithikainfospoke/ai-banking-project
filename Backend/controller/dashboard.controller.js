const Transaction = require('../models/Transaction');

exports.getDashboardData = async (req, res) => {

  try {

    const totalTransactions =
      await Transaction.countDocuments();

    const highRisk =
      await Transaction.countDocuments({
        riskStatus: 'High Risk'
      });

    const watch =
      await Transaction.countDocuments({
        riskStatus: 'Watch'
      });

    const normal =
      await Transaction.countDocuments({
        riskStatus: 'Normal'
      });

    const recentTransactions =
      await Transaction.find()
      .sort({ uploadedAt: -1 })
      .limit(5);

    res.status(200).json({

      success: true,

      dashboard: {

        totalTransactions,

        highRisk,

        watch,

        normal,

        recentTransactions

      }

    });

  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

};