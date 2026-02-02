import React, { useState, useEffect } from 'react';
import { Coins, TrendingUp, ArrowUpRight, ArrowDownRight, Gift, Share2, DollarSign, FileText, Download, CreditCard, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import billingService from '../services/billingService';
import type { Transaction, Bill } from '../services/billingService';

export const BillingCredits = () => {
  const { t } = useLanguage();
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [redeemDialogOpen, setRedeemDialogOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'txn-1',
      type: 'earn',
      amount: 1250,
      description: 'Solar Generation Reward',
      timestamp: '2023-06-15 14:30:22',
      balanceAfter: 8750
    },
    {
      id: 'txn-2',
      type: 'transfer',
      amount: -500,
      description: 'Shared with Green Valley School',
      timestamp: '2023-06-12 09:15:45',
      balanceAfter: 7500,
      recipient: 'Green Valley School'
    },
    {
      id: 'txn-3',
      type: 'earn',
      amount: 980,
      description: 'Community Bonus',
      timestamp: '2023-06-10 16:42:18',
      balanceAfter: 8000
    },
    {
      id: 'txn-4',
      type: 'earn',
      amount: 1120,
      description: 'Peak Generation Bonus',
      timestamp: '2023-06-05 13:20:33',
      balanceAfter: 7020
    },
    {
      id: 'txn-5',
      type: 'transfer',
      amount: -300,
      description: 'Shared with Clean Energy Foundation',
      timestamp: '2023-06-01 11:05:12',
      balanceAfter: 5900,
      recipient: 'Clean Energy Foundation'
    }
  ]);
  const [bills, setBills] = useState<Bill[]>([
    {
      id: 'bill-1',
      date: '2023-06-01',
      type: 'electricity',
      amount: 450000,
      description: 'June 2023 Electricity Bill',
      status: 'paid'
    },
    {
      id: 'bill-2',
      date: '2023-05-01',
      type: 'electricity',
      amount: 520000,
      description: 'May 2023 Electricity Bill',
      status: 'paid'
    },
    {
      id: 'bill-3',
      date: '2023-04-01',
      type: 'electricity',
      amount: 380000,
      description: 'April 2023 Electricity Bill',
      status: 'paid'
    }
  ]);
  const [balance, setBalance] = useState(8750);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null as string | null);

  // Use dummy data instead of fetching from API
  useEffect(() => {
    // Set loading to false since we're using dummy data
    setLoading(false);
  }, []);

  const monthlyEarned = 3350;
    
  const monthlyShared = 800;

  // Add this line to define totalBalance
  const totalBalance = balance;

  if (loading) {
    return <div className="p-6">Loading billing data...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 dark:text-white">{t('billingCredits')}</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Manage your energy credits and billing
        </p>
      </div>

      <Tabs defaultValue="credits" className="space-y-4">
        <TabsList>
          <TabsTrigger value="credits">Energy Credits</TabsTrigger>
          <TabsTrigger value="billing">Billing & Payments</TabsTrigger>
        </TabsList>

        {/* Energy Credits Tab */}
        <TabsContent value="credits" className="space-y-4">
          {/* Wallet Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-2 border-purple-200 dark:border-purple-900 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Coins className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  Total Balance
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-baseline gap-2">
                  <span className="text-gray-900 dark:text-white text-2xl font-bold">{balance}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">credits</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  ≈ {(balance * 2.5).toFixed(2)} kWh
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-200 dark:border-green-900">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <ArrowUpRight className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Earned This Month
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-baseline gap-2">
                  <span className="text-gray-900 dark:text-white text-2xl font-bold">{monthlyEarned}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">credits</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  From generation rewards
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200 dark:border-blue-900">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <ArrowDownRight className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Shared This Month
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-baseline gap-2">
                  <span className="text-gray-900 dark:text-white text-2xl font-bold">{monthlyShared}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">credits</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Community contributions
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
              <DialogTrigger asChild>
                <button className="w-full h-24 flex flex-col items-center justify-center gap-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                  <Share2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">Share Credits</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">Support community members</span>
                </button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Share Energy Credits</DialogTitle>
                  <DialogDescription>
                    Transfer credits to support schools or community organizations
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <Label htmlFor="recipient">Recipient Organization</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select organization" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="school1">Green Valley School</SelectItem>
                        <SelectItem value="school2">Sunshine Elementary</SelectItem>
                        <SelectItem value="ngo1">Clean Energy Foundation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="amount">Amount (credits)</Label>
                    <Input id="amount" type="number" placeholder="Enter amount" />
                  </div>
                  <div>
                    <Label htmlFor="message">Message (optional)</Label>
                    <Input id="message" placeholder="Add a personal message" />
                  </div>
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors">
                    Send Credits
                  </button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={redeemDialogOpen} onOpenChange={setRedeemDialogOpen}>
              <DialogTrigger asChild>
                <button className="w-full h-24 flex flex-col items-center justify-center gap-2 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-300 dark:hover:border-purple-700 transition-colors">
                  <Gift className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  <span className="font-medium">Redeem Rewards</span>
                  <span className="text-xs text-gray-600 dark:text-gray-400">Exchange for benefits</span>
                </button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Redeem Energy Credits</DialogTitle>
                  <DialogDescription>
                    Exchange your credits for various rewards and benefits
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-3">
                    <button className="h-20 flex flex-col items-center justify-center gap-1 border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <DollarSign className="w-5 h-5" />
                      <span className="text-xs">Cash Back</span>
                    </button>
                    <button className="h-20 flex flex-col items-center justify-center gap-1 border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <CreditCard className="w-5 h-5" />
                      <span className="text-xs">Utility Credit</span>
                    </button>
                    <button className="h-20 flex flex-col items-center justify-center gap-1 border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-xs">Equipment Discount</span>
                    </button>
                    <button className="h-20 flex flex-col items-center justify-center gap-1 border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <FileText className="w-5 h-5" />
                      <span className="text-xs">Carbon Offset</span>
                    </button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Transaction History */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Recent Transactions
              </CardTitle>
              <CardDescription>Your credit activity and transfers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {transactions.length === 0 ? (
                  <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No transactions yet
                  </p>
                ) : (
                  transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          transaction.amount > 0 
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' 
                            : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                        }`}>
                          {transaction.amount > 0 ? (
                            <ArrowUpRight className="w-5 h-5" />
                          ) : (
                            <ArrowDownRight className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-gray-900 dark:text-white">{transaction.description}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{transaction.timestamp}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${
                          transaction.amount > 0 
                            ? 'text-green-600 dark:text-green-400' 
                            : 'text-red-600 dark:text-red-400'
                        }`}>
                          {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Balance: {transaction.balanceAfter}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing & Payments Tab */}
        <TabsContent value="billing" className="space-y-4">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Billing History
              </CardTitle>
              <CardDescription>Your monthly energy bills and payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {bills.length === 0 ? (
                  <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No billing history yet
                  </p>
                ) : (
                  bills.map((bill) => (
                    <div
                      key={bill.id}
                      className="flex items-center justify-between p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md transition-shadow"
                    >
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{bill.description}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Date: {bill.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900 dark:text-white">
                          Rp {bill.amount.toLocaleString()}
                        </p>
                        <Badge
                          variant="outline"
                          className={
                            bill.status === 'paid'
                              ? 'border-green-500 text-green-700 dark:text-green-400'
                              : bill.status === 'pending'
                              ? 'border-yellow-500 text-yellow-700 dark:text-yellow-400'
                              : 'border-red-500 text-red-700 dark:text-red-400'
                          }
                        >
                          {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                        </Badge>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <button className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-md py-2 px-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Download className="w-4 h-4" />
              Download Full Report
            </button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default BillingCredits;