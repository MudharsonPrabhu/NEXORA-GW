'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Settings, Shield, Zap, MapPin, Briefcase, Wallet, Bell, Lock, Eye, EyeOff, Copy, CheckCircle, AlertCircle, TrendingUp, Radio } from 'lucide-react';

export default function WorkerSettingsPage() {
  const [profile, setProfile] = useState({
    fullName: 'Amit Kumar',
    email: 'amit@delivery.com',
    phone: '+91 98765 43210',
    city: 'Mumbai',
    state: 'Maharashtra',
    platforms: ['Zomato', 'Swiggy', 'Blinkit'],
    aadhar: '****-****-5432',
    bankAccount: '****-****-****-5678',
    verified: true,
  });

  const [editMode, setEditMode] = useState(false);
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [copied, setCopied] = useState(false);
  const [notifications, setNotifications] = useState({
    claimAlerts: true,
    weatherWarnings: true,
    weeklyUpdates: true,
    platformStatus: false,
    premiumChanges: true,
    marketingEmails: false,
  });
  const [liveStatus, setLiveStatus] = useState({
    online: true,
    location: 'Mumbai, Maharashtra',
    activeOrders: 2,
    lastActive: '2 mins ago',
  });

  const toggleNotification = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header with Live Status */}
      <div className="bg-gradient-to-r from-accent/10 to-secondary/10 rounded-xl p-6 border border-accent/20">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3 mb-2">
              <Settings className="w-8 h-8 text-accent" />
              Account Settings
            </h1>
            <p className="text-muted-foreground">Manage your profile, insurance, and live delivery status</p>
          </div>
          <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${liveStatus.online ? 'bg-green-500/20 border border-green-500/30' : 'bg-red-500/20 border border-red-500/30'}`}>
            <Radio className={`w-4 h-4 ${liveStatus.online ? 'text-green-500' : 'text-red-500'} animate-pulse`} />
            <span className={`text-sm font-medium ${liveStatus.online ? 'text-green-500' : 'text-red-500'}`}>
              {liveStatus.online ? 'Live' : 'Offline'}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-card/50 rounded-lg p-3 border border-border/50">
            <p className="text-xs text-muted-foreground mb-1">Location</p>
            <p className="font-semibold text-sm">{liveStatus.location}</p>
          </div>
          <div className="bg-card/50 rounded-lg p-3 border border-border/50">
            <p className="text-xs text-muted-foreground mb-1">Active Orders</p>
            <p className="font-semibold text-sm text-accent">{liveStatus.activeOrders}</p>
          </div>
          <div className="bg-card/50 rounded-lg p-3 border border-border/50">
            <p className="text-xs text-muted-foreground mb-1">Last Active</p>
            <p className="font-semibold text-sm">{liveStatus.lastActive}</p>
          </div>
          <div className="bg-card/50 rounded-lg p-3 border border-border/50">
            <p className="text-xs text-muted-foreground mb-1">Account Status</p>
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <p className="font-semibold text-sm">Verified</p>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information - Advanced Design */}
      <Card className="bg-gradient-to-br from-card to-card/50 border border-accent/20 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-accent/5 to-secondary/5 border-b border-border/50 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-accent">
              <Shield className="w-5 h-5" />
              Personal Information
            </CardTitle>
            <CardDescription>Update your profile with latest details</CardDescription>
          </div>
          <Button
            onClick={() => setEditMode(!editMode)}
            className={`rounded-lg transition-all ${editMode ? 'bg-gradient-to-r from-accent to-secondary text-white' : 'bg-secondary/20 text-secondary border border-secondary/30'}`}
          >
            {editMode ? 'Save Changes' : 'Edit Profile'}
          </Button>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="font-semibold text-accent">Full Name</Label>
              <div className="relative">
                <Input
                  id="fullName"
                  value={profile.fullName}
                  disabled={!editMode}
                  onChange={(e) => setProfile({...profile, fullName: e.target.value})}
                  className="bg-input border-border/50 text-foreground font-medium pl-4 py-2.5"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="font-semibold text-accent">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                disabled={!editMode}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                className="bg-input border-border/50 text-foreground font-medium"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="font-semibold text-accent">Phone Number</Label>
              <Input
                id="phone"
                value={profile.phone}
                disabled={!editMode}
                onChange={(e) => setProfile({...profile, phone: e.target.value})}
                className="bg-input border-border/50 text-foreground font-medium"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city" className="font-semibold text-accent">City</Label>
              <Input
                id="city"
                value={profile.city}
                disabled={!editMode}
                onChange={(e) => setProfile({...profile, city: e.target.value})}
                className="bg-input border-border/50 text-foreground font-medium"
              />
            </div>
          </div>

          {/* Verification Status Banner */}
          <div className="p-4 rounded-lg border-l-4 border-green-500 bg-green-500/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div>
                <p className="font-semibold text-green-500">Fully Verified</p>
                <p className="text-xs text-muted-foreground">Your identity has been verified on {new Date().toLocaleDateString()}</p>
              </div>
            </div>
            <Badge className="bg-green-500/20 text-green-500 border-green-500/30">Active</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Delivery Platforms - Interactive */}
      <Card className="bg-gradient-to-br from-card to-card/50 border border-secondary/20 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-secondary/5 to-accent/5 border-b border-border/50">
          <CardTitle className="flex items-center gap-2 text-secondary">
            <Briefcase className="w-5 h-5" />
            Connected Platforms
          </CardTitle>
          <CardDescription>Multi-platform coverage active on all selected apps</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['Zomato', 'Swiggy', 'Blinkit', 'Amazon', 'Dunzo', 'EatFit', 'BigBasket', 'Others'].map((platform) => (
              <div
                key={platform}
                onClick={() => {
                  if (profile.platforms.includes(platform)) {
                    setProfile({...profile, platforms: profile.platforms.filter(p => p !== platform)});
                  } else {
                    setProfile({...profile, platforms: [...profile.platforms, platform]});
                  }
                }}
                className={`p-3 rounded-lg border-2 text-center cursor-pointer transition-all transform hover:scale-105 ${
                  profile.platforms.includes(platform)
                    ? 'border-accent bg-gradient-to-br from-accent/20 to-secondary/10 shadow-md'
                    : 'border-border hover:border-accent/50 hover:bg-card/50'
                }`}
              >
                <p className="font-semibold text-sm">{platform}</p>
                {profile.platforms.includes(platform) && (
                  <CheckCircle className="w-4 h-4 text-accent mx-auto mt-1" />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-accent/5 rounded-lg border border-accent/20">
            <p className="text-sm font-medium text-accent">
              Coverage on {profile.platforms.length} platform{profile.platforms.length !== 1 ? 's' : ''}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Banking Details - Secure */}
      <Card className="bg-gradient-to-br from-card to-card/50 border border-accent/20 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-accent/5 to-secondary/5 border-b border-border/50">
          <CardTitle className="flex items-center gap-2 text-accent">
            <Wallet className="w-5 h-5" />
            Banking & Payout Information
          </CardTitle>
          <CardDescription>Secure banking details for instant claim payouts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-semibold text-accent">Aadhar Number</Label>
              <div className="flex gap-2">
                <Input
                  value={showBankDetails ? profile.aadhar : '****-****-****'}
                  disabled
                  className="bg-input border-border/50 text-foreground font-mono"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setShowBankDetails(!showBankDetails)}
                  className="border-border/50"
                >
                  {showBankDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-semibold text-accent">Bank Account</Label>
              <div className="flex gap-2">
                <Input
                  value={showBankDetails ? profile.bankAccount : '****-****-****-****'}
                  disabled
                  className="bg-input border-border/50 text-foreground font-mono"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => copyToClipboard(profile.bankAccount)}
                  className="border-border/50"
                >
                  {copied ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </div>
          <div className="p-3 bg-green-500/5 rounded-lg border border-green-500/20 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
            <p className="text-xs text-muted-foreground"><span className="font-semibold text-green-500">Bank Verified:</span> Your banking details are secure and verified</p>
          </div>
          <Button className="w-full bg-gradient-to-r from-accent to-secondary text-white font-medium">
            Update Banking Details
          </Button>
        </CardContent>
      </Card>

      {/* Notifications - Advanced with Working Toggles */}
      <Card className="bg-gradient-to-br from-card to-card/50 border border-secondary/20 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-secondary/5 to-accent/5 border-b border-border/50">
          <CardTitle className="flex items-center gap-2 text-secondary">
            <Bell className="w-5 h-5" />
            Notification Preferences
          </CardTitle>
          <CardDescription>Control how and when you receive updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 pt-6">
          {[
            { key: 'claimAlerts', label: 'Claim Approved Alerts', description: 'Get notified when your claim is approved' },
            { key: 'weatherWarnings', label: 'Weather Risk Warnings', description: '48-hour advance weather alerts' },
            { key: 'weeklyUpdates', label: 'Weekly Premium Updates', description: 'Your weekly premium adjustment summary' },
            { key: 'platformStatus', label: 'Platform Status Changes', description: 'App downtime and platform disruptions' },
            { key: 'premiumChanges', label: 'Premium Change Alerts', description: 'Notifications when your premium adjusts' },
            { key: 'marketingEmails', label: 'Marketing Communications', description: 'Special offers and promotions' },
          ].map((notif) => (
            <div key={notif.key} className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:border-accent/50 bg-card/50 transition-all">
              <div>
                <p className="font-semibold text-sm text-foreground">{notif.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{notif.description}</p>
              </div>
              <button
                onClick={() => toggleNotification(notif.key)}
                className={`relative w-12 h-7 rounded-full transition-all ${
                  notifications[notif.key] 
                    ? 'bg-gradient-to-r from-accent to-secondary' 
                    : 'bg-border'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform ${
                    notifications[notif.key] ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Security - Advanced */}
      <Card className="bg-gradient-to-br from-card to-card/50 border border-accent/20 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-accent/5 to-secondary/5 border-b border-border/50">
          <CardTitle className="flex items-center gap-2 text-accent">
            <Lock className="w-5 h-5" />
            Security & Authentication
          </CardTitle>
          <CardDescription>Keep your account safe and secure</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 pt-6">
          <Button className="w-full bg-secondary/20 text-secondary border border-secondary/30 hover:bg-secondary/30 font-medium py-2.5">
            Change Password
          </Button>
          <Button className="w-full bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30 font-medium py-2.5">
            Enable Two-Factor Authentication
          </Button>
          <Button className="w-full bg-blue-500/20 text-blue-500 border border-blue-500/30 hover:bg-blue-500/30 font-medium py-2.5">
            View Login History
          </Button>
          <div className="p-4 rounded-lg bg-red-500/5 border-l-4 border-red-500 mt-4">
            <p className="font-semibold text-red-500 text-sm mb-2">Danger Zone</p>
            <p className="text-xs text-muted-foreground mb-3">Permanently delete your account and all associated data</p>
            <Button variant="destructive" size="sm">
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Risk Profile & Analytics */}
      <Card className="bg-gradient-to-br from-accent/5 to-secondary/5 border border-accent/30 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-accent/10 to-secondary/10 border-b border-accent/20">
          <CardTitle className="flex items-center gap-2 text-accent">
            <TrendingUp className="w-5 h-5" />
            Your Risk Profile & Premium Analytics
          </CardTitle>
          <CardDescription>Real-time factors affecting your insurance premium</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {[
              { label: 'Risk Score', value: '42/100', level: 'Low', trend: '↓ 5 pts', color: 'green' },
              { label: 'Location Risk', value: 'Mumbai', level: 'Medium', trend: 'Stable', color: 'yellow' },
              { label: 'Platform Coverage', value: '3 Active', level: 'Excellent', trend: '↑ Strong', color: 'green' },
              { label: 'Claims History', value: '2 Claims', level: 'Fair', trend: 'Last 6mo', color: 'blue' },
            ].map((item, idx) => (
              <div key={idx} className={`p-4 rounded-lg border-l-4 border-${item.color}-500 bg-${item.color}-500/5`}>
                <p className="text-xs text-muted-foreground font-semibold mb-1">{item.label}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg text-foreground">{item.value}</p>
                    <Badge variant="outline" className="mt-2 text-xs">{item.level}</Badge>
                  </div>
                  <p className={`text-sm font-semibold text-${item.color}-500`}>{item.trend}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-lg bg-accent/10 border border-accent/30">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-accent" />
              <p className="font-semibold text-sm">Current Weekly Premium</p>
            </div>
            <p className="text-2xl font-bold text-accent">₹65 <span className="text-xs text-muted-foreground font-normal">/week</span></p>
            <p className="text-xs text-muted-foreground mt-1">Estimated monthly: ₹280 | Annual: ₹3,380</p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Footer */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Button className="bg-gradient-to-r from-accent to-secondary text-white font-medium py-2.5">Download Policy</Button>
        <Button variant="outline" className="border-accent/30 text-accent font-medium">View Claims</Button>
        <Button variant="outline" className="border-secondary/30 text-secondary font-medium">Contact Support</Button>
        <Button variant="outline" className="border-border/50 text-foreground font-medium">Settings Help</Button>
      </div>
    </div>
  );
}
