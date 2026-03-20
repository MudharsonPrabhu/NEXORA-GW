'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Calendar, AlertCircle, CheckCircle2, Clock, MapPin, Plus, FileCheck } from 'lucide-react';

const allClaims = [
  {
    id: 'CLM-2026-001',
    week: 'Week of Mar 17-23, 2026',
    type: 'Parametric - Heavy Rain',
    amount: 2500,
    status: 'paid',
    paidDate: 'Mar 19, 2026',
    location: 'Mumbai',
    description: 'Rainfall exceeded 50mm threshold on Mar 18-19',
  },
  {
    id: 'CLM-2026-002',
    week: 'Week of Mar 10-16, 2026',
    type: 'Parametric - Traffic Surge',
    amount: 1500,
    status: 'paid',
    paidDate: 'Mar 13, 2026',
    location: 'Delhi',
    description: 'Traffic congestion index > 7 on Mar 11-12',
  },
  {
    id: 'CLM-2026-003',
    week: 'Week of Mar 3-9, 2026',
    type: 'Parametric - App Downtime',
    amount: 1200,
    status: 'approved',
    approvedDate: 'Mar 7, 2026',
    location: 'Bangalore',
    description: 'Platform unavailability for 2+ hours on Mar 6',
  },
  {
    id: 'CLM-2026-004',
    week: 'Week of Feb 24-Mar 2, 2026',
    type: 'Manual Claim',
    amount: 0,
    status: 'rejected',
    rejectedDate: 'Feb 27, 2026',
    location: 'Hyderabad',
    reason: 'Claim amount below minimum threshold',
  },
];

const statusConfig = {
  paid: { color: 'bg-green-500/20 text-green-500 border-0', icon: CheckCircle2, label: 'Paid' },
  approved: { color: 'bg-blue-500/20 text-blue-500 border-0', icon: CheckCircle2, label: 'Approved' },
  pending: { color: 'bg-amber-500/20 text-amber-500 border-0', icon: Clock, label: 'Pending' },
  rejected: { color: 'bg-red-500/20 text-red-500 border-0', icon: AlertCircle, label: 'Rejected' },
};

export default function WorkerClaimsPage() {
  const [selectedClaim, setSelectedClaim] = useState<string | null>(null);

  const selectedClaimData = allClaims.find((c) => c.id === selectedClaim);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <FileText className="w-8 h-8 text-accent" />
            Claims Management
          </h1>
          <p className="text-muted-foreground mt-2">View and track all your insurance claims</p>
        </div>
        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground h-10 gap-2">
          <Plus className="w-4 h-4" />
          File Manual Claim
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Claims</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold">{allClaims.length}</span>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Received</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold text-green-500">₹{allClaims.filter((c) => c.status === 'paid').reduce((sum, c) => sum + c.amount, 0)}</span>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold">{allClaims.filter((c) => c.status === 'pending').length}</span>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Approval Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <span className="text-2xl font-bold">75%</span>
          </CardContent>
        </Card>
      </div>

      {/* Claims List */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>All Claims</CardTitle>
          <CardDescription>Your complete claims history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {allClaims.map((claim) => {
              const statusConfig_ = statusConfig[claim.status as keyof typeof statusConfig];
              const StatusIcon = statusConfig_.icon;
              return (
                <div
                  key={claim.id}
                  onClick={() => setSelectedClaim(selectedClaim === claim.id ? null : claim.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedClaim === claim.id
                      ? 'border-accent bg-accent/10'
                      : 'border-border hover:border-accent/50'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-bold text-lg">{claim.id}</span>
                        <Badge className={statusConfig_.color}>{statusConfig_.label}</Badge>
                        <span className="text-sm text-muted-foreground">{claim.week}</span>
                      </div>
                      <p className="text-sm">{claim.type}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {claim.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {claim.paidDate || claim.approvedDate || claim.rejectedDate || '-'}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      {claim.amount > 0 && (
                        <p className="text-2xl font-bold text-accent">₹{claim.amount.toLocaleString()}</p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1">
                        {claim.status === 'paid' && 'Received'}
                        {claim.status === 'approved' && 'Processing'}
                        {claim.status === 'pending' && 'Under Review'}
                        {claim.status === 'rejected' && 'Rejected'}
                      </p>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {selectedClaim === claim.id && (
                    <div className="mt-4 pt-4 border-t border-accent/20 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground font-medium mb-1">CLAIM DESCRIPTION</p>
                          <p className="text-sm">{claim.description}</p>
                        </div>
                        {claim.reason && (
                          <div>
                            <p className="text-xs text-muted-foreground font-medium mb-1">REJECTION REASON</p>
                            <p className="text-sm text-red-500">{claim.reason}</p>
                          </div>
                        )}
                      </div>
                      {claim.status === 'rejected' && (
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="border-border text-foreground">
                            Appeal Claim
                          </Button>
                          <Button variant="outline" size="sm" className="border-border text-foreground">
                            View Details
                          </Button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* How Claims Work */}
      <Card className="bg-card border-border border-accent/30 bg-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileCheck className="w-5 h-5 text-accent" />
            How Parametric Claims Work
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold">1</div>
              <p className="font-medium">Weather/Traffic/App Data</p>
              <p className="text-sm text-muted-foreground">Real-time monitoring detects disruptions in your city</p>
            </div>
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold">2</div>
              <p className="font-medium">Parametric Trigger Met</p>
              <p className="text-sm text-muted-foreground">When thresholds are exceeded, claim is auto-filed</p>
            </div>
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold">3</div>
              <p className="font-medium">Instant Payout</p>
              <p className="text-sm text-muted-foreground">Payment processed within 24-48 hours if verified</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
