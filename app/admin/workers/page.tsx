'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Users, Search, Filter, MoreVertical } from 'lucide-react';

const workers = [
  { id: 1, name: 'Amit Kumar', email: 'amit@demo.com', city: 'Mumbai', status: 'active', risk: 42, claims: 3, earnings: 15400 },
  { id: 2, name: 'Priya Singh', email: 'priya@demo.com', city: 'Delhi', status: 'active', risk: 58, claims: 2, earnings: 12800 },
  { id: 3, name: 'Rajesh Patel', email: 'rajesh@demo.com', city: 'Bangalore', status: 'active', risk: 35, claims: 4, earnings: 18200 },
  { id: 4, name: 'Meera Sharma', email: 'meera@demo.com', city: 'Hyderabad', status: 'inactive', risk: 72, claims: 1, earnings: 8500 },
  { id: 5, name: 'Vikram Desai', email: 'vikram@demo.com', city: 'Pune', status: 'active', risk: 48, claims: 5, earnings: 21300 },
];

export default function AdminWorkersPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Users className="w-8 h-8 text-accent" />
            Workers Management
          </h1>
          <p className="text-muted-foreground mt-2">Manage and monitor all platform workers</p>
        </div>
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
              placeholder="Search by name, email, or city..."
              className="pl-10 bg-input border-border text-foreground"
            />
          </div>
          <Button variant="outline" className="border-border text-foreground gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </CardContent>
      </Card>

      {/* Workers Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Active Workers ({workers.length})</CardTitle>
          <CardDescription>All registered delivery workers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">City</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Risk Score</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Claims</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Earnings</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {workers.map((worker) => (
                  <tr key={worker.id} className="hover:bg-accent/5 transition-colors">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium">{worker.name}</p>
                        <p className="text-xs text-muted-foreground">{worker.email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">{worker.city}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className={worker.status === 'active' ? 'border-green-500/30 text-green-500' : 'border-red-500/30 text-red-500'}>
                        {worker.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{worker.risk}</span>
                        <span className={`text-xs px-2 py-1 rounded ${worker.risk > 60 ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                          {worker.risk > 60 ? 'High' : 'Low'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{worker.claims}</td>
                    <td className="py-3 px-4 font-medium">₹{worker.earnings.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreVertical className="w-4 h-4" />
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
