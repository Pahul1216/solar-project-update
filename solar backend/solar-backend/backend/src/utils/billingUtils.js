// Calculate credit balances from transaction history
const calculateCreditBalance = (transactions, orgId) => {
  let balance = 0;

  transactions.forEach(transaction => {
    if (transaction.senderOrganization.toString() === orgId.toString()) {
      // Outgoing transaction (debit)
      if (transaction.type === 'share') {
        balance -= transaction.amount;
      } else if (transaction.type === 'redeem') {
        balance -= transaction.amount;
      }
    } else if (transaction.receiverOrganization && 
               transaction.receiverOrganization.toString() === orgId.toString()) {
      // Incoming transaction (credit)
      if (transaction.type === 'earn') {
        balance += transaction.amount;
      } else if (transaction.type === 'share') {
        balance += transaction.amount;
      }
    }
  });

  return balance;
};

// Validate credit transfer requests
const validateTransfer = async (senderOrgId, receiverOrgId, amount) => {
  // Check if amount is valid
  if (!amount || amount <= 0) {
    return {
      isValid: false,
      message: 'Transfer amount must be greater than zero'
    };
  }

  // Check if sender and receiver are different
  if (senderOrgId.toString() === receiverOrgId.toString()) {
    return {
      isValid: false,
      message: 'Cannot transfer credits to the same organization'
    };
  }

  // Get sender's current balance
  const senderTransactions = await CreditTransaction.find({
    $or: [
      { senderOrganization: senderOrgId },
      { receiverOrganization: senderOrgId }
    ]
  });

  const senderBalance = calculateCreditBalance(senderTransactions, senderOrgId);

  // Check if sender has sufficient balance
  if (senderBalance < amount) {
    return {
      isValid: false,
      message: 'Insufficient credit balance for transfer'
    };
  }

  return {
    isValid: true,
    message: 'Transfer valid'
  };
};

// Format transaction data for display
const formatTransactionData = (transaction, orgId) => {
  const isSender = transaction.senderOrganization.toString() === orgId.toString();
  
  let transactionType = transaction.type;
  let amount = transaction.amount;
  
  // Adjust display for outgoing transactions
  if (isSender && (transaction.type === 'share' || transaction.type === 'redeem')) {
    amount = -amount;
  }
  
  return {
    id: transaction._id,
    type: transactionType,
    amount: parseFloat(amount.toFixed(2)),
    description: transaction.description,
    timestamp: transaction.timestamp,
    counterparty: isSender ? transaction.receiverOrganization : transaction.senderOrganization
  };
};

// Generate billing records
const generateBillingRecord = (transaction) => {
  return {
    id: transaction._id,
    date: transaction.timestamp,
    type: transaction.type,
    amount: transaction.amount,
    description: transaction.description,
    status: 'completed'
  };
};

module.exports = {
  calculateCreditBalance,
  validateTransfer,
  formatTransactionData,
  generateBillingRecord
};