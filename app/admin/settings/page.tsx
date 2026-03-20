'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Settings, Lock, Bell, Database } from 'lucide-react';

export default function AdminSettingsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Settings className="w-8 h-8 text-accent" />
          Platform Settings
        </h1>
        <p className="text-muted-foreground mt-2">Configure system parameters and settings</p>
      </div>

      {/* Premium Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Premium Configuration</CardTitle>
          <CardDescription>Set base premiums and risk multipliers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="basePremium" className="text-foreground">Base Weekly Premium (₹)</Label>
              <Input
                id="basePremium"
                value="50"
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxPremium" className="text-foreground">Max Premium (₹)</Label>
              <Input
                id="maxPremium"
                value="100"
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minClaim" className="text-foreground">Min Claim Amount (₹)</Label>
              <Input
                id="minClaim"
                value="500"
                className="bg-input border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxClaim" className="text-foreground">Max Claim Amount (₹)</Label>
              <Input
                id="maxClaim"
                value="5000"
                className="bg-input border-border text-foreground"
              />
            </div>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Save Changes</Button>
        </CardContent>
      </Card>

      {/* Parametric Triggers */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Parametric Trigger Thresholds</CardTitle>
          <CardDescription>Configure weather, traffic, and app disruption thresholds</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-3">Weather Parameters</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="rainfall" className="text-sm text-muted-foreground">Heavy Rainfall (mm)</Label>
                  <Input
                    id="rainfall"
                    value="50"
                    className="bg-input border-border text-foreground text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="windSpeed" className="text-sm text-muted-foreground">High Wind (km/h)</Label>
                  <Input
                    id="windSpeed"
                    value="40"
                    className="bg-input border-border text-foreground text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="temperature" className="text-sm text-muted-foreground">Extreme Temp (°C)</Label>
                  <Input
                    id="temperature"
                    value="45"
                    className="bg-input border-border text-foreground text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Traffic Parameters</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="trafficIndex" className="text-sm text-muted-foreground">Traffic Severity Index</Label>
                  <Input
                    id="trafficIndex"
                    value="7.0"
                    className="bg-input border-border text-foreground text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="trafficDuration" className="text-sm text-muted-foreground">Duration (hours)</Label>
                  <Input
                    id="trafficDuration"
                    value="3"
                    className="bg-input border-border text-foreground text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">App Downtime Parameters</h4>
              <div className="space-y-2">
                <Label htmlFor="downtime" className="text-sm text-muted-foreground">Min Downtime for Trigger (hours)</Label>
                <Input
                  id="downtime"
                  value="2"
                  className="bg-input border-border text-foreground text-sm"
                />
              </div>
            </div>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Save Changes</Button>
        </CardContent>
      </Card>

      {/* Risk Multipliers */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Risk Multipliers</CardTitle>
          <CardDescription>Adjust premium based on location, platform, and worker profile</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-3">Location Risk Factors</h4>
              <div className="space-y-2 text-sm">
                {[
                  { city: 'Delhi', factor: 1.3 },
                  { city: 'Mumbai', factor: 1.4 },
                  { city: 'Bangalore', factor: 1.1 },
                ].map((item) => (
                  <div key={item.city} className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                    <span>{item.city}</span>
                    <input
                      type="number"
                      defaultValue={item.factor}
                      step="0.1"
                      className="w-20 px-2 py-1 bg-input border border-border text-foreground rounded text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Platform Risk Factors</h4>
              <div className="space-y-2 text-sm">
                {[
                  { platform: 'Zomato', factor: 1.0 },
                  { platform: 'Swiggy', factor: 1.1 },
                  { platform: 'Blinkit', factor: 1.2 },
                ].map((item) => (
                  <div key={item.platform} className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                    <span>{item.platform}</span>
                    <input
                      type="number"
                      defaultValue={item.factor}
                      step="0.1"
                      className="w-20 px-2 py-1 bg-input border border-border text-foreground rounded text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Save Changes</Button>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-accent" />
            Security Settings
          </CardTitle>
          <CardDescription>Manage admin access and security policies</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full sm:w-auto border-border text-foreground">
            Change Admin Password
          </Button>
          <Button variant="outline" className="w-full sm:w-auto border-border text-foreground">
            Manage API Keys
          </Button>
          <Button variant="outline" className="w-full sm:w-auto border-border text-foreground">
            Two-Factor Authentication
          </Button>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-accent" />
            Alert Configuration
          </CardTitle>
          <CardDescription>Set up admin notifications for critical events</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { label: 'High Risk Claim Alerts', enabled: true },
            { label: 'Fraud Detection Alerts', enabled: true },
            { label: 'Premium Threshold Alerts', enabled: false },
            { label: 'System Health Alerts', enabled: true },
          ].map((notif, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-accent/50 transition-colors">
              <p className="font-medium text-sm">{notif.label}</p>
              <div className="w-10 h-6 rounded-full bg-accent/20 relative">
                <div className={`w-5 h-5 rounded-full bg-accent absolute top-0.5 transition-transform ${notif.enabled ? 'translate-x-5' : 'translate-x-0.5'}`}></div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Database */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5 text-accent" />
            Database Maintenance
          </CardTitle>
          <CardDescription>Manage database backups and optimization</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full sm:w-auto border-border text-foreground">
            Backup Database
          </Button>
          <Button variant="outline" className="w-full sm:w-auto border-border text-foreground">
            Optimize Tables
          </Button>
          <Button variant="outline" className="w-full sm:w-auto border-border text-foreground">
            View Logs
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
