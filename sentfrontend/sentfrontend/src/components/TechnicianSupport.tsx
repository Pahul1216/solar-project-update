import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Paperclip,
  CheckCircle,
  Clock,
  AlertCircle,
  User,
  Building2,
  Calendar,
  Image as ImageIcon,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { useLanguage } from '../contexts/LanguageContext';

type TicketStatus = 'unassigned' | 'assigned' | 'in-progress' | 'resolved' | 'closed';
type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

interface Message {
  id: string;
  sender: 'customer' | 'technician';
  content: string;
  timestamp: string;
  attachments?: string[];
}

interface SupportTicket {
  id: string;
  schoolName: string;
  contactPerson: string;
  category: string;
  subject: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  lastUpdated: string;
  assignedTo?: string;
  messages: Message[];
  attachments?: string[];
}

const mockTickets: SupportTicket[] = [
  {
    id: 'TKT-001',
    schoolName: 'SMA Negeri 1 Bandung',
    contactPerson: 'Budi Santoso',
    category: 'Technical Issue',
    subject: 'System not generating power',
    description: 'The solar panel system stopped generating power since this morning. Display shows error code E-12.',
    priority: 'urgent',
    status: 'unassigned',
    createdAt: '2024-11-24 08:00',
    lastUpdated: '2024-11-24 08:00',
    messages: [
      {
        id: 'msg-1',
        sender: 'customer',
        content: 'The solar panel system stopped generating power since this morning. Display shows error code E-12.',
        timestamp: '2024-11-24 08:00',
      },
    ],
  },
  {
    id: 'TKT-002',
    schoolName: 'Green Energy SME',
    contactPerson: 'Siti Rahayu',
    category: 'Performance',
    subject: 'Lower than expected output',
    description: 'Over the past week, our system output has been 30% lower than usual. Weather has been good.',
    priority: 'high',
    status: 'assigned',
    assignedTo: 'Current User',
    createdAt: '2024-11-23 14:30',
    lastUpdated: '2024-11-24 09:15',
    messages: [
      {
        id: 'msg-2a',
        sender: 'customer',
        content: 'Over the past week, our system output has been 30% lower than usual. Weather has been good.',
        timestamp: '2024-11-23 14:30',
      },
      {
        id: 'msg-2b',
        sender: 'technician',
        content: 'Thank you for reporting this. I\'ve reviewed your system data. It appears there may be shading or panel soiling. I\'ll schedule an on-site inspection for tomorrow.',
        timestamp: '2024-11-24 09:15',
      },
    ],
  },
  {
    id: 'TKT-003',
    schoolName: 'SMK Negeri 5 Cimahi',
    contactPerson: 'Ahmad Hidayat',
    category: 'Maintenance',
    subject: 'Scheduled maintenance request',
    description: 'We would like to schedule our quarterly maintenance check. System has been running well.',
    priority: 'medium',
    status: 'unassigned',
    createdAt: '2024-11-22 10:00',
    lastUpdated: '2024-11-22 10:00',
    messages: [
      {
        id: 'msg-3',
        sender: 'customer',
        content: 'We would like to schedule our quarterly maintenance check. System has been running well.',
        timestamp: '2024-11-22 10:00',
      },
    ],
  },
  {
    id: 'TKT-004',
    schoolName: 'Tech Solutions Ltd',
    contactPerson: 'Dedi Kurniawan',
    category: 'Technical Issue',
    subject: 'Inverter making unusual noise',
    description: 'The main inverter started making a buzzing sound yesterday. System still generating but concerned.',
    priority: 'high',
    status: 'in-progress',
    assignedTo: 'Current User',
    createdAt: '2024-11-21 16:45',
    lastUpdated: '2024-11-24 08:30',
    messages: [
      {
        id: 'msg-4a',
        sender: 'customer',
        content: 'The main inverter started making a buzzing sound yesterday. System still generating but concerned.',
        timestamp: '2024-11-21 16:45',
      },
      {
        id: 'msg-4b',
        sender: 'technician',
        content: 'I\'ve inspected the inverter. The cooling fan bearings are worn. I\'ll replace the fan today.',
        timestamp: '2024-11-24 08:30',
        attachments: ['inverter_photo_1.jpg', 'inverter_photo_2.jpg'],
      },
    ],
  },
  {
    id: 'TKT-005',
    schoolName: 'SMA Negeri 3 Bandung',
    contactPerson: 'Rina Marlina',
    category: 'Billing',
    subject: 'Question about energy credits',
    description: 'We have questions about how the monthly energy credit calculation works.',
    priority: 'low',
    status: 'closed',
    assignedTo: 'Support Team',
    createdAt: '2024-11-20 11:00',
    lastUpdated: '2024-11-21 15:30',
    messages: [
      {
        id: 'msg-5a',
        sender: 'customer',
        content: 'We have questions about how the monthly energy credit calculation works.',
        timestamp: '2024-11-20 11:00',
      },
      {
        id: 'msg-5b',
        sender: 'technician',
        content: 'The credits are calculated based on your excess generation. I\'ve sent you a detailed breakdown via email.',
        timestamp: '2024-11-21 15:30',
      },
    ],
  },
];

export const TechnicianSupport: React.FC = () => {
  const { t } = useLanguage();
  const [tickets, setTickets] = useState<SupportTicket[]>(mockTickets);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [newMessage, setNewMessage] = useState('');

  const getPriorityColor = (priority: TicketPriority) => {
    switch (priority) {
      case 'urgent':
        return 'border-red-500 text-red-700 dark:text-red-400';
      case 'high':
        return 'border-orange-500 text-orange-700 dark:text-orange-400';
      case 'medium':
        return 'border-yellow-600 text-yellow-700 dark:text-yellow-400';
      case 'low':
        return 'border-blue-500 text-blue-700 dark:text-blue-400';
    }
  };

  const getStatusIcon = (status: TicketStatus) => {
    switch (status) {
      case 'unassigned':
        return <AlertCircle className="w-4 h-4 text-orange-500" />;
      case 'assigned':
      case 'in-progress':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'resolved':
      case 'closed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
  };

  const handleAcceptTicket = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status: 'assigned', assignedTo: 'Current User' }
          : ticket
      )
    );
  };

  const handleSendMessage = () => {
    if (!selectedTicket || !newMessage.trim()) return;

    const message: Message = {
      id: `msg-${Date.now()}`,
      sender: 'technician',
      content: newMessage,
      timestamp: new Date().toLocaleString(),
    };

    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === selectedTicket.id
          ? {
              ...ticket,
              messages: [...ticket.messages, message],
              lastUpdated: message.timestamp,
            }
          : ticket
      )
    );

    setSelectedTicket((prev) =>
      prev
        ? {
            ...prev,
            messages: [...prev.messages, message],
            lastUpdated: message.timestamp,
          }
        : null
    );

    setNewMessage('');
  };

  const handleUpdateStatus = (ticketId: string, newStatus: TicketStatus) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status: newStatus, lastUpdated: new Date().toLocaleString() }
          : ticket
      )
    );
    if (selectedTicket?.id === ticketId) {
      setSelectedTicket((prev) =>
        prev ? { ...prev, status: newStatus, lastUpdated: new Date().toLocaleString() } : null
      );
    }
  };

  const filterTickets = (status: 'unassigned' | 'assigned' | 'closed') => {
    switch (status) {
      case 'unassigned':
        return tickets.filter((t) => t.status === 'unassigned');
      case 'assigned':
        return tickets.filter((t) => t.status === 'assigned' || t.status === 'in-progress');
      case 'closed':
        return tickets.filter((t) => t.status === 'resolved' || t.status === 'closed');
      default:
        return tickets;
    }
  };

  const unassignedCount = tickets.filter((t) => t.status === 'unassigned').length;
  const assignedCount = tickets.filter((t) => (t.status === 'assigned' || t.status === 'in-progress') && t.assignedTo === 'Current User').length;
  const closedCount = tickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 dark:text-white">Support Inbox</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Manage customer support tickets and communications
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-2 border-orange-200 dark:border-orange-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Unassigned</p>
                <p className="text-gray-900 dark:text-white">{unassignedCount}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">My Active</p>
                <p className="text-gray-900 dark:text-white">{assignedCount}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Closed</p>
                <p className="text-gray-900 dark:text-white">{closedCount}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ticket List */}
        <div className="lg:col-span-1">
          <Tabs defaultValue="unassigned" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="unassigned">New</TabsTrigger>
              <TabsTrigger value="assigned">Mine</TabsTrigger>
              <TabsTrigger value="closed">Closed</TabsTrigger>
            </TabsList>

            {(['unassigned', 'assigned', 'closed'] as const).map((status) => (
              <TabsContent key={status} value={status} className="space-y-2">
                <ScrollArea className="h-[600px] pr-4">
                  {filterTickets(status).map((ticket) => (
                    <Card
                      key={ticket.id}
                      className={`mb-2 border-2 cursor-pointer transition-all hover:shadow-md ${
                        selectedTicket?.id === ticket.id
                          ? 'border-blue-500 shadow-md'
                          : 'border-gray-200 dark:border-gray-700'
                      }`}
                      onClick={() => setSelectedTicket(ticket)}
                    >
                      <CardHeader className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(ticket.status)}
                            <CardTitle className="text-sm">{ticket.id}</CardTitle>
                          </div>
                          <Badge variant="outline" className={getPriorityColor(ticket.priority)}>
                            {ticket.priority.toUpperCase()}
                          </Badge>
                        </div>
                        <CardDescription className="text-xs mb-2">{ticket.subject}</CardDescription>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                            <Building2 className="w-3 h-3" />
                            {ticket.schoolName}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                            <Calendar className="w-3 h-3" />
                            {ticket.createdAt}
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </ScrollArea>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Chat Interface */}
        <div className="lg:col-span-2">
          {selectedTicket ? (
            <Card className="border-2 h-[700px] flex flex-col">
              <CardHeader className="border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 mb-2">
                      {selectedTicket.id} - {selectedTicket.subject}
                      <Badge variant="outline" className={getPriorityColor(selectedTicket.priority)}>
                        {selectedTicket.priority.toUpperCase()}
                      </Badge>
                    </CardTitle>
                    <CardDescription className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        {selectedTicket.schoolName} • {selectedTicket.contactPerson}
                      </div>
                      <div className="text-xs">Category: {selectedTicket.category}</div>
                    </CardDescription>
                  </div>
                  <div className="flex flex-col gap-2">
                    {selectedTicket.status === 'unassigned' && (
                      <Button
                        size="sm"
                        onClick={() => handleAcceptTicket(selectedTicket.id)}
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                      >
                        Accept Ticket
                      </Button>
                    )}
                    {(selectedTicket.status === 'assigned' || selectedTicket.status === 'in-progress') && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleUpdateStatus(selectedTicket.id, 'resolved')}
                        className="border-green-500 text-green-600 dark:text-green-400"
                      >
                        Mark Resolved
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 overflow-hidden p-4">
                <ScrollArea className="h-full pr-4">
                  <div className="space-y-4">
                    {/* Initial Description */}
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-2 mb-2">
                        <User className="w-4 h-4" />
                        <span className="text-sm text-gray-900 dark:text-white">{selectedTicket.contactPerson}</span>
                        <span className="text-xs text-gray-500">{selectedTicket.createdAt}</span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{selectedTicket.description}</p>
                    </div>

                    {/* Messages */}
                    {selectedTicket.messages.slice(1).map((message) => (
                      <div
                        key={message.id}
                        className={`p-4 rounded-xl ${
                          message.sender === 'customer'
                            ? 'bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700'
                            : 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 ml-8'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          {message.sender === 'customer' ? (
                            <User className="w-4 h-4" />
                          ) : (
                            <MessageSquare className="w-4 h-4 text-blue-600" />
                          )}
                          <span className="text-sm text-gray-900 dark:text-white">
                            {message.sender === 'customer' ? selectedTicket.contactPerson : 'You'}
                          </span>
                          <span className="text-xs text-gray-500">{message.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-700 dark:text-gray-300">{message.content}</p>
                        {message.attachments && message.attachments.length > 0 && (
                          <div className="mt-2 space-y-1">
                            {message.attachments.map((attachment, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400"
                              >
                                <ImageIcon className="w-3 h-3" />
                                {attachment}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Message Input */}
              {selectedTicket.status !== 'closed' && selectedTicket.status !== 'resolved' && (
                <div className="border-t border-gray-200 dark:border-gray-700 p-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button variant="outline" size="icon">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ) : (
            <Card className="border-2 h-[700px] flex items-center justify-center">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Select a ticket to view conversation</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
