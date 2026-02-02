import React, { useState } from 'react';
import {
  Users,
  Building2,
  UserPlus,
  Search,
  Filter,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Zap,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Shield,
  Download,
  Upload,
  Eye,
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
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { toast } from 'sonner@2.0.3';

// Mock data
const registeredUsers = [
  {
    id: 'ORG-001',
    name: 'SMAN 1 Bandung',
    type: 'School',
    status: 'active',
    registeredDate: '2023-05-15',
    contactPerson: 'Ibu Siti Rahmawati',
    email: 'kepala@sman1bandung.sch.id',
    phone: '+62 22 4207123',
    location: 'Jl. Ir. H. Juanda No. 93, Bandung',
    installedCapacity: 28.5,
    students: 1200,
    assignedTechnician: 'Budi Santoso',
    lastMaintenance: '2024-11-15',
    systemHealth: 98,
  },
  {
    id: 'ORG-002',
    name: 'SMK Negeri 4 Bandung',
    type: 'School',
    status: 'active',
    registeredDate: '2023-06-20',
    contactPerson: 'Bapak Ahmad Fauzi',
    email: 'info@smkn4bandung.sch.id',
    phone: '+62 22 7304567',
    location: 'Jl. Kliningan No. 6, Bandung',
    installedCapacity: 24.2,
    students: 890,
    assignedTechnician: 'Siti Nurhaliza',
    lastMaintenance: '2024-11-10',
    systemHealth: 95,
  },
  {
    id: 'ORG-003',
    name: 'PT Maju Jaya',
    type: 'SME',
    status: 'active',
    registeredDate: '2023-07-10',
    contactPerson: 'Bapak Rudi Hartono',
    email: 'rudi@majujaya.com',
    phone: '+62 811 2233 4455',
    location: 'Jl. Soekarno Hatta No. 456, Bandung',
    installedCapacity: 15.3,
    employees: 75,
    assignedTechnician: 'Ahmad Fauzi',
    lastMaintenance: '2024-10-20',
    systemHealth: 85,
  },
  {
    id: 'ORG-004',
    name: 'CV Teknik Mandiri',
    type: 'SME',
    status: 'pending',
    registeredDate: '2024-11-18',
    contactPerson: 'Ibu Dewi Kusuma',
    email: 'dewi@teknikmandiri.co.id',
    phone: '+62 812 5566 7788',
    location: 'Kawasan Industri Majalaya',
    installedCapacity: 0,
    employees: 45,
    assignedTechnician: null,
    lastMaintenance: null,
    systemHealth: 0,
  },
  {
    id: 'ORG-005',
    name: 'SMP Negeri 2 Bandung',
    type: 'School',
    status: 'inactive',
    registeredDate: '2023-04-12',
    contactPerson: 'Bapak Hendra Wijaya',
    email: 'smpn2@bandung.sch.id',
    phone: '+62 22 6652341',
    location: 'Jl. Ronggowaluyo No. 8, Bandung',
    installedCapacity: 18.7,
    students: 720,
    assignedTechnician: 'Budi Santoso',
    lastMaintenance: '2024-09-15',
    systemHealth: 70,
  },
];

const technicians = [
  { id: 'TECH-001', name: 'Budi Santoso', assignedOrgs: 8, region: 'Region 1' },
  { id: 'TECH-002', name: 'Siti Nurhaliza', assignedOrgs: 10, region: 'Region 2' },
  { id: 'TECH-003', name: 'Ahmad Fauzi', assignedOrgs: 12, region: 'Region 3' },
  { id: 'TECH-004', name: 'Rina Kusuma', assignedOrgs: 6, region: 'Region 4' },
];

const registryStats = {
  totalOrganizations: 48,
  schools: 32,
  smes: 16,
  activeUsers: 42,
  pendingApproval: 6,
  totalCapacity: 1247.5,
};

export const UserRegistry: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newUser, setNewUser] = useState({
    name: '',
    type: 'School',
    contactPerson: '',
    email: '',
    phone: '',
    location: '',
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'inactive':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
      case 'pending':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  const handleAddUser = () => {
    toast.success(`Organization ${newUser.name} registered successfully`);
    setShowAddDialog(false);
    setNewUser({
      name: '',
      type: 'School',
      contactPerson: '',
      email: '',
      phone: '',
      location: '',
    });
  };

  const filteredUsers = registeredUsers.filter((user) => {
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    const matchesType = filterType === 'all' || user.type === filterType;
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.contactPerson.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2">
            User & Organization Registry
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage all registered schools and SMEs in the district
          </p>
        </div>
        <Button
          className="bg-gradient-to-r from-emerald-500 to-emerald-600"
          onClick={() => setShowAddDialog(true)}
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Register Organization
        </Button>
      </div>

      {/* Registry Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card className="border-2 border-emerald-200 dark:border-emerald-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Organizations</h3>
            <p className="text-3xl text-gray-900 dark:text-white">{registryStats.totalOrganizations}</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Schools</h3>
            <p className="text-3xl text-gray-900 dark:text-white">{registryStats.schools}</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">SMEs</h3>
            <p className="text-3xl text-gray-900 dark:text-white">{registryStats.smes}</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Users</h3>
            <p className="text-3xl text-gray-900 dark:text-white">{registryStats.activeUsers}</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Capacity</h3>
            <p className="text-3xl text-gray-900 dark:text-white">{registryStats.totalCapacity}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">kW installed</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="organizations" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="organizations">Organizations</TabsTrigger>
          <TabsTrigger value="technicians">Technicians</TabsTrigger>
        </TabsList>

        {/* Organizations Tab */}
        <TabsContent value="organizations" className="space-y-6">
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Registered Organizations</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Import
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="mb-6 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by name, ID, or contact..."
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
                    All Status
                  </Badge>
                  <Badge
                    variant={filterStatus === 'active' ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => setFilterStatus('active')}
                  >
                    Active
                  </Badge>
                  <Badge
                    variant={filterStatus === 'pending' ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => setFilterStatus('pending')}
                  >
                    Pending
                  </Badge>
                  <Badge
                    variant={filterStatus === 'inactive' ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => setFilterStatus('inactive')}
                  >
                    Inactive
                  </Badge>
                  <span className="text-gray-300 dark:text-gray-700">|</span>
                  <Badge
                    variant={filterType === 'all' ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => setFilterType('all')}
                  >
                    All Types
                  </Badge>
                  <Badge
                    variant={filterType === 'School' ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => setFilterType('School')}
                  >
                    Schools
                  </Badge>
                  <Badge
                    variant={filterType === 'SME' ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => setFilterType('SME')}
                  >
                    SMEs
                  </Badge>
                </div>
              </div>

              {/* Organizations List */}
              <div className="space-y-3">
                {filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                    onClick={() => setSelectedUser(user)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <Avatar className="w-12 h-12">
                          <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
                            {user.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-gray-900 dark:text-white">{user.name}</h3>
                            <Badge className={getStatusColor(user.status)}>{user.status}</Badge>
                            <Badge variant="outline">{user.type}</Badge>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center gap-1">
                              <Mail className="w-3 h-3" />
                              <span className="truncate">{user.email}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              <span>{user.phone}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Zap className="w-3 h-3" />
                              <span>{user.installedCapacity} kW</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              <span>{user.students || user.employees} {user.type === 'School' ? 'students' : 'employees'}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Technicians Tab */}
        <TabsContent value="technicians" className="space-y-6">
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Assigned Technicians</CardTitle>
                <Button variant="outline" size="sm">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Technician
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {technicians.map((tech) => (
                  <div
                    key={tech.id}
                    className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                          {tech.name.split(' ').map((n) => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-gray-900 dark:text-white">{tech.name}</p>
                        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                          <span>{tech.id}</span>
                          <span>•</span>
                          <span>{tech.region}</span>
                          <span>•</span>
                          <span>{tech.assignedOrgs} organizations</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">Active</Badge>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* User Detail Modal */}
      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedUser?.name}
              <Badge className={getStatusColor(selectedUser?.status)}>{selectedUser?.status}</Badge>
            </DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Organization ID</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedUser.id}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Type</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedUser.type}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Contact Person</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedUser.contactPerson}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Email</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedUser.email}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Phone</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedUser.phone}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Installed Capacity</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedUser.installedCapacity} kW</p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">System Health</Label>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                          style={{ width: `${selectedUser.systemHealth}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-900 dark:text-white">{selectedUser.systemHealth}%</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Assigned Technician</Label>
                    <p className="text-sm text-gray-900 dark:text-white">
                      {selectedUser.assignedTechnician || 'Not assigned'}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Last Maintenance</Label>
                    <p className="text-sm text-gray-900 dark:text-white">
                      {selectedUser.lastMaintenance || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-gray-600 dark:text-gray-400">Registered Date</Label>
                    <p className="text-sm text-gray-900 dark:text-white">{selectedUser.registeredDate}</p>
                  </div>
                </div>
              </div>
              <div>
                <Label className="text-xs text-gray-600 dark:text-gray-400">Location</Label>
                <p className="text-sm text-gray-900 dark:text-white flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {selectedUser.location}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Details
                </Button>
                <Button variant="outline" className="flex-1">
                  <Shield className="w-4 h-4 mr-2" />
                  Manage Access
                </Button>
                <Button variant="destructive" className="flex-1">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Deactivate
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add User Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Register New Organization</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="orgName">Organization Name *</Label>
                <Input
                  id="orgName"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  placeholder="e.g., SMAN 3 Bandung"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="orgType">Organization Type *</Label>
                <select
                  id="orgType"
                  value={newUser.type}
                  onChange={(e) => setNewUser({ ...newUser, type: e.target.value })}
                  className="mt-1.5 w-full h-9 rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="School">School</option>
                  <option value="SME">SME</option>
                </select>
              </div>
            </div>
            <div>
              <Label htmlFor="contactPerson">Contact Person *</Label>
              <Input
                id="contactPerson"
                value={newUser.contactPerson}
                onChange={(e) => setNewUser({ ...newUser, contactPerson: e.target.value })}
                placeholder="e.g., Ibu Siti Rahmawati"
                className="mt-1.5"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  placeholder="contact@organization.id"
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={newUser.phone}
                  onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                  placeholder="+62 812-3456-7890"
                  className="mt-1.5"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={newUser.location}
                onChange={(e) => setNewUser({ ...newUser, location: e.target.value })}
                placeholder="Full address"
                className="mt-1.5"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button
              className="bg-gradient-to-r from-emerald-500 to-emerald-600"
              onClick={handleAddUser}
            >
              Register Organization
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
