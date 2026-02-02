import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Paperclip,
  CheckCircle,
  AlertTriangle,
  Clock,
  HelpCircle,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useLanguage } from '../contexts/LanguageContext';
import { toast } from 'sonner';

type TicketStatus = 'open' | 'assigned' | 'in-progress' | 'resolved';
type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

interface MyTicket {
  id: string;
  subject: string;
  category: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  lastUpdated: string;
  assignedTo?: string;
  responses: number;
}

const mockMyTickets: MyTicket[] = [
  {
    id: 'TKT-2024-001',
    subject: 'Panel efficiency decreased',
    category: 'Performance Issue',
    description: 'Solar panel output has decreased by 15% over the past week.',
    priority: 'high',
    status: 'in-progress',
    createdAt: '2024-11-20',
    lastUpdated: '2024-11-23',
    assignedTo: 'Andi Wijaya',
    responses: 3,
  },
  {
    id: 'TKT-2024-002',
    subject: 'Quarterly maintenance scheduling',
    category: 'Maintenance Request',
    description: 'Would like to schedule routine quarterly maintenance.',
    priority: 'medium',
    status: 'assigned',
    createdAt: '2024-11-18',
    lastUpdated: '2024-11-19',
    assignedTo: 'Budi Santoso',
    responses: 1,
  },
  {
    id: 'TKT-2024-003',
    subject: 'Question about energy credits',
    category: 'Billing Question',
    description: 'Need clarification on how energy credits are calculated.',
    priority: 'low',
    status: 'resolved',
    createdAt: '2024-11-15',
    lastUpdated: '2024-11-16',
    assignedTo: 'Support Team',
    responses: 2,
  },
];

export const SupportTicketForm: React.FC = () => {
  const { t } = useLanguage();
  const [myTickets] = useState<MyTicket[]>(mockMyTickets);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Form state
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState<TicketPriority>('medium');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmitTicket = () => {
    if (!category || !subject || !description) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Simulate ticket creation
    toast.success('Support ticket created successfully! A technician will respond soon.');
    setIsDialogOpen(false);
    
    // Reset form
    setCategory('');
    setPriority('medium');
    setSubject('');
    setDescription('');
  };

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

  const getStatusColor = (status: TicketStatus) => {
    switch (status) {
      case 'open':
        return 'border-gray-500 text-gray-700 dark:text-gray-400';
      case 'assigned':
        return 'border-blue-500 text-blue-700 dark:text-blue-400';
      case 'in-progress':
        return 'border-yellow-600 text-yellow-700 dark:text-yellow-400';
      case 'resolved':
        return 'border-green-500 text-green-700 dark:text-green-400';
    }
  };

  const getStatusIcon = (status: TicketStatus) => {
    switch (status) {
      case 'open':
        return <HelpCircle className="w-4 h-4" />;
      case 'assigned':
      case 'in-progress':
        return <Clock className="w-4 h-4" />;
      case 'resolved':
        return <CheckCircle className="w-4 h-4" />;
    }
  };

  const openCount = myTickets.filter((t) => t.status === 'open' || t.status === 'assigned').length;
  const inProgressCount = myTickets.filter((t) => t.status === 'in-progress').length;
  const resolvedCount = myTickets.filter((t) => t.status === 'resolved').length;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Open Tickets</p>
                <p className="text-gray-900 dark:text-white">{openCount}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-yellow-200 dark:border-yellow-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">In Progress</p>
                <p className="text-gray-900 dark:text-white">{inProgressCount}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Resolved</p>
                <p className="text-gray-900 dark:text-white">{resolvedCount}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Create Ticket Button & My Tickets */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Support Tickets
              </CardTitle>
              <CardDescription>Get help from our technical support team</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Create Ticket
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create Support Ticket</DialogTitle>
                  <DialogDescription>
                    Describe your issue and our technical team will respond as soon as possible
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="category">Category *</Label>
                      <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger id="category" className="mt-2">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technical">Technical Issue</SelectItem>
                          <SelectItem value="performance">Performance Issue</SelectItem>
                          <SelectItem value="maintenance">Maintenance Request</SelectItem>
                          <SelectItem value="billing">Billing Question</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="priority">Priority *</Label>
                      <Select value={priority} onValueChange={(value) => setPriority(value as TicketPriority)}>
                        <SelectTrigger id="priority" className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      placeholder="Brief description of the issue"
                      className="mt-2"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Provide detailed information about your issue..."
                      className="mt-2 min-h-[120px]"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="attachments">Attachments (optional)</Label>
                    <div className="mt-2">
                      <label
                        htmlFor="attachments"
                        className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 transition-colors"
                      >
                        <Paperclip className="w-6 h-6 text-gray-400 mb-1" />
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          Click to attach images or documents
                        </p>
                      </label>
                      <Input id="attachments" type="file" multiple className="hidden" />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      onClick={handleSubmitTicket}
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white flex-1"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Submit Ticket
                    </Button>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {myTickets.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No support tickets yet</p>
                <p className="text-sm mt-1">Create a ticket to get help from our technical team</p>
              </div>
            ) : (
              myTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-400 dark:hover:border-blue-600 transition-all cursor-pointer"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(ticket.status)}
                          <p className="text-sm text-gray-900 dark:text-white">{ticket.id}</p>
                        </div>
                        <Badge variant="outline" className={getPriorityColor(ticket.priority)}>
                          {ticket.priority.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(ticket.status)}>
                          {ticket.status.toUpperCase().replace('-', ' ')}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-900 dark:text-white mb-1">{ticket.subject}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                        {ticket.category}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                        <span>Created: {ticket.createdAt}</span>
                        <span>Updated: {ticket.lastUpdated}</span>
                        {ticket.assignedTo && <span>Assigned to: {ticket.assignedTo}</span>}
                        <span>{ticket.responses} response(s)</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Help & Tips */}
      <Card className="border-2 border-purple-200 dark:border-purple-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <AlertTriangle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            Quick Help
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
              <p>
                <span className="text-gray-900 dark:text-white">Technical Issues:</span> Report system
                failures, errors, or hardware problems
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
              <p>
                <span className="text-gray-900 dark:text-white">Performance:</span> Get help with low
                output or efficiency concerns
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
              <p>
                <span className="text-gray-900 dark:text-white">Maintenance:</span> Schedule routine
                inspections and cleaning
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
              <p>
                <span className="text-gray-900 dark:text-white">Billing:</span> Questions about energy
                credits and payments
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
