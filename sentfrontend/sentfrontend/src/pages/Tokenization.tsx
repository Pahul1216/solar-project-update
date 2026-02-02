import React, { useState } from 'react';
import { Coins, TrendingUp, ArrowUpRight, ArrowDownRight, Gift, Award, Share2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

interface Transaction {
  id: string;
  type: 'earn' | 'share' | 'redeem';
  amount: number;
  description: string;
  timestamp: string;
  recipient?: string;
}

const transactions: Transaction[] = [
  {
    id: '1',
    type: 'earn',
    amount: 125,
    description: 'Monthly generation reward',
    timestamp: '2024-10-01 09:00',
  },
  {
    id: '2',
    type: 'share',
    amount: -50,
    description: 'Shared with SMK Negeri 2 Bandung',
    timestamp: '2024-10-05 14:30',
    recipient: 'SMK Negeri 2 Bandung',
  },
  {
    id: '3',
    type: 'earn',
    amount: 80,
    description: 'Efficiency bonus',
    timestamp: '2024-10-10 11:15',
  },
  {
    id: '4',
    type: 'redeem',
    amount: -100,
    description: 'Redeemed for equipment upgrade',
    timestamp: '2024-10-15 16:45',
  },
  {
    id: '5',
    type: 'earn',
    amount: 45,
    description: 'Community contribution',
    timestamp: '2024-10-20 10:00',
  },
  {
    id: '6',
    type: 'share',
    amount: -30,
    description: 'Shared with local community center',
    timestamp: '2024-10-22 13:20',
  },
];

const leaderboard = [
  { rank: 1, name: 'SMA Negeri 3 Bandung', credits: 2847, badge: 'Gold' },
  { rank: 2, name: 'Green Energy SME', credits: 2635, badge: 'Gold' },
  { rank: 3, name: 'SMA Negeri 1 Bandung', credits: 2124, badge: 'Silver' },
  { rank: 4, name: 'SMK Negeri 5 Cimahi', credits: 1989, badge: 'Silver' },
  { rank: 5, name: 'Tech Solutions Ltd', credits: 1756, badge: 'Bronze' },
];

export const Tokenization: React.FC = () => {
  const { t } = useLanguage();
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [redeemDialogOpen, setRedeemDialogOpen] = useState(false);

  const totalBalance = 847;
  const monthlyEarned = 250;
  const monthlyShared = 80;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 dark:text-white">{t('tokens')}</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Manage your energy credits and share with the community
        </p>
      </div>

      {/* Wallet Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2 border-yellow-200 dark:border-yellow-900 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              Total Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-gray-900 dark:text-white">{totalBalance}</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">credits</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              ≈ {(totalBalance * 2.5).toFixed(2)} kWh
            </p>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              This Month Earned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-gray-900 dark:text-white">{monthlyEarned}</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">credits</span>
            </div>
            <p className="text-xs text-green-600 dark:text-green-400 mt-2">+18% from last month</p>
          </CardContent>
        </Card>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Share2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              This Month Shared
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-gray-900 dark:text-white">{monthlyShared}</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">credits</span>
            </div>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
              Supporting 3 organizations
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-blue-400 to-indigo-500 hover:from-blue-500 hover:to-indigo-600 text-white">
                  <Share2 className="w-4 h-4 mr-2" />
                  {t('shareEnergy')}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Share Energy Credits</DialogTitle>
                  <DialogDescription>
                    Transfer credits to schools, SMEs, or community organizations
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="recipient">Recipient</Label>
                    <Select>
                      <SelectTrigger id="recipient">
                        <SelectValue placeholder="Select recipient" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="school1">SMA Negeri 2 Bandung</SelectItem>
                        <SelectItem value="school2">SMK Negeri 5 Cimahi</SelectItem>
                        <SelectItem value="sme1">Local Community Center</SelectItem>
                        <SelectItem value="sme2">Green Energy Co-op</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="amount">Amount (credits)</Label>
                    <Input id="amount" type="number" placeholder="50" max={totalBalance} />
                  </div>
                  <div>
                    <Label htmlFor="message">Message (optional)</Label>
                    <Input id="message" placeholder="Supporting your solar journey!" />
                  </div>
                  <Button
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white"
                    onClick={() => setShareDialogOpen(false)}
                  >
                    Share Credits
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={redeemDialogOpen} onOpenChange={setRedeemDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Gift className="w-4 h-4 mr-2" />
                  {t('redeemCredits')}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Redeem Credits</DialogTitle>
                  <DialogDescription>
                    Exchange credits for equipment, services, or discounts
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    <div className="p-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-yellow-400 cursor-pointer transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-900 dark:text-white">Panel Cleaning Service</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Professional maintenance</p>
                        </div>
                        <Badge>150 credits</Badge>
                      </div>
                    </div>
                    <div className="p-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-yellow-400 cursor-pointer transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-900 dark:text-white">Equipment Upgrade</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Inverter or optimizer</p>
                        </div>
                        <Badge>500 credits</Badge>
                      </div>
                    </div>
                    <div className="p-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:border-yellow-400 cursor-pointer transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-900 dark:text-white">Electricity Bill Discount</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">10% off next month</p>
                        </div>
                        <Badge>100 credits</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>Recent credit activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      tx.type === 'earn'
                        ? 'bg-green-100 dark:bg-green-900/30'
                        : tx.type === 'share'
                        ? 'bg-blue-100 dark:bg-blue-900/30'
                        : 'bg-purple-100 dark:bg-purple-900/30'
                    }`}
                  >
                    {tx.type === 'earn' ? (
                      <ArrowDownRight className="w-5 h-5 text-green-600 dark:text-green-400" />
                    ) : tx.type === 'share' ? (
                      <ArrowUpRight className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <Gift className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-gray-900 dark:text-white">{tx.description}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{tx.timestamp}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`${
                      tx.amount > 0
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-gray-900 dark:text-white'
                    }`}
                  >
                    {tx.amount > 0 ? '+' : ''}
                    {tx.amount}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">credits</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Monthly Leaderboard */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            Monthly Leaderboard
          </CardTitle>
          <CardDescription>Top contributors this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {leaderboard.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center justify-between p-4 rounded-xl border-2 ${
                  entry.rank <= 3
                    ? 'bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200 dark:border-yellow-800'
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      entry.rank === 1
                        ? 'bg-yellow-400 text-white'
                        : entry.rank === 2
                        ? 'bg-gray-300 text-gray-700'
                        : entry.rank === 3
                        ? 'bg-orange-400 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {entry.rank}
                  </div>
                  <div>
                    <p className="text-sm text-gray-900 dark:text-white">{entry.name}</p>
                    <Badge
                      variant="outline"
                      className={
                        entry.badge === 'Gold'
                          ? 'border-yellow-500 text-yellow-700 dark:text-yellow-400'
                          : entry.badge === 'Silver'
                          ? 'border-gray-400 text-gray-700 dark:text-gray-400'
                          : 'border-orange-500 text-orange-700 dark:text-orange-400'
                      }
                    >
                      {entry.badge}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-gray-900 dark:text-white">{entry.credits}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">credits</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
