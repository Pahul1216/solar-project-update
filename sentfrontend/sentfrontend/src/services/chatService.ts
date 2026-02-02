import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Get auth token from localStorage
const getAuthToken = (): string | null => {
  return localStorage.getItem('accessToken');
};

// Create axios instance with auth headers
const createAuthHeaders = () => {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

interface ChatMessage {
  _id: string;
  userId: string;
  conversationId: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

interface ChatConversation {
  _id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

// Create a new conversation
export const createConversation = async (title?: string): Promise<{ conversation: ChatConversation }> => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/api/chat/conversations`, 
      { title },
      { headers: createAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Error creating conversation:', error);
    throw error;
  }
};

// Get user's conversations
export const getUserConversations = async (): Promise<ChatConversation[]> => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/api/chat/conversations`,
      { headers: createAuthHeaders() }
    );
    return response.data.conversations;
  } catch (error) {
    console.error('Error fetching conversations:', error);
    throw error;
  }
};

// Get conversation history
export const getConversationHistory = async (conversationId: string): Promise<{
  conversation: ChatConversation;
  messages: ChatMessage[];
}> => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/api/chat/conversations/${conversationId}`,
      { headers: createAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching conversation history:', error);
    throw error;
  }
};

// Send a message with enhanced context
export const sendMessage = async (message: string, conversationId?: string): Promise<{
  conversationId: string;
  userMessage: ChatMessage;
  aiMessage: ChatMessage;
}> => {
  try {
    // Get additional context to send with the message
    const userContext = localStorage.getItem('powertrack_user');
    let contextData = {};
    
    if (userContext) {
      try {
        const userData = JSON.parse(userContext);
        contextData = {
          userRole: userData.role,
          userName: userData.name,
          organization: userData.organization
        };
      } catch (e) {
        console.warn('Could not parse user context for chat');
      }
    }
    
    const response = await axios.post(
      `${API_BASE_URL}/api/chat/messages`, 
      { 
        message, 
        conversationId,
        context: contextData // Send additional context to backend
      },
      { headers: createAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};