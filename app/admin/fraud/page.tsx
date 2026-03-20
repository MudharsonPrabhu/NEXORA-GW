'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertCircle, TrendingDown, Shield } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const detectionData = [
  { week: 'W1', cases: 3, prevented: 42000 },
  { week: 'W2', cases: 5, prevented: 67500 },
  { week: 'W3', cases: 2, prevented: 28000 },
  { week: 'W4', cases: 4, prevented: 58000 },
  { week: 'W5', cases: 6, prevented: 84000 },
];

const flaggedClaims = [
  {
    id: 'CLM-FL-001',
    worker: 'Unknown Worker',
    amount: 2500,
    flags: ['Duplicate claim', 'Location anomaly', 'Unusual frequency'],
    riskScore: 92,
    action: 'Rejected',
  },
  {
    id: 'CLM-FL-002',
    worker: 'Test Account',
    amount: 1800,
    flags: ['New account', 'Rapid claim filing'],
    riskScore: 78,
    action: 'Manual Review',
  },
  {
    id: 'CLM-FL-003',
    worker: 'Pattern Detector',
    amount: 1200,
    flags: ['Similar pattern to blocked account'],
    riskScore: 65,
    action: 'Under Investigation',
  },
  {
    id: 'CLM-FL-004',
    worker: 'Database Test',
    amount: 950,
    flags: ['Multiple rapid claims', 'Geographic jump'],
    riskScore: 88,
    action: 'Account Suspended',
  },
];

export default function AdminFraudPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <AlertCircle className="w-8 h-8 text-accent" />
          Fraud Detection & Prevention
        </h1>
        <p className="text-muted-foreground mt-2">Monitor suspicious claims and anomalies in real-time</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Cases Detected</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <span className="text-3xl font-bold">20</span>
            <p className="text-xs text-green-500">This month</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Loss Prevented</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <span className="text-3xl font-bold">₹2.37L</span>
            <p className="text-xs text-green-500">+14% vs last month</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover:border-accent/50 transition-colors">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Detection Rate</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <span className="text-3xl font-bold">94.2%</span>
            <p className="text-xs text-muted-foreground">Of anomalies flagged</p>
          </CardContent>
        </Card>
      </div>

      {/* Detection Trend */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-accent" />
            Fraud Detection Trend
          </CardTitle>
          <CardDescription>Weekly fraud cases detected and prevented amounts</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={detectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
              <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
              <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
                labelStyle={{ color: 'hsl(var(--foreground))' }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="cases" fill="hsl(var(--destructive))" name="Cases Detected" />
              <Bar yAxisId="right" dataKey="prevented" fill="hsl(142 76% 36%)" name="Amount Prevented (₹)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Flagged Claims */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-accent" />
            High-Risk Flagged Claims
          </CardTitle>
          <CardDescription>Claims with anomaly scores requiring review</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {flaggedClaims.map((claim) => (
              <div
                key={claim.id}
                className="p-4 rounded-lg border border-border/50 hover:border-accent/30 transition-colors space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-bold text-accent">{claim.id}</span>
                      <Badge
                        className={`text-xs border-0 ${
                          claim.riskScore > 80
                            ? 'bg-red-500/20 text-red-500'
                            : claim.riskScore > 60
                              ? 'bg-amber-500/20 text-amber-500'
                              : 'bg-orange-500/20 text-orange-500'
                        }`}
                      >
                        Risk: {claim.riskScore}
                      </Badge>
                    </div>
                    <p className="font-medium">{claim.worker}</p>
                    <p className="text-sm text-muted-foreground">Amount: ₹{claim.amount.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        claim.action === 'Rejected'
                          ? 'border-red-500/30 text-red-500'
                          : claim.action === 'Account Suspended'
                            ? 'border-red-500/30 text-red-500'
                            : 'border-amber-500/30 text-amber-500'
                      }`}
                    >
                      {claim.action}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {claim.flags.map((flag, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs bg-muted text-muted-foreground">
                      {flag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="border-border text-foreground text-xs">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" className="border-border text-foreground text-xs">
                    Appeal
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detection Rules */}
      <Card className="bg-card border-border border-accent/30 bg-accent/5">
        <CardHeader>
          <CardTitle className="text-lg">Active Detection Rules</CardTitle>
          <CardDescription>ML-based and rule-based anomaly detection</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { rule: 'Duplicate Claim Detection', accuracy: '98%', status: 'Active' },
              { rule: 'Location Anomaly', accuracy: '92%', status: 'Active' },
              { rule: 'Frequency Spike', accuracy: '89%', status: 'Active' },
              { rule: 'Pattern Matching', accuracy: '95%', status: 'Active' },
              { rule: 'Device Fingerprinting', accuracy: '87%', status: 'Active' },
              { rule: 'Behavioral Analysis', accuracy: '91%', status: 'Active' },
            ].map((rule, idx) => (
              <div key={idx} className="p-3 rounded-lg border border-border/50 flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{rule.rule}</p>
                  <p className="text-xs text-muted-foreground">Accuracy: {rule.accuracy}</p>
                </div>
                <Badge variant="outline" className="border-green-500/30 text-green-500">
                  {rule.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
