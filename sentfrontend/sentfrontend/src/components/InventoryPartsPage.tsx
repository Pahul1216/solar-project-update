import React, { useState } from 'react';
import {
  Package,
  Search,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingDown,
  Plus,
  Minus,
  FileText,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useLanguage } from '../contexts/LanguageContext';

interface InventoryItem {
  id: string;
  name: string;
  category: 'panel' | 'inverter' | 'cable' | 'connector' | 'mounting' | 'monitoring' | 'other';
  sku: string;
  quantity: number;
  minQuantity: number;
  unit: string;
  location: string;
  status: 'available' | 'low-stock' | 'out-of-stock' | 'reserved';
  reservedQuantity?: number;
  lastRestocked?: string;
}

interface PartsUsage {
  id: string;
  jobId: string;
  customer: string;
  date: string;
  parts: { name: string; quantity: number; unit: string }[];
  technician: string;
}

const inventoryItems: InventoryItem[] = [
  {
    id: 'INV-001',
    name: 'Solar Panel 450W Mono',
    category: 'panel',
    sku: 'SP-450-M',
    quantity: 24,
    minQuantity: 10,
    unit: 'pcs',
    location: 'Warehouse A-1',
    status: 'available',
  },
  {
    id: 'INV-002',
    name: 'String Inverter 5kW',
    category: 'inverter',
    sku: 'INV-5K-S',
    quantity: 3,
    minQuantity: 5,
    unit: 'pcs',
    location: 'Warehouse A-2',
    status: 'low-stock',
  },
  {
    id: 'INV-003',
    name: 'DC Cable 6mm² Black (per meter)',
    category: 'cable',
    sku: 'DC-6B',
    quantity: 450,
    minQuantity: 200,
    unit: 'meters',
    location: 'Warehouse B-1',
    status: 'available',
  },
  {
    id: 'INV-004',
    name: 'MC4 Connector Pairs',
    category: 'connector',
    sku: 'MC4-P',
    quantity: 0,
    minQuantity: 50,
    unit: 'pairs',
    location: 'Warehouse B-2',
    status: 'out-of-stock',
  },
  {
    id: 'INV-005',
    name: 'Aluminum Mounting Rail 4m',
    category: 'mounting',
    sku: 'AL-RAIL-4',
    quantity: 48,
    minQuantity: 20,
    unit: 'pcs',
    location: 'Warehouse C-1',
    status: 'available',
  },
  {
    id: 'INV-006',
    name: 'WiFi Monitoring Device',
    category: 'monitoring',
    sku: 'MON-WIFI',
    quantity: 8,
    minQuantity: 10,
    unit: 'pcs',
    location: 'Warehouse A-3',
    status: 'low-stock',
    reservedQuantity: 2,
  },
  {
    id: 'INV-007',
    name: 'Junction Box IP65',
    category: 'other',
    sku: 'JB-IP65',
    quantity: 15,
    minQuantity: 10,
    unit: 'pcs',
    location: 'Warehouse B-3',
    status: 'available',
  },
];

const partsUsage: PartsUsage[] = [
  {
    id: 'PU-001',
    jobId: 'J-2024-1145',
    customer: 'SMK Negeri 4 Bandung',
    date: '2024-11-24',
    parts: [
      { name: 'DC Cable 6mm² Black', quantity: 15, unit: 'meters' },
      { name: 'MC4 Connector Pairs', quantity: 8, unit: 'pairs' },
    ],
    technician: 'Budi Santoso',
  },
  {
    id: 'PU-002',
    jobId: 'J-2024-1142',
    customer: 'UD Sejahtera Abadi',
    date: '2024-11-23',
    parts: [
      { name: 'WiFi Monitoring Device', quantity: 1, unit: 'pcs' },
    ],
    technician: 'Budi Santoso',
  },
  {
    id: 'PU-003',
    jobId: 'J-2024-1138',
    customer: 'SMA Negeri 3 Cimahi',
    date: '2024-11-22',
    parts: [
      { name: 'Solar Panel 450W Mono', quantity: 2, unit: 'pcs' },
      { name: 'DC Cable 6mm² Black', quantity: 8, unit: 'meters' },
      { name: 'Junction Box IP65', quantity: 1, unit: 'pcs' },
    ],
    technician: 'Budi Santoso',
  },
];

export const InventoryPartsPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'border-green-500 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20';
      case 'low-stock':
        return 'border-yellow-500 text-yellow-700 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20';
      case 'out-of-stock':
        return 'border-red-500 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20';
      case 'reserved':
        return 'border-blue-500 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20';
      default:
        return 'border-gray-500 text-gray-700 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'panel':
        return 'border-blue-500 text-blue-700 dark:text-blue-400';
      case 'inverter':
        return 'border-purple-500 text-purple-700 dark:text-purple-400';
      case 'cable':
        return 'border-orange-500 text-orange-700 dark:text-orange-400';
      case 'connector':
        return 'border-cyan-500 text-cyan-700 dark:text-cyan-400';
      case 'mounting':
        return 'border-green-500 text-green-700 dark:text-green-400';
      case 'monitoring':
        return 'border-purple-500 text-purple-700 dark:text-purple-400';
      default:
        return 'border-gray-500 text-gray-700 dark:text-gray-400';
    }
  };

  const filteredItems = inventoryItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = inventoryItems.filter((item) => item.status === 'low-stock' || item.status === 'out-of-stock');
  const availableItems = inventoryItems.filter((item) => item.status === 'available');
  const reservedItems = inventoryItems.filter((item) => item.reservedQuantity && item.reservedQuantity > 0);

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-gray-900 dark:text-white mb-2">Inventory & Parts</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track available parts, usage history, and stock levels
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <Card className="border-2 border-green-200 dark:border-green-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{availableItems.length}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Available Items</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-yellow-200 dark:border-yellow-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                <TrendingDown className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{lowStockItems.length}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Low Stock Alerts</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{reservedItems.length}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Reserved Items</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-900">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <p className="text-gray-900 dark:text-white mb-1">{partsUsage.length}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Usage Records</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="inventory" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="inventory">
            <Package className="w-4 h-4 mr-2" />
            Inventory
          </TabsTrigger>
          <TabsTrigger value="usage">
            <FileText className="w-4 h-4 mr-2" />
            Parts Usage
          </TabsTrigger>
        </TabsList>

        {/* Inventory Tab */}
        <TabsContent value="inventory" className="space-y-4">
          {/* Search and Filter */}
          <Card className="border-2">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search by name or SKU..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant={selectedCategory === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory('all')}
                    className={selectedCategory === 'all' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                  >
                    All
                  </Button>
                  {['panel', 'inverter', 'cable', 'connector', 'mounting', 'monitoring'].map((cat) => (
                    <Button
                      key={cat}
                      variant={selectedCategory === cat ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedCategory(cat)}
                      className={selectedCategory === cat ? 'bg-blue-600 hover:bg-blue-700' : ''}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Inventory Items */}
          <div className="space-y-3">
            {filteredItems.map((item) => (
              <Card key={item.id} className="border-2 hover:border-blue-400 dark:hover:border-blue-600 transition-all">
                <CardContent className="pt-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h3 className="text-sm text-gray-900 dark:text-white">{item.name}</h3>
                        <Badge variant="outline" className={getCategoryColor(item.category)}>
                          {item.category.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(item.status)}>
                          {item.status === 'available' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {item.status === 'low-stock' && <AlertTriangle className="w-3 h-3 mr-1" />}
                          {item.status === 'out-of-stock' && <AlertTriangle className="w-3 h-3 mr-1" />}
                          {item.status.replace('-', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">SKU</p>
                          <p className="text-gray-900 dark:text-white">{item.sku}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Quantity</p>
                          <p className="text-gray-900 dark:text-white">
                            {item.quantity} {item.unit}
                            {item.reservedQuantity && item.reservedQuantity > 0 && (
                              <span className="text-blue-600 dark:text-blue-400 ml-1">
                                ({item.reservedQuantity} reserved)
                              </span>
                            )}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Min. Quantity</p>
                          <p className="text-gray-900 dark:text-white">
                            {item.minQuantity} {item.unit}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Location</p>
                          <p className="text-gray-900 dark:text-white">{item.location}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm">
                        <Minus className="w-3 h-3 mr-1" />
                        Use
                      </Button>
                      <Button variant="outline" size="sm">
                        <Plus className="w-3 h-3 mr-1" />
                        Request Restock
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Usage Tab */}
        <TabsContent value="usage" className="space-y-4">
          {partsUsage.map((usage) => (
            <Card key={usage.id} className="border-2">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                  <div>
                    <CardTitle className="text-base">{usage.customer}</CardTitle>
                    <CardDescription>
                      Job ID: {usage.jobId} • {new Date(usage.date).toLocaleDateString('id-ID')} • {usage.technician}
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View Job
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {usage.parts.map((part, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Package className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        <span className="text-sm text-gray-900 dark:text-white">{part.name}</span>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {part.quantity} {part.unit}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};
