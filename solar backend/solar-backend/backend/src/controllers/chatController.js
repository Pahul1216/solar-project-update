const rateLimit = require('express-rate-limit');
const ChatMessage = require('../models/ChatMessage');
const ChatConversation = require('../models/ChatConversation');
const logger = require('../utils/logger');

// GPT4All is optional - only load if available
let gpt4all;
try {
  gpt4all = require('gpt4all');
} catch (error) {
  logger.warn('GPT4All not available - using mock responses only');
}

// Rate limiting for chat endpoints
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 30, // limit each IP to 30 requests per windowMs
  message: {
    error: "Too many chat requests from this IP, please try again later."
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Initialize GPT4All model (do this once at startup)
let gptModel;

// Initialize GPT4All model asynchronously
const initializeGPT4All = async () => {
  if (!gpt4all) {
    logger.info('GPT4All not installed - chatbot will use rule-based responses');
    return;
  }

  try {
    const path = require('path');
    const fs = require('fs');
    const modelPath = path.join(__dirname, '../../models/ggml-gpt4all-j-v1.3-groovy.bin');
    
    // Check if model file exists
    if (!fs.existsSync(modelPath)) {
      logger.warn('GPT4All model file not found. Download from: https://gpt4all.io/models/');
      logger.warn('Place model file in: solar-backend/backend/models/');
      logger.info('Using rule-based responses instead');
      return;
    }

    const { Model } = gpt4all;
    gptModel = new Model(modelPath);
    await gptModel.init();
    logger.info('GPT4All model initialized successfully');
  } catch (error) {
    logger.error('Failed to initialize GPT4All model:', error.message);
    logger.info('Falling back to rule-based responses');
  }
};

// Call initialization when server starts
initializeGPT4All();

// Generate response using GPT4All
const generateGPT4AllResponse = async (message, userId, context = {}) => {
  try {
    // If model is not initialized, fall back to mock responses
    if (!gptModel) {
      return await generateMockResponse(message, userId, context);
    }
    
    // Create a prompt with domain-specific context
    const prompt = `You are a solar energy monitoring expert assistant for the PowerTrack platform. 
    User context: Role=${context.userRole || 'unknown'}, Name=${context.userName || 'user'}
    The user is asking about: "${message}"
    Provide a helpful response about solar panels, energy generation, maintenance, monitoring, website navigation, or troubleshooting.
    Keep your response concise and informative.`;
    
    // Generate response using GPT4All
    const response = await gptModel.generate(prompt, {
      temp: 0.7,
      max_tokens: 200,
      top_k: 40,
      top_p: 0.95
    });
    
    return response;
  } catch (error) {
    logger.error('Error generating GPT4All response:', error.message);
    // Fallback to mock response if GPT4All fails
    return await generateMockResponse(message, userId, context);
  }
};

// Enhanced response generator with real data access and comprehensive website knowledge
const generateMockResponse = async (message, userId, context = {}) => {
  const User = require('../models/User');
  const SolarPanel = require('../models/SolarPanel');
  const EnergyReading = require('../models/EnergyReading');
  const Alert = require('../models/Alert');
  const CreditTransaction = require('../models/CreditTransaction');
  
  try {
    // Get user and their organization
    const user = await User.findById(userId).populate('organization');
    const orgId = user.organization?._id;
    
    const lowerMessage = message.toLowerCase();
    
    // Get real data for personalized responses
    if (lowerMessage.includes('panel') || lowerMessage.includes('solar')) {
      if (orgId) {
        const panels = await SolarPanel.find({ organization: orgId });
        const totalCapacity = panels.reduce((sum, panel) => sum + panel.capacity, 0);
        const panelCount = panels.length;
        
        if (panelCount > 0) {
          return `You have ${panelCount} solar panel${panelCount > 1 ? 's' : ''} with a total capacity of ${totalCapacity} kW. Your panels are monitored 24/7 for optimal performance, tracking voltage, current, temperature, and irradiance.`;
        }
      }
      return "Our solar panels are monitored 24/7 for optimal performance. We track voltage, current, temperature, and irradiance to ensure peak efficiency.";
    }
    
    if (lowerMessage.includes('energy') || lowerMessage.includes('generation') || lowerMessage.includes('production')) {
      if (orgId) {
        const panels = await SolarPanel.find({ organization: orgId });
        if (panels.length > 0) {
          // Get recent energy readings
          const recentReadings = await EnergyReading.find({ 
            panel: { $in: panels.map(p => p._id) } 
          }).sort({ timestamp: -1 }).limit(10);
          
          if (recentReadings.length > 0) {
            const totalEnergy = recentReadings.reduce((sum, reading) => sum + reading.energyProduced, 0);
            const avgEnergy = (totalEnergy / recentReadings.length).toFixed(2);
            const latestReading = recentReadings[0];
            
            return `Based on your recent data, you're generating an average of ${avgEnergy} kWh per reading. Your latest reading was ${latestReading.energyProduced.toFixed(2)} kWh on ${latestReading.timestamp.toLocaleDateString()}. Energy data is collected every 15 minutes and available in real-time on your dashboard.`;
          }
        }
      }
      return "Energy generation data is collected every 15 minutes and can be viewed in real-time on your dashboard. Historical data is available for trend analysis.";
    }
    
    if (lowerMessage.includes('alert') || lowerMessage.includes('issue') || lowerMessage.includes('problem')) {
      if (orgId) {
        const recentAlerts = await Alert.find({ organization: orgId })
          .sort({ createdAt: -1 })
          .limit(5);
        
        if (recentAlerts.length > 0) {
          const activeAlerts = recentAlerts.filter(alert => alert.status === 'active');
          if (activeAlerts.length > 0) {
            return `You have ${activeAlerts.length} active alert${activeAlerts.length > 1 ? 's' : ''}. The most recent is: "${activeAlerts[0].message}" (${activeAlerts[0].severity} priority). Please check your dashboard for details.`;
          } else {
            return `Good news! You have no active alerts. Your last alert was resolved on ${recentAlerts[0].updatedAt.toLocaleDateString()}.`;
          }
        }
      }
      return "Our predictive maintenance system uses machine learning to identify potential issues before they impact performance. You'll receive automated alerts when action is needed.";
    }
    
    if (lowerMessage.includes('credit') || lowerMessage.includes('token') || lowerMessage.includes('balance')) {
      if (orgId) {
        const recentTransactions = await CreditTransaction.find({ organization: orgId })
          .sort({ createdAt: -1 })
          .limit(1);
        
        if (recentTransactions.length > 0) {
          const balance = recentTransactions[0].balanceAfter;
          return `Your current credit balance is ${balance} tokens. You can use these for energy trading or system upgrades. Check the billing section for detailed transaction history.`;
        }
      }
      return "Cost savings are calculated based on your energy generation compared to grid electricity prices. Detailed financial reports are available in the billing section.";
    }
    
    if (lowerMessage.includes('maintenance') || lowerMessage.includes('service')) {
      return "Our predictive maintenance system uses machine learning to identify potential issues before they impact performance. You'll receive automated alerts when action is needed. For routine maintenance, check the Health & Maintenance section where you can view upcoming scheduled maintenance and create support tickets.";
    }
    
    if (lowerMessage.includes('performance') || lowerMessage.includes('efficiency')) {
      if (orgId) {
        const panels = await SolarPanel.find({ organization: orgId });
        if (panels.length > 0) {
          // Calculate performance metrics
          const totalCapacity = panels.reduce((sum, panel) => sum + panel.capacity, 0);
          return `Your ${panels.length} solar panels have a combined capacity of ${totalCapacity} kW. Performance is tracked in real-time with efficiency calculations based on weather conditions and historical data. You can view detailed performance metrics in the Analytics section.`;
        }
      }
      return "Performance monitoring includes efficiency calculations, weather impact analysis, and comparison with expected output based on your system specifications. Detailed performance data is available in the Analytics section.";
    }
    
    // Website navigation and help
    if (lowerMessage.includes('ticket') || lowerMessage.includes('complaint') || lowerMessage.includes('support') || lowerMessage.includes('help') || lowerMessage.includes('issue')) {
      return `To raise a support ticket or complaint:

1. Click on "Health & Maintenance" in the left sidebar (Activity icon)
2. Scroll down to the "Support Tickets" section
3. Click the blue "Create Ticket" button
4. Fill in:
   - Category (Technical, Performance, Maintenance, Billing, Other)
   - Priority (Low, Medium, High, Urgent)
   - Subject and detailed description
5. Click "Submit Ticket"

You can also view your existing tickets and their status in the same section.`;
    }
    
    if (lowerMessage.includes('navigate') || lowerMessage.includes('where') || lowerMessage.includes('find') || lowerMessage.includes('page') || lowerMessage.includes('section')) {
      const userRole = user.role;
      let navigation = `Here's how to navigate PowerTrack:\n\n📊 **Dashboard** - View real-time energy metrics and system overview\n📈 **Analytics** - Energy forecasting and performance trends\n🏥 **Health & Maintenance** - System status, alerts, and support tickets\n💰 **Billing & Credits** - Token balance and transaction history\n👥 **Community** - Leaderboards and tutorials\n⚙️ **Settings** - Account and system preferences`;
      
      if (userRole === 'government') {
        navigation += `
🛡️ **Applications** - Manage installation applications
📋 **User Registry** - View all registered users
💼 **Budget & Finance** - Financial overview and budgets
🔧 **Admin Panel** - System administration`;
      }
      
      return navigation + `\n\nAll sections are accessible from the left sidebar. What specific page are you looking for?`;
    }
    
    if (lowerMessage.includes('dashboard') || lowerMessage.includes('overview')) {
      return `The **Dashboard** is your main hub! It shows:

• Real-time energy production
• System status overview
• Recent alerts and notifications
• Quick stats about your installation

It's the first page you see after login, or click the "Dashboard" button in the left sidebar.`;
    }
    
    if (lowerMessage.includes('analytics') || lowerMessage.includes('forecast') || lowerMessage.includes('trends')) {
      return `The **Analytics** page provides:

• Energy generation forecasts
• Performance trends over time
• Panel efficiency analysis
• Historical data comparisons

Click "Analytics" in the left sidebar (bar chart icon) to access detailed insights about your solar installation.`;
    }
    
    if (lowerMessage.includes('billing') || lowerMessage.includes('credits') || lowerMessage.includes('tokens') || lowerMessage.includes('payment')) {
      return `For billing and credits:

1. Click "Billing & Credits" in the left sidebar (coin icon)
2. View your current token balance
3. See transaction history
4. Transfer credits to other users
5. Download billing reports

Your current credit balance and recent transactions are displayed at the top of the page.`;
    }
    
    if (lowerMessage.includes('community') || lowerMessage.includes('leaderboard') || lowerMessage.includes('tutorial')) {
      return `The **Community** section offers:

• Energy generation leaderboards
• Educational tutorials
• Community challenges
• Best practices sharing

Click "Community" in the left sidebar (users icon) to connect with other solar users and learn optimization tips.`;
    }
    
    if (lowerMessage.includes('settings') || lowerMessage.includes('profile') || lowerMessage.includes('account')) {
      return `To access your settings:

1. Click "Settings" in the left sidebar (gear icon)
2. Update your profile information
3. Change notification preferences
4. Modify system settings
5. Manage account security

You can also change language and theme preferences from the settings page.`;
    }
    
    if (lowerMessage.includes('chat') || lowerMessage.includes('chatbot') || lowerMessage.includes('assistant')) {
      return `You're already using the chatbot! 🤖\n\nI can help you with:\n• Your solar data and performance\n• Website navigation\n• Creating support tickets\n• Understanding features\n• Troubleshooting issues\n\nThe chat button (sun icon) is always available in the bottom-right corner for school and SME users.`;
    }
    
    // Troubleshooting and basic help
    if (lowerMessage.includes('troubleshoot') || lowerMessage.includes('not working') || lowerMessage.includes('error') || lowerMessage.includes('bug')) {
      return `Here are some common troubleshooting steps:

1. **Refresh the page** - Sometimes a simple refresh resolves display issues
2. **Check your connection** - Ensure you have a stable internet connection
3. **Clear browser cache** - Press Ctrl+Shift+Delete to clear cache
4. **Try another browser** - Test in Chrome, Firefox, or Edge
5. **Check browser compatibility** - PowerTrack works best on modern browsers

If issues persist, create a support ticket with details about the problem, including:
- What page you're on
- What action you took
- What error message you saw
- Browser and device information`;
    }
    
    if (lowerMessage.includes('data') || lowerMessage.includes('update') || lowerMessage.includes('real time')) {
      return `PowerTrack provides near real-time data updates:

• Energy readings: Updated every 15 minutes
• System status: Updated continuously
• Alerts: Generated instantly when issues are detected
• Performance metrics: Calculated hourly

Data is collected automatically from your solar installation sensors and displayed in your dashboard. Historical data is stored for trend analysis and reporting.`;
    }
    
    if (lowerMessage.includes('export') || lowerMessage.includes('download') || lowerMessage.includes('report')) {
      return `You can export data and reports from several sections:

📊 **Dashboard**: Export current metrics as PDF or CSV
📈 **Analytics**: Download trend reports and forecasts
💰 **Billing**: Export transaction history and financial reports
🏥 **Health**: Export maintenance logs and alert history

Look for the "Export" or "Download" buttons in each section. Reports are typically available in PDF, CSV, and Excel formats.`;
    }
    
    // Fallback responses with enhanced context
    const responses = [
      `Hi ${user.name}! I'm your PowerTrack assistant. I can help you with:\n\n• Your solar installation data and performance metrics\n• Navigating the PowerTrack website and its features\n• Creating support tickets for technical issues\n• Understanding energy generation and system alerts\n• Troubleshooting common problems\n\nWhat would you like to know about your solar installation or the PowerTrack platform?`,
      `I can provide insights about your solar panels, energy production, system alerts, and help you navigate the PowerTrack website. I have access to your real-time data and can assist with:

• Current energy generation
• System performance metrics
• Active alerts and maintenance needs
• Billing and credit information
• Website navigation

What specific information do you need?`,
      `As your PowerTrack assistant, I can help with:

• Understanding your solar panel performance
• Navigating to specific pages (Dashboard, Analytics, etc.)
• Creating support tickets for technical issues
• Troubleshooting common website problems
• Explaining features and functionality

Ask me about your panels, energy production, or how to use any feature of the PowerTrack platform.`,
      `I have access to your real-time solar data and comprehensive knowledge of the PowerTrack platform. I can assist with:

• Your current energy generation and system status
• Detailed performance analysis and trends
• Navigating the website and finding specific features
• Creating support tickets and resolving issues
• Exporting reports and data

Try asking about your panels, energy production, or how to accomplish specific tasks in PowerTrack.`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
    
  } catch (error) {
    logger.error('Error accessing user data for chat response:', error.message);
    return "I'm here to help with your solar monitoring questions. Ask me about panels, energy generation, maintenance, or how to use the PowerTrack platform.";
  }
};

// Create a new conversation
const createConversation = async (req, res) => {
  try {
    const userId = req.user._id; // Get user ID from authenticated user
    const { title } = req.body || {};
    
    const conversation = new ChatConversation({
      userId,
      title: title || 'New Chat'
    });
    
    await conversation.save();
    
    res.status(201).json({
      success: true,
      conversation
    });
  } catch (error) {
    logger.error('Error creating conversation:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to create conversation'
    });
  }
};

// Get conversation history
const getConversationHistory = async (req, res) => {
  try {
    const userId = req.user._id; // Get user ID from authenticated user
    const { conversationId } = req.params;
    
    // Verify the conversation belongs to the user
    const conversation = await ChatConversation.findOne({
      _id: conversationId,
      userId
    });
    
    if (!conversation) {
      return res.status(404).json({
        success: false,
        error: 'Conversation not found'
      });
    }
    
    // Get messages for this conversation
    const messages = await ChatMessage.find({ conversationId })
      .sort({ timestamp: 1 })
      .limit(100); // Limit to last 100 messages
    
    res.json({
      success: true,
      conversation,
      messages
    });
  } catch (error) {
    logger.error('Error fetching conversation history:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch conversation history'
    });
  }
};

// Send a message and get AI response
const sendMessage = async (req, res) => {
  try {
    const userId = req.user._id; // Get user ID from authenticated user
    const { conversationId, message, context } = req.body;
    
    // Validate input
    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Message is required'
      });
    }
    
    // If no conversation ID provided, create a new conversation
    let conversation;
    if (!conversationId) {
      conversation = new ChatConversation({ userId });
      await conversation.save();
    } else {
      // Verify the conversation belongs to the user
      conversation = await ChatConversation.findOne({
        _id: conversationId,
        userId
      });
      
      if (!conversation) {
        return res.status(404).json({
          success: false,
          error: 'Conversation not found'
        });
      }
      
      // Update conversation timestamp
      conversation.updatedAt = new Date();
      await conversation.save();
    }
    
    // Save user message
    const userMessage = new ChatMessage({
      userId,
      conversationId: conversation._id,
      content: message,
      sender: 'user'
    });
    
    await userMessage.save();
    
    // Generate AI response using GPT4All (with fallback to mock responses)
    const aiResponseText = await generateGPT4AllResponse(message, userId, context || {});
    
    // Save AI response
    const aiMessage = new ChatMessage({
      userId,
      conversationId: conversation._id,
      content: aiResponseText,
      sender: 'ai'
    });
    
    await aiMessage.save();
    
    res.json({
      success: true,
      conversationId: conversation._id,
      userMessage,
      aiMessage
    });
  } catch (error) {
    logger.error('Error sending message:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to send message'
    });
  }
};

// Get user's conversations
const getUserConversations = async (req, res) => {
  try {
    const userId = req.user._id; // Get user ID from authenticated user
    
    const conversations = await ChatConversation.find({ userId })
      .sort({ updatedAt: -1 })
      .limit(20); // Limit to last 20 conversations
    
    res.json({
      success: true,
      conversations
    });
  } catch (error) {
    logger.error('Error fetching user conversations:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch conversations'
    });
  }
};

module.exports = {
  chatLimiter,
  createConversation,
  getConversationHistory,
  sendMessage,
  getUserConversations
};