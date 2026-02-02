import React, { useState } from 'react';
import {
  MessageSquare,
  Search,
  Send,
  Paperclip,
  Image,
  Clock,
  User,
  CheckCircle,
  AlertTriangle,
  Zap,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useLanguage } from '../contexts/LanguageContext';

interface Message {
  id: string;
  sender: 'customer' | 'technician' | 'system';
  content: string;
  timestamp: string;
  attachments?: string[];
}

interface Ticket {
  id: string;
  customer: string;
  subject: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'unassigned' | 'assigned' | 'in-progress' | 'resolved' | 'closed';
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  systemSize: string;
  location: string;
  assignedTo?: string;
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  messages: Message[];
}

const ticketsData: Ticket[] = [
  {
    id: 'T-2024-5678',
    customer: 'SMA Negeri 1 Bandung',
    subject: 'Inverter showing error code E-45',
    priority: 'high',
    status: 'assigned',
    lastMessage: 'The inverter is making unusual sounds now',
    lastMessageTime: '2 min ago',
    unreadCount: 2,
    systemSize: '25 kWp',
    location: 'Jl. Ir. H. Juanda No.93, Bandung',
    assignedTo: 'Budi Santoso (You)',
    contactPerson: 'Ibu Siti Rahayu',
    contactPhone: '+62 812 3456 7890',
    contactEmail: 'siti@sman1-bandung.sch.id',
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        content: 'Hello, our solar system is showing error code E-45 on the main inverter.',
        timestamp: '10:30 AM',
      },
      {
        id: 'm2',
        sender: 'system',
        content: 'Ticket created and assigned to technician Budi Santoso',
        timestamp: '10:31 AM',
      },
      {
        id: 'm3',
        sender: 'technician',
        content: 'Hi, I have received your ticket. Can you tell me when the error first appeared?',
        timestamp: '10:35 AM',
      },
      {
        id: 'm4',
        sender: 'customer',
        content: 'It started about an hour ago. The inverter is making unusual sounds now.',
        timestamp: '10:38 AM',
        attachments: ['inverter-photo.jpg', 'error-screen.jpg'],
      },
    ],
  },
  {
    id: 'T-2024-5679',
    customer: 'CV Mitra Jaya',
    subject: 'Monitoring system offline',
    priority: 'medium',
    status: 'assigned',
    lastMessage: 'Thank you, I will check the connection',
    lastMessageTime: '15 min ago',
    unreadCount: 0,
    systemSize: '15 kWp',
    location: 'Jl. Asia Afrika No.45, Bandung',
    assignedTo: 'Budi Santoso (You)',
    contactPerson: 'Pak Ahmad Wijaya',
    contactPhone: '+62 813 9876 5432',
    contactEmail: 'ahmad@cvmitrajaya.com',
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        content: 'Our monitoring system has been offline since yesterday evening.',
        timestamp: '09:15 AM',
      },
      {
        id: 'm2',
        sender: 'technician',
        content: 'Please check if the monitoring device has power and the internet connection is working.',
        timestamp: '09:20 AM',
      },
      {
        id: 'm3',
        sender: 'customer',
        content: 'Thank you, I will check the connection.',
        timestamp: '09:25 AM',
      },
    ],
  },
  {
    id: 'T-2024-5680',
    customer: 'SMK Negeri 2 Cimahi',
    subject: 'Panel cleaning request',
    priority: 'low',
    status: 'unassigned',
    lastMessage: 'We would like to schedule a panel cleaning',
    lastMessageTime: '1 hour ago',
    unreadCount: 1,
    systemSize: '30 kWp',
    location: 'Jl. Kamarung No.69, Cimahi',
    contactPerson: 'Ibu Dewi Lestari',
    contactPhone: '+62 814 5566 7788',
    contactEmail: 'dewi@smkn2-cimahi.sch.id',
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        content: 'We would like to schedule a panel cleaning service for next week.',
        timestamp: '08:40 AM',
      },
    ],
  },
  {
    id: 'T-2024-5675',
    customer: 'UD Karya Mandiri',
    subject: 'System performance check',
    priority: 'medium',
    status: 'resolved',
    lastMessage: 'Issue resolved. System operating normally.',
    lastMessageTime: '2 hours ago',
    unreadCount: 0,
    systemSize: '20 kWp',
    location: 'Jl. Soekarno-Hatta No.280, Bandung',
    assignedTo: 'Budi Santoso (You)',
    contactPerson: 'Pak Hendra Gunawan',
    contactPhone: '+62 811 2233 4455',
    contactEmail: 'hendra@udkaryamandiri.com',
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        content: 'System output seems lower than usual.',
        timestamp: 'Yesterday 3:20 PM',
      },
      {
        id: 'm2',
        sender: 'technician',
        content: 'I have checked your system remotely. There was a minor configuration issue that I have fixed.',
        timestamp: 'Yesterday 4:10 PM',
      },
      {
        id: 'm3',
        sender: 'customer',
        content: 'Thank you! The output is back to normal now.',
        timestamp: 'Yesterday 4:30 PM',
      },
    ],
  },
];

export const TechnicianSupportInbox: React.FC = () => {
  const { t } = useLanguage();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(ticketsData[0]);
  const [messageInput, setMessageInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400';
      case 'high':
        return 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400';
      case 'medium':
        return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400';
      default:
        return 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'border-green-500 text-green-700 dark:text-green-400';
      case 'in-progress':
        return 'border-purple-500 text-purple-700 dark:text-purple-400';
      case 'assigned':
        return 'border-blue-500 text-blue-700 dark:text-blue-400';
      case 'unassigned':
        return 'border-orange-500 text-orange-700 dark:text-orange-400';
      default:
        return 'border-gray-500 text-gray-700 dark:text-gray-400';
    }
  };

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedTicket) {
      // Add message logic here
      setMessageInput('');
    }
  };

  const myTickets = ticketsData.filter((t) => t.assignedTo?.includes('You'));
  const unassignedTickets = ticketsData.filter((t) => t.status === 'unassigned');
  const teamTickets = ticketsData.filter((t) => t.assignedTo && !t.assignedTo.includes('You'));
  const closedTickets = ticketsData.filter((t) => t.status === 'closed' || t.status === 'resolved');

  const renderTicketList = (tickets: Ticket[]) => (
    <div className="space-y-2">
      {tickets.length === 0 ? (
        <div className="py-8 text-center">
          <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 dark:text-gray-400">No tickets in this category</p>
        </div>
      ) : (
        tickets.map((ticket) => (
          <div
            key={ticket.id}
            onClick={() => setSelectedTicket(ticket)}
            className={`p-3 rounded-xl cursor-pointer transition-all ${
              selectedTicket?.id === ticket.id
                ? 'bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500'
                : 'bg-white dark:bg-gray-900 border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-700'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm text-gray-900 dark:text-white truncate">{ticket.customer}</p>
                  {ticket.unreadCount > 0 && (
                    <Badge className="bg-red-500 text-white text-xs px-1.5 py-0">
                      {ticket.unreadCount}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 truncate mb-1">{ticket.subject}</p>
                <p className="text-xs text-gray-500 dark:text-gray-500 truncate">{ticket.lastMessage}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-xs text-gray-500 dark:text-gray-500 whitespace-nowrap">
                  {ticket.lastMessageTime}
                </span>
                <Badge variant="outline" className={`${getPriorityColor(ticket.priority)} text-xs px-1.5 py-0`}>
                  {ticket.priority.toUpperCase()}
                </Badge>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">Support Inbox</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage customer support tickets and communications</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ticket List */}
        <div className="lg:col-span-1">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Tickets
              </CardTitle>
              <div className="relative mt-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search tickets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="my-tickets" className="space-y-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="my-tickets" className="text-xs">
                    My Tickets ({myTickets.length})
                  </TabsTrigger>
                  <TabsTrigger value="unassigned" className="text-xs">
                    Unassigned ({unassignedTickets.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="my-tickets">{renderTicketList(myTickets)}</TabsContent>
                <TabsContent value="unassigned">{renderTicketList(unassignedTickets)}</TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2">
          {selectedTicket ? (
            <Card className="border-2">
              <CardHeader className="border-b">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base mb-1">{selectedTicket.customer}</CardTitle>
                      <CardDescription>{selectedTicket.subject}</CardDescription>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className={getPriorityColor(selectedTicket.priority)}>
                        {selectedTicket.priority.toUpperCase()}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(selectedTicket.status)}>
                        {selectedTicket.status.replace('-', ' ').toUpperCase()}
                      </Badge>
                    </div>
                  </div>

                  {/* Ticket Info */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{selectedTicket.systemSize}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <Zap className="w-3 h-3" />
                      <span className="truncate">{selectedTicket.systemSize}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <User className="w-3 h-3" />
                      <span className="truncate">{selectedTicket.contactPerson}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <Phone className="w-3 h-3" />
                      <a href={`tel:${selectedTicket.contactPhone}`} className="truncate hover:underline">
                        {selectedTicket.contactPhone}
                      </a>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-6">
                {/* Messages */}
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {selectedTicket.messages.map((message) => (
                    <div key={message.id}>
                      {message.sender === 'system' ? (
                        <div className="flex justify-center">
                          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg px-4 py-2 text-xs text-gray-600 dark:text-gray-400">
                            {message.content}
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`flex ${
                            message.sender === 'technician' ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <div
                            className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                              message.sender === 'technician'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                            }`}
                          >
                            <p className="text-sm mb-1">{message.content}</p>
                            {message.attachments && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {message.attachments.map((attachment, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-center gap-1 text-xs bg-white/20 rounded px-2 py-1"
                                  >
                                    <Image className="w-3 h-3" />
                                    <span>{attachment}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                            <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                {selectedTicket.status !== 'unassigned' && selectedTicket.status !== 'closed' ? (
                  <div className="space-y-3">
                    <Textarea
                      placeholder="Type your message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      className="min-h-[100px]"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Paperclip className="w-4 h-4 mr-2" />
                          Attach
                        </Button>
                        <Button variant="outline" size="sm">
                          <Image className="w-4 h-4 mr-2" />
                          Photo
                        </Button>
                      </div>
                      <div className="flex gap-2">
                        {selectedTicket.status === 'assigned' && (
                          <Button variant="outline" size="sm" className="text-green-600 border-green-500">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Resolve
                          </Button>
                        )}
                        <Button
                          size="sm"
                          onClick={handleSendMessage}
                          disabled={!messageInput.trim()}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Send
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : selectedTicket.status === 'unassigned' ? (
                  <div className="p-6 bg-orange-50 dark:bg-orange-900/20 rounded-xl text-center">
                    <AlertTriangle className="w-8 h-8 text-orange-600 dark:text-orange-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-900 dark:text-white mb-3">
                      This ticket is unassigned
                    </p>
                    <Button className="bg-orange-600 hover:bg-orange-700 text-white">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Accept Ticket
                    </Button>
                  </div>
                ) : (
                  <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-900 dark:text-white">
                      This ticket has been resolved
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="border-2 border-dashed">
              <CardContent className="py-20 text-center">
                <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-900 dark:text-white mb-2">No Ticket Selected</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Select a ticket from the list to view the conversation
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
