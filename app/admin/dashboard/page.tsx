'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { BarChart3, TrendingUp, AlertTriangle, Users, DollarSign, Zap } from 'lucide-react';

const revenueData = [
  { month: 'Jan', premiums: 125000, claims: 45000, profit: 80000 },
  { month: 'Feb', premiums: 165000, claims: 58000, profit: 107000 },
  { month: 'Mar', premiums: 198000, claims: 72000, profit: 126000 },
  { month: 'Apr', premiums: 212000, claims: 85000, profit: 127000 },
];

const claimsData = [
  { status: 'Paid', count: 145, fill: 'hsl(142 76% 36%)' },
  { status: 'Approved', count: 28, fill: 'hsl(217 91% 60%)' },
  { status: 'Pending', count: 12, fill: 'hsl(45 93% 47%)' },
  { status: 'Rejected', count: 15, fill: 'hsl(0 84% 60%)' },
];

const fraudData = [
  { week: 'W1', detected: 3, prevented: 42000 },
  { week: 'W2', detected: 5, prevented: 67500 },
  { week: 'W3', detected: 2, prevented: 28000 },
  { week: 'W4', detected: 4, prevented: 58000 },
];

export default function AdminDashboard() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-accent" />
          Platform Analytics
        </h1>
        <p className="text-muted-foreground mt-2">Real-time insights into platform performance and risk metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="w-4 h-4 text-accent" />
              Active Workers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <span className="text-3xl font-bold">12,485</span>
            <p className="text-xs text-green-500">+12% this month</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-accent" />
              Premiums Collected
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <span className="text-3xl font-bold">₹19.8Cr</span>
            <p className="text-xs text-green-500">+8% vs last month</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent" />
              Claims Paid
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <span className="text-3xl font-bold">₹7.2Cr</span>
            <p className="text-xs text-muted-foreground">200 total claims</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-accent" />
              Loss Ratio
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <span className="text-3xl font-bold">36.4%</span>
            <p className="text-xs text-muted-foreground">Within target range</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Revenue Trend
            </CardTitle>
            <CardDescription>Premiums vs Claims (4 months)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Legend />
                <Bar dataKey="premiums" fill="hsl(var(--accent))" name="Premiums Collected" />
                <Bar dataKey="claims" fill="hsl(var(--destructive))" name="Claims Paid" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Claims Status Distribution */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent" />
              Claims Status
            </CardTitle>
            <CardDescription>Distribution of all claims (200 total)</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={claimsData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="count">
                  {claimsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-3 mt-4 w-full">
              {claimsData.map((item) => (
                <div key={item.status} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }}></div>
                  <span className="text-sm text-muted-foreground">{item.status}: {item.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fraud Detection */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-accent" />
            Fraud Detection Performance
          </CardTitle>
          <CardDescription>Weekly fraud detection and prevention metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fraudData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
              <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="detected" fill="hsl(var(--destructive))" name="Cases Detected" />
              <Bar yAxisId="right" dataKey="prevented" fill="hsl(142 76% 36%)" name="Amount Prevented (₹)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Risk Cities */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Top Risk Cities</CardTitle>
          <CardDescription>Cities with highest claim frequency this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { city: 'Mumbai', workers: 2145, claims: 38, lossRatio: '42%', riskLevel: 'high' },
              { city: 'Delhi', workers: 1892, claims: 28, lossRatio: '35%', riskLevel: 'medium' },
              { city: 'Bangalore', workers: 1654, claims: 22, lossRatio: '31%', riskLevel: 'medium' },
              { city: 'Hyderabad', workers: 1423, claims: 18, lossRatio: '28%', riskLevel: 'low' },
              { city: 'Pune', workers: 987, claims: 12, lossRatio: '25%', riskLevel: 'low' },
            ].map((item) => (
              <div key={item.city} className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-accent/30 transition-colors">
                <div className="flex-1">
                  <p className="font-medium">{item.city}</p>
                  <p className="text-xs text-muted-foreground">{item.workers} workers | {item.claims} claims</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{item.lossRatio}</p>
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      item.riskLevel === 'high'
                        ? 'border-red-500/30 text-red-500'
                        : item.riskLevel === 'medium'
                          ? 'border-amber-500/30 text-amber-500'
                          : 'border-green-500/30 text-green-500'
                    }`}
                  >
                    {item.riskLevel}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Platform Performance */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Platform Performance</CardTitle>
          <CardDescription>Worker distribution and claim rates by platform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { platform: 'Zomato', workers: 4250, claimRate: '18%', volume: 'Very High' },
              { platform: 'Swiggy', workers: 3890, claimRate: '22%', volume: 'Very High' },
              { platform: 'Blinkit', workers: 2100, claimRate: '25%', volume: 'High' },
              { platform: 'Amazon', workers: 1245, claimRate: '15%', volume: 'Medium' },
              { platform: 'Others', workers: 1000, claimRate: '20%', volume: 'Medium' },
            ].map((item) => (
              <div key={item.platform} className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                <div className="flex-1">
                  <p className="font-medium">{item.platform}</p>
                  <p className="text-xs text-muted-foreground">{item.workers} workers</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-accent">{item.claimRate}</p>
                  <p className="text-xs text-muted-foreground">{item.volume}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
