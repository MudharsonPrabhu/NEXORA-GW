'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';
import { Shield, TrendingUp, AlertCircle, CheckCircle2, Clock, MapPin, Zap, ArrowUp } from 'lucide-react';

const earningsData = [
  { week: 'W1', earnings: 4500, protected: 4200 },
  { week: 'W2', earnings: 5200, protected: 5200 },
  { week: 'W3', earnings: 3800, protected: 3800 },
  { week: 'W4', earnings: 4900, protected: 4200 },
  { week: 'W5', earnings: 5500, protected: 5500 },
];

const premiumHistory = [
  { week: 'W1', premium: 75, factor: 1.5 },
  { week: 'W2', premium: 50, factor: 1.0 },
  { week: 'W3', premium: 85, factor: 1.7 },
  { week: 'W4', premium: 60, factor: 1.2 },
  { week: 'W5', premium: 55, factor: 1.1 },
];

const upcomingRisks = [
  { event: 'Heavy Rain Expected', city: 'Mumbai', date: 'Mar 22', severity: 'high', affectedEarnings: 1200 },
  { event: 'Traffic Surge Alert', city: 'Delhi', date: 'Mar 23', severity: 'medium', affectedEarnings: 800 },
  { event: 'App Maintenance', city: 'Bangalore', date: 'Mar 24', severity: 'medium', affectedEarnings: 600 },
];

export default function WorkerDashboard() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Shield className="w-8 h-8 text-accent" />
          Your Protection Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">Monitor your earnings, premium, and active protection</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">This Week's Earnings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-accent">₹5,500</span>
              <span className="text-sm text-green-500 flex items-center gap-1">
                <ArrowUp className="w-3 h-3" />
                12% vs last week
              </span>
            </div>
            <p className="text-xs text-muted-foreground">From 28 delivery orders</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Protected Amount</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-green-500">₹5,500</span>
              <Badge variant="outline" className="border-green-500/30 text-green-500">100%</Badge>
            </div>
            <p className="text-xs text-muted-foreground">Fully covered this week</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Weekly Premium</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">₹55</span>
              <Badge variant="secondary" className="bg-accent/20 text-accent">Smart Priced</Badge>
            </div>
            <p className="text-xs text-muted-foreground">1.1x risk multiplier</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Your Risk Score</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">42/100</span>
              <Badge variant="outline" className="border-green-500/30 text-green-500">Low Risk</Badge>
            </div>
            <p className="text-xs text-muted-foreground">+2 points this week</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Earnings Protection Chart */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Earnings & Protection
            </CardTitle>
            <CardDescription>Weekly earnings vs protected amount</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={earningsData}>
                <defs>
                  <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorProtected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(55 97% 46%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(55 97% 46%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Legend />
                <Area type="monotone" dataKey="earnings" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorEarnings)" name="Total Earnings" />
                <Area type="monotone" dataKey="protected" stroke="hsl(55 97% 46%)" fillOpacity={1} fill="url(#colorProtected)" name="Protected" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Premium Pricing Chart */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-accent" />
              Premium Evolution
            </CardTitle>
            <CardDescription>Your weekly premium with risk factors</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={premiumHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Bar dataKey="premium" fill="hsl(var(--accent))" name="Premium (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Risks */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            Upcoming Risk Events
          </CardTitle>
          <CardDescription>Events that may trigger parametric payouts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingRisks.map((risk, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-lg border border-border/50 hover:border-accent/30 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium">{risk.event}</p>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        risk.severity === 'high'
                          ? 'border-red-500/30 text-red-500'
                          : 'border-amber-500/30 text-amber-500'
                      }`}
                    >
                      {risk.severity}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {risk.city}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {risk.date}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">₹{risk.affectedEarnings}</p>
                  <p className="text-xs text-muted-foreground">Potential payout</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Claims */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            Recent Claims
          </CardTitle>
          <CardDescription>Your claim history for the past 8 weeks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { week: 'Week of Mar 17', amount: 2500, status: 'paid', date: 'Mar 19' },
              { week: 'Week of Mar 10', amount: 1500, status: 'paid', date: 'Mar 12' },
              { week: 'Week of Mar 3', amount: 0, status: 'none', date: '-' },
            ].map((claim, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                <div>
                  <p className="font-medium">{claim.week}</p>
                  <p className="text-sm text-muted-foreground">Paid {claim.date}</p>
                </div>
                {claim.status === 'paid' ? (
                  <Badge className="bg-green-500/20 text-green-500 border-0">₹{claim.amount}</Badge>
                ) : (
                  <Badge variant="outline" className="text-muted-foreground">No claim</Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
