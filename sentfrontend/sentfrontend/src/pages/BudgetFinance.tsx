import React, { useState } from 'react';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  PieChart as PieChartIcon,
  BarChart3,
  Calendar,
  Download,
  Filter,
  Building2,
  Zap,
  Leaf,
  Clock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Mock data
const budgetOverview = {
  totalBudget: 10000000000, // 10B IDR
  allocated: 6800000000, // 6.8B IDR
  spent: 4250000000, // 4.25B IDR
  committed: 2550000000, // 2.55B IDR
  available: 3200000000, // 3.2B IDR
  installationsCompleted: 42,
  installationsInProgress: 6,
  avgCostPerKW: 8000000, // 8M per kW
  totalCapacityInstalled: 1247.5,
};

const monthlySpending = [
  { month: 'Jan', budget: 500, spent: 420, committed: 60 },
  { month: 'Feb', budget: 500, spent: 480, committed: 20 },
  { month: 'Mar', budget: 500, spent: 510, committed: 0 },
  { month: 'Apr', budget: 500, spent: 380, committed: 90 },
  { month: 'May', budget: 500, spent: 450, committed: 40 },
  { month: 'Jun', budget: 500, spent: 520, committed: 0 },
  { month: 'Jul', budget: 500, spent: 410, committed: 70 },
  { month: 'Aug', budget: 500, spent: 490, committed: 10 },
  { month: 'Sep', budget: 500, spent: 370, committed: 100 },
  { month: 'Oct', budget: 500, spent: 460, committed: 30 },
  { month: 'Nov', budget: 500, spent: 440, committed: 50 },
  { month: 'Dec', budget: 500, spent: 320, committed: 80 },
];

const categoryBreakdown = [
  { name: 'Equipment & Panels', value: 2550, color: '#10b981' },
  { name: 'Installation Labor', value: 850, color: '#3b82f6' },
  { name: 'Maintenance', value: 320, color: '#f59e0b' },
  { name: 'Training & Education', value: 180, color: '#8b5cf6' },
  { name: 'Administrative', value: 150, color: '#6b7280' },
  { name: 'Monitoring Systems', value: 200, color: '#06b6d4' },
];

const installationCosts = [
  {
    id: 'INST-001',
    organization: 'SMAN 1 Bandung',
    type: 'School',
    capacity: 28.5,
    totalCost: 228000000,
    status: 'Completed',
    date: '2024-03-15',
    breakdown: {
      equipment: 160000000,
      installation: 45000000,
      permits: 8000000,
      monitoring: 15000000,
    },
  },
  {
    id: 'INST-002',
    organization: 'PT Mitra Sejahtera',
    type: 'SME',
    capacity: 40,
    totalCost: 320000000,
    status: 'In Progress',
    date: '2024-11-10',
    breakdown: {
      equipment: 240000000,
      installation: 55000000,
      permits: 10000000,
      monitoring: 15000000,
    },
  },
  {
    id: 'INST-003',
    organization: 'SMK Negeri 4 Bandung',
    type: 'School',
    capacity: 24.2,
    totalCost: 193600000,
    status: 'Completed',
    date: '2024-06-20',
    breakdown: {
      equipment: 145000000,
      installation: 35000000,
      permits: 6600000,
      monitoring: 7000000,
    },
  },
];

const savingsData = [
  { month: 'Jan', energySavings: 120, costSavings: 180, co2Reduction: 15 },
  { month: 'Feb', energySavings: 135, costSavings: 205, co2Reduction: 17 },
  { month: 'Mar', energySavings: 145, costSavings: 220, co2Reduction: 18 },
  { month: 'Apr', energySavings: 140, costSavings: 210, co2Reduction: 17.5 },
  { month: 'May', energySavings: 155, costSavings: 235, co2Reduction: 19 },
  { month: 'Jun', energySavings: 160, costSavings: 245, co2Reduction: 20 },
  { month: 'Jul', energySavings: 165, costSavings: 250, co2Reduction: 21 },
  { month: 'Aug', energySavings: 170, costSavings: 260, co2Reduction: 21.5 },
  { month: 'Sep', energySavings: 155, costSavings: 240, co2Reduction: 19.5 },
  { month: 'Oct', energySavings: 160, costSavings: 245, co2Reduction: 20 },
  { month: 'Nov', energySavings: 175, costSavings: 265, co2Reduction: 22 },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#6b7280', '#06b6d4'];

export const BudgetFinance: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('2024');

  const formatCurrency = (value: number) => {
    if (value >= 1000000000) {
      return `Rp ${(value / 1000000000).toFixed(1)}B`;
    } else if (value >= 1000000) {
      return `Rp ${(value / 1000000).toFixed(0)}M`;
    }
    return `Rp ${value.toLocaleString()}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'In Progress':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Pending':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2">
            Budget & Finance
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Financial oversight and budget allocation tracking
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
          </select>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Budget Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-2 border-emerald-200 dark:border-emerald-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Budget</h3>
            <p className="text-2xl text-gray-900 dark:text-white mb-1">
              {formatCurrency(budgetOverview.totalBudget)}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Fiscal year {selectedPeriod}</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200 dark:border-blue-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Spent</h3>
            <p className="text-2xl text-gray-900 dark:text-white mb-1">
              {formatCurrency(budgetOverview.spent)}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {((budgetOverview.spent / budgetOverview.totalBudget) * 100).toFixed(1)}% of budget
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Committed</h3>
            <p className="text-2xl text-gray-900 dark:text-white mb-1">
              {formatCurrency(budgetOverview.committed)}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Approved pending payment</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 dark:border-green-900/50">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Available</h3>
            <p className="text-2xl text-gray-900 dark:text-white mb-1">
              {formatCurrency(budgetOverview.available)}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {((budgetOverview.available / budgetOverview.totalBudget) * 100).toFixed(1)}% remaining
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Budget Progress */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Budget Utilization</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Spent</span>
                <span className="text-sm text-gray-900 dark:text-white">
                  {formatCurrency(budgetOverview.spent)} ({((budgetOverview.spent / budgetOverview.totalBudget) * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full"
                  style={{ width: `${(budgetOverview.spent / budgetOverview.totalBudget) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Committed</span>
                <span className="text-sm text-gray-900 dark:text-white">
                  {formatCurrency(budgetOverview.committed)} ({((budgetOverview.committed / budgetOverview.totalBudget) * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-amber-500 to-amber-600 h-3 rounded-full"
                  style={{ width: `${(budgetOverview.committed / budgetOverview.totalBudget) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Available</span>
                <span className="text-sm text-gray-900 dark:text-white">
                  {formatCurrency(budgetOverview.available)} ({((budgetOverview.available / budgetOverview.totalBudget) * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full"
                  style={{ width: `${(budgetOverview.available / budgetOverview.totalBudget) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="spending" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="spending">Spending Trends</TabsTrigger>
          <TabsTrigger value="breakdown">Category Breakdown</TabsTrigger>
          <TabsTrigger value="installations">Installation Costs</TabsTrigger>
          <TabsTrigger value="roi">ROI & Savings</TabsTrigger>
        </TabsList>

        {/* Spending Trends */}
        <TabsContent value="spending" className="space-y-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Monthly Spending Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={monthlySpending}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                    formatter={(value) => `Rp ${value}M`}
                  />
                  <Legend />
                  <Bar dataKey="budget" fill="#6b7280" name="Budget (M)" />
                  <Bar dataKey="spent" fill="#3b82f6" name="Spent (M)" />
                  <Bar dataKey="committed" fill="#f59e0b" name="Committed (M)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Category Breakdown */}
        <TabsContent value="breakdown" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryBreakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `Rp ${value}M`} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle>Category Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categoryBreakdown.map((category, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: category.color }}
                        />
                        <span className="text-sm text-gray-900 dark:text-white">{category.name}</span>
                      </div>
                      <span className="text-sm text-gray-900 dark:text-white">
                        Rp {category.value}M
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Installation Costs */}
        <TabsContent value="installations" className="space-y-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Installation Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {installationCosts.map((inst) => (
                  <div key={inst.id} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-gray-900 dark:text-white">{inst.organization}</h3>
                          <Badge className={getStatusColor(inst.status)}>{inst.status}</Badge>
                          <Badge variant="outline">{inst.type}</Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            {inst.capacity} kW
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {inst.date}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl text-gray-900 dark:text-white">
                          {formatCurrency(inst.totalCost)}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {formatCurrency(inst.totalCost / inst.capacity)}/kW
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div className="p-2 bg-white dark:bg-gray-900 rounded">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Equipment</p>
                        <p className="text-gray-900 dark:text-white">
                          {formatCurrency(inst.breakdown.equipment)}
                        </p>
                      </div>
                      <div className="p-2 bg-white dark:bg-gray-900 rounded">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Installation</p>
                        <p className="text-gray-900 dark:text-white">
                          {formatCurrency(inst.breakdown.installation)}
                        </p>
                      </div>
                      <div className="p-2 bg-white dark:bg-gray-900 rounded">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Permits</p>
                        <p className="text-gray-900 dark:text-white">
                          {formatCurrency(inst.breakdown.permits)}
                        </p>
                      </div>
                      <div className="p-2 bg-white dark:bg-gray-900 rounded">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Monitoring</p>
                        <p className="text-gray-900 dark:text-white">
                          {formatCurrency(inst.breakdown.monitoring)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ROI & Savings */}
        <TabsContent value="roi" className="space-y-6">
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Return on Investment & Environmental Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={savingsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis yAxisId="left" stroke="#9ca3af" />
                  <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="energySavings"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Energy Savings (MWh)"
                  />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="costSavings"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Cost Savings (M IDR)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="co2Reduction"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    name="CO₂ Reduction (tons)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-2 border-emerald-200 dark:border-emerald-900/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-gray-900 dark:text-white">Total Energy Saved</h3>
                </div>
                <p className="text-3xl text-gray-900 dark:text-white mb-1">1,745 MWh</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Since program start</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 dark:border-blue-900/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-gray-900 dark:text-white">Cost Savings</h3>
                </div>
                <p className="text-3xl text-gray-900 dark:text-white mb-1">Rp 2.6B</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Cumulative savings</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200 dark:border-amber-900/50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-gray-900 dark:text-white">CO₂ Avoided</h3>
                </div>
                <p className="text-3xl text-gray-900 dark:text-white mb-1">218 tons</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Environmental impact</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
