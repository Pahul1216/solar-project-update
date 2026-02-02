import React, { useState } from 'react';
import {
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Building2,
  MapPin,
  Zap,
  DollarSign,
  Calendar,
  User,
  Eye,
  Filter,
  Search,
  Download,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner@2.0.3';

// Mock data
const applications = [
  {
    id: 'APP-2024-001',
    organization: 'SMAN 5 Bandung',
    type: 'School',
    requestedCapacity: 35,
    estimatedCost: 280000000,
    submittedDate: '2024-11-15',
    status: 'pending',
    priority: 'high',
    location: 'Jl. Belitung No. 8, Bandung',
    contact: 'Ibu Siti Rahmawati',
    phone: '+62 22 4207123',
    email: 'kepala@sman5bandung.sch.id',
    students: 1200,
    currentPowerCost: 45000000,
    justification: 'School requires sustainable energy solution to reduce operational costs and provide environmental education.',
    documents: ['feasibility_study.pdf', 'site_photos.zip', 'authorization_letter.pdf'],
  },
  {
    id: 'APP-2024-002',
    organization: 'CV Teknik Elektronika',
    type: 'SME',
    requestedCapacity: 20,
    estimatedCost: 160000000,
    submittedDate: '2024-11-18',
    status: 'pending',
    priority: 'medium',
    location: 'Jl. Soekarno Hatta No. 456, Bandung',
    contact: 'Bapak Ahmad Hidayat',
    phone: '+62 812 3456 7890',
    email: 'ahmad@cvteknik.com',
    employees: 45,
    currentPowerCost: 28000000,
    justification: 'Manufacturing facility needs to reduce energy costs and carbon footprint.',
    documents: ['business_license.pdf', 'tax_documents.pdf'],
  },
  {
    id: 'APP-2024-003',
    organization: 'SDN 12 Cimahi',
    type: 'School',
    requestedCapacity: 15,
    estimatedCost: 120000000,
    submittedDate: '2024-11-20',
    status: 'under-review',
    priority: 'medium',
    location: 'Jl. Raya Cimahi No. 234, Cimahi',
    contact: 'Ibu Dewi Kusuma',
    phone: '+62 22 6652341',
    email: 'sd12@cimahi.sch.id',
    students: 480,
    currentPowerCost: 18000000,
    justification: 'Primary school in underserved area needs reliable power supply.',
    documents: ['school_profile.pdf', 'roof_assessment.pdf'],
  },
  {
    id: 'APP-2024-004',
    organization: 'PT Mitra Sejahtera',
    type: 'SME',
    requestedCapacity: 40,
    estimatedCost: 320000000,
    submittedDate: '2024-11-10',
    status: 'approved',
    priority: 'high',
    location: 'Kawasan Industri Majalaya',
    contact: 'Bapak Rudi Hartono',
    phone: '+62 811 2233 4455',
    email: 'rudi@mitrasejahtera.co.id',
    employees: 120,
    currentPowerCost: 65000000,
    justification: 'Large manufacturing facility with high energy consumption.',
    documents: ['environmental_permit.pdf', 'financial_statements.pdf'],
  },
  {
    id: 'APP-2024-005',
    organization: 'SMK Negeri 2 Bandung',
    type: 'School',
    requestedCapacity: 30,
    estimatedCost: 240000000,
    submittedDate: '2024-11-08',
    status: 'rejected',
    priority: 'low',
    location: 'Jl. Ciliwung No. 4, Bandung',
    contact: 'Bapak Hendra Wijaya',
    phone: '+62 22 7304567',
    email: 'info@smkn2bandung.sch.id',
    students: 890,
    currentPowerCost: 38000000,
    justification: 'Technical school needs power for workshops and labs.',
    documents: ['incomplete_documents.pdf'],
    rejectionReason: 'Incomplete documentation - missing site assessment and authorization',
  },
];

const pipelineStats = {
  totalApplications: 45,
  pending: 18,
  underReview: 12,
  approved: 10,
  rejected: 5,
  totalCapacity: 1250,
  totalBudget: 10000000000,
  allocatedBudget: 6800000000,
};

export const ApplicationsDistribution: React.FC = () => {
  const [selectedApplication, setSelectedApplication] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showApprovalDialog, setShowApprovalDialog] = useState(false);
  const [approvalNotes, setApprovalNotes] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'rejected':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      case 'under-review':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'pending':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'default';
      case 'low':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const handleApprove = () => {
    toast.success(`Application ${selectedApplication.id} approved successfully`);
    setShowApprovalDialog(false);
    setSelectedApplication(null);
    setApprovalNotes('');
  };

  const handleReject = () => {
    toast.error(`Application ${selectedApplication.id} rejected`);
    setShowApprovalDialog(false);
    setSelectedApplication(null);
    setApprovalNotes('');
  };

  const filteredApplications = applications.filter((app) => {
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    const matchesSearch =
      app.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2">
          Applications & Distribution
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage solar installation requests and resource allocation
        </p>
      </div>

      {/* Pipeline Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-2 border-amber-200 dark:border-amber-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Pending Review</h3>
            <p className="text-3xl text-gray-900 dark:text-white mb-1">{pipelineStats.pending}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Awaiting decision</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Under Review</h3>
            <p className="text-3xl text-gray-900 dark:text-white mb-1">{pipelineStats.underReview}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Being evaluated</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Approved</h3>
            <p className="text-3xl text-gray-900 dark:text-white mb-1">{pipelineStats.approved}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Ready for installation</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Capacity</h3>
            <p className="text-3xl text-gray-900 dark:text-white mb-1">{pipelineStats.totalCapacity}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">kW requested</p>
          </CardContent>
        </Card>
      </div>

      {/* Budget Overview */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            Budget Allocation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Allocated Budget</span>
                <span className="text-sm text-gray-900 dark:text-white">
                  Rp {(pipelineStats.allocatedBudget / 1000000000).toFixed(1)}B / Rp {(pipelineStats.totalBudget / 1000000000).toFixed(1)}B
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-green-500 h-3 rounded-full"
                  style={{ width: `${(pipelineStats.allocatedBudget / pipelineStats.totalBudget) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                Remaining: Rp {((pipelineStats.totalBudget - pipelineStats.allocatedBudget) / 1000000000).toFixed(1)}B
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Applications List */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Installation Applications</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="mb-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by organization or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            <div className="flex gap-2 flex-wrap">
              <Badge
                variant={filterStatus === 'all' ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setFilterStatus('all')}
              >
                All ({applications.length})
              </Badge>
              <Badge
                variant={filterStatus === 'pending' ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setFilterStatus('pending')}
              >
                Pending ({applications.filter((a) => a.status === 'pending').length})
              </Badge>
              <Badge
                variant={filterStatus === 'under-review' ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setFilterStatus('under-review')}
              >
                Under Review ({applications.filter((a) => a.status === 'under-review').length})
              </Badge>
              <Badge
                variant={filterStatus === 'approved' ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setFilterStatus('approved')}
              >
                Approved ({applications.filter((a) => a.status === 'approved').length})
              </Badge>
              <Badge
                variant={filterStatus === 'rejected' ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setFilterStatus('rejected')}
              >
                Rejected ({applications.filter((a) => a.status === 'rejected').length})
              </Badge>
            </div>
          </div>

          {/* Applications */}
          <div className="space-y-3">
            {filteredApplications.map((app) => (
              <div
                key={app.id}
                className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors border-l-4"
                style={{
                  borderLeftColor:
                    app.status === 'approved'
                      ? '#10b981'
                      : app.status === 'rejected'
                      ? '#ef4444'
                      : app.status === 'under-review'
                      ? '#3b82f6'
                      : '#f59e0b',
                }}
                onClick={() => setSelectedApplication(app)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-gray-900 dark:text-white">{app.organization}</h3>
                      <Badge variant={getPriorityColor(app.priority)} className="text-xs">
                        {app.priority}
                      </Badge>
                      <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                        <FileText className="w-4 h-4" />
                        <span>{app.id}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                        <Building2 className="w-4 h-4" />
                        <span>{app.type}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                        <Zap className="w-4 h-4" />
                        <span>{app.requestedCapacity} kW</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span>{app.submittedDate}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="text-sm text-gray-900 dark:text-white">
                      Rp {(app.estimatedCost / 1000000).toFixed(0)}M
                    </p>
                    <Button variant="ghost" size="sm" className="mt-2">
                      <Eye className="w-4 h-4 mr-1" />
                      Review
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Application Detail Modal */}
      <Dialog open={!!selectedApplication} onOpenChange={() => setSelectedApplication(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedApplication?.organization}
              <Badge className={getStatusColor(selectedApplication?.status)}>
                {selectedApplication?.status}
              </Badge>
            </DialogTitle>
          </DialogHeader>
          {selectedApplication && (
            <div className="space-y-6">
              {/* Application Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Application ID</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedApplication.id}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Organization Type</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedApplication.type}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Contact Person</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedApplication.contact}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Phone</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedApplication.phone}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Email</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedApplication.email}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Requested Capacity</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedApplication.requestedCapacity} kW</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Estimated Cost</Label>
                    <p className="text-sm text-gray-900 dark:text-white">
                      Rp {(selectedApplication.estimatedCost / 1000000).toFixed(0)}M
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Current Annual Power Cost</Label>
                    <p className="text-sm text-gray-900 dark:text-white">
                      Rp {(selectedApplication.currentPowerCost / 1000000).toFixed(0)}M
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">
                      {selectedApplication.type === 'School' ? 'Students' : 'Employees'}
                    </Label>
                    <p className="text-sm text-gray-900 dark:text-white">
                      {selectedApplication.students || selectedApplication.employees}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Submitted Date</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedApplication.submittedDate}</p>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-xs text-gray-600 dark:text-gray-400">Location</Label>
                <p className="text-sm text-gray-900 dark:text-white flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {selectedApplication.location}
                </p>
              </div>

              <div>
                <Label className="text-xs text-gray-600 dark:text-gray-400">Justification</Label>
                <p className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 p-3 rounded">
                  {selectedApplication.justification}
                </p>
              </div>

              {selectedApplication.rejectionReason && (
                <div>
                  <Label className="text-xs text-red-600 dark:text-red-400">Rejection Reason</Label>
                  <p className="text-sm text-gray-700 dark:text-gray-300 bg-red-50 dark:bg-red-900/20 p-3 rounded border border-red-200 dark:border-red-900">
                    {selectedApplication.rejectionReason}
                  </p>
                </div>
              )}

              <div>
                <Label className="text-xs text-gray-600 dark:text-gray-400 mb-2 block">
                  Documents ({selectedApplication.documents.length})
                </Label>
                <div className="space-y-2">
                  {selectedApplication.documents.map((doc: string, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded"
                    >
                      <span className="text-sm text-gray-900 dark:text-white">{doc}</span>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {selectedApplication.status === 'pending' && (
                <div className="flex gap-2">
                  <Button
                    className="flex-1 bg-gradient-to-r from-green-500 to-green-600"
                    onClick={() => setShowApprovalDialog(true)}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve Application
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => setShowApprovalDialog(true)}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject Application
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Approval Dialog */}
      <Dialog open={showApprovalDialog} onOpenChange={setShowApprovalDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review Application</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="notes">Decision Notes</Label>
              <Textarea
                id="notes"
                placeholder="Add comments or conditions..."
                value={approvalNotes}
                onChange={(e) => setApprovalNotes(e.target.value)}
                rows={4}
                className="mt-1.5"
              />
            </div>
          </div>
          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowApprovalDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleReject}>
              Reject
            </Button>
            <Button className="bg-gradient-to-r from-green-500 to-green-600" onClick={handleApprove}>
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
