'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FileText, Search, Filter } from 'lucide-react';

const claims = [
  { id: 'CLM-001', worker: 'Amit Kumar', amount: 2500, status: 'paid', type: 'Parametric', week: 'Mar 17-23', verified: true },
  { id: 'CLM-002', worker: 'Priya Singh', amount: 1500, status: 'paid', type: 'Parametric', week: 'Mar 10-16', verified: true },
  { id: 'CLM-003', worker: 'Rajesh Patel', amount: 1200, status: 'approved', type: 'Parametric', week: 'Mar 3-9', verified: true },
  { id: 'CLM-004', worker: 'Meera Sharma', amount: 0, status: 'rejected', type: 'Manual', week: 'Feb 24-Mar 2', verified: false },
  { id: 'CLM-005', worker: 'Vikram Desai', amount: 3200, status: 'pending', type: 'Parametric', week: 'Mar 24-30', verified: true },
];

const statusConfig = {
  paid: 'bg-green-500/20 text-green-500 border-0',
  approved: 'bg-blue-500/20 text-blue-500 border-0',
  pending: 'bg-amber-500/20 text-amber-500 border-0',
  rejected: 'bg-red-500/20 text-red-500 border-0',
};

export default function AdminClaimsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <FileText className="w-8 h-8 text-accent" />
            Claims Management
          </h1>
          <p className="text-muted-foreground mt-2">Review and manage all claims submissions</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Claims</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold">{claims.length}</span>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold text-green-500">₹{claims.filter((c) => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0)}</span>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold">{claims.filter((c) => c.status === 'pending').length}</span>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Approval Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold">80%</span>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Search & Filter</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by claim ID or worker name..."
              className="pl-10 bg-input border-border text-foreground"
            />
          </div>
          <Button variant="outline" className="border-border text-foreground gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </CardContent>
      </Card>

      {/* Claims Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>All Claims</CardTitle>
          <CardDescription>Detailed view of all submitted claims</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Claim ID</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Worker</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Week</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Verified</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {claims.map((claim) => (
                  <tr key={claim.id} className="hover:bg-accent/5 transition-colors">
                    <td className="py-3 px-4 font-medium text-accent">{claim.id}</td>
                    <td className="py-3 px-4">{claim.worker}</td>
                    <td className="py-3 px-4 font-bold">₹{claim.amount.toLocaleString()}</td>
                    <td className="py-3 px-4">{claim.type}</td>
                    <td className="py-3 px-4 text-muted-foreground">{claim.week}</td>
                    <td className="py-3 px-4">
                      <Badge className={statusConfig[claim.status as keyof typeof statusConfig]}>
                        {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className={claim.verified ? 'border-green-500/30 text-green-500' : 'border-red-500/30 text-red-500'}>
                        {claim.verified ? 'Verified' : 'Unverified'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="outline" size="sm" className="border-border text-foreground text-xs">
                        Review
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
