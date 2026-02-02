const Organization = require('../models/Organization');
const CreditTransaction = require('../models/CreditTransaction');
const { calculateCreditBalance, validateTransfer, formatTransactionData } = require('../utils/billingUtils');

// @desc    Get current credit balance
// @route   GET /api/credits/balance
// @access  Private
const getCreditBalance = async (req, res) => {
  try {
    const orgId = req.user.organization;

    // Get credit transactions for the organization
    const transactions = await CreditTransaction.find({
      $or: [
        { senderOrganization: orgId },
        { receiverOrganization: orgId }
      ]
    }).sort({ timestamp: -1 }).limit(10);

    // Calculate current credit balance
    const balance = calculateCreditBalance(transactions, orgId);

    // Format recent transactions
    const recentTransactions = transactions.map(transaction => 
      formatTransactionData(transaction, orgId)
    );

    res.json({
      balance: parseFloat(balance.toFixed(2)),
      recentTransactions
    });
  } catch (error) {
    console.error('Get credit balance error:', error);
    res.status(500).json({ message: 'Server error while fetching credit balance' });
  }
};

// @desc    Get credit transaction history
// @route   GET /api/credits/history
// @access  Private
const getCreditHistory = async (req, res) => {
  try {
    const orgId = req.user.organization;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const type = req.query.type; // earn, share, redeem

    // Build query
    const query = {
      $or: [
        { senderOrganization: orgId },
        { receiverOrganization: orgId }
      ]
    };

    if (type) {
      query.type = type;
    }

    // Get paginated transactions
    const transactions = await CreditTransaction.find(query)
      .sort({ timestamp: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    // Get total count for pagination
    const total = await CreditTransaction.countDocuments(query);

    // Format transactions
    const formattedTransactions = transactions.map(transaction => 
      formatTransactionData(transaction, orgId)
    );

    res.json({
      transactions: formattedTransactions,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get credit history error:', error);
    res.status(500).json({ message: 'Server error while fetching credit history' });
  }
};

// @desc    Transfer credits to another organization
// @route   POST /api/credits/transfer
// @access  Private
const transferCredits = async (req, res) => {
  try {
    const senderOrgId = req.user.organization;
    const { receiverOrgId, amount, description } = req.body;

    // Validate transfer request
    const validation = await validateTransfer(senderOrgId, receiverOrgId, amount);
    if (!validation.isValid) {
      return res.status(400).json({ message: validation.message });
    }

    // Get organization names for transaction records
    const senderOrg = await Organization.findById(senderOrgId);
    const receiverOrg = await Organization.findById(receiverOrgId);

    // Create credit transaction records
    const senderTransaction = new CreditTransaction({
      senderOrganization: senderOrgId,
      receiverOrganization: receiverOrgId,
      amount: amount,
      type: 'share',
      description: description || `Transfer to ${receiverOrg ? receiverOrg.name : 'Unknown Org'}`
    });

    const receiverTransaction = new CreditTransaction({
      senderOrganization: senderOrgId,
      receiverOrganization: receiverOrgId,
      amount: amount,
      type: 'earn',
      description: description || `Transfer from ${senderOrg ? senderOrg.name : 'Unknown Org'}`
    });

    // Save both transactions
    await senderTransaction.save();
    await receiverTransaction.save();

    res.status(201).json({
      message: 'Transfer successful',
      transaction: formatTransactionData(senderTransaction, senderOrgId)
    });
  } catch (error) {
    console.error('Transfer credits error:', error);
    res.status(500).json({ message: 'Server error while processing transfer' });
  }
};

// @desc    Get billing history
// @route   GET /api/billing/history
// @access  Private
const getBillingHistory = async (req, res) => {
  try {
    const orgId = req.user.organization;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    // For now, we'll use credit transactions as billing history
    // In a real system, this would integrate with actual billing records
    const transactions = await CreditTransaction.find({
      $or: [
        { senderOrganization: orgId },
        { receiverOrganization: orgId }
      ]
    })
    .sort({ timestamp: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

    // Get total count for pagination
    const total = await CreditTransaction.countDocuments({
      $or: [
        { senderOrganization: orgId },
        { receiverOrganization: orgId }
      ]
    });

    // Format transactions as billing records
    const billingRecords = transactions.map(transaction => ({
      id: transaction._id,
      date: transaction.timestamp,
      type: transaction.type,
      amount: transaction.amount,
      description: transaction.description,
      status: 'completed' // All transactions are completed in this model
    }));

    res.json({
      billingRecords,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get billing history error:', error);
    res.status(500).json({ message: 'Server error while fetching billing history' });
  }
};

module.exports = {
  getCreditBalance,
  getCreditHistory,
  transferCredits,
  getBillingHistory
};