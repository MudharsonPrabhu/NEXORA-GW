'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowRight, CheckCircle2, Shield, MapPin, Briefcase, Bank } from 'lucide-react';

const SETUP_STEPS = [
  { id: 1, title: 'Personal Details', icon: Shield, completed: true },
  { id: 2, title: 'Delivery Platforms', icon: Briefcase, completed: false },
  { id: 3, title: 'Banking Details', icon: Bank, completed: false },
  { id: 4, title: 'Verification', icon: CheckCircle2, completed: false },
];

export default function WorkerSetupPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [bankingData, setBankingData] = useState({
    accountHolder: '',
    accountNumber: '',
    ifscCode: '',
    bankName: '',
  });

  const allPlatforms = ['Zomato', 'Swiggy', 'Blinkit', 'Amazon', 'Dunzo', 'EatFit', 'BigBasket', 'Others'];

  const togglePlatform = (platform: string) => {
    setPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]
    );
  };

  const handleBankingChange = (field: string, value: string) => {
    setBankingData((prev) => ({ ...prev, [field]: value }));
  };

  const handleComplete = () => {
    router.push('/worker/dashboard');
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Progress */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-6">Complete Your Setup</h1>
          <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2">
            {SETUP_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = step.completed;

              return (
                <div
                  key={step.id}
                  className="flex flex-col items-center gap-2 min-w-fit cursor-pointer"
                  onClick={() => setCurrentStep(step.id)}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                      isActive
                        ? 'border-accent bg-accent text-accent-foreground'
                        : isCompleted
                          ? 'border-green-500 bg-green-500/20 text-green-500'
                          : 'border-border text-muted-foreground'
                    }`}
                  >
                    {isCompleted && <CheckCircle2 className="w-6 h-6" />}
                    {!isCompleted && <Icon className="w-6 h-6" />}
                  </div>
                  <p className="text-xs text-center font-medium hidden sm:block">{step.title}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 1: Personal Details (Read-only) */}
        {currentStep === 1 && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent" />
                Personal Information
              </CardTitle>
              <CardDescription>Your profile has been created</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-foreground">Full Name</Label>
                  <Input value="Amit Kumar" disabled className="bg-input border-border text-foreground" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Email</Label>
                  <Input value="amit@delivery.com" disabled className="bg-input border-border text-foreground" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">Phone</Label>
                  <Input placeholder="+91 98765 43210" className="bg-input border-border text-foreground" />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground">City</Label>
                  <Input value="Mumbai" disabled className="bg-input border-border text-foreground" />
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Account Created</p>
                  <p className="text-xs text-muted-foreground">Your identity is verified and ready</p>
                </div>
              </div>

              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground w-full" onClick={() => setCurrentStep(2)}>
                Next: Select Platforms <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Delivery Platforms */}
        {currentStep === 2 && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-accent" />
                Delivery Platforms
              </CardTitle>
              <CardDescription>Select all platforms you deliver for</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {allPlatforms.map((platform) => (
                  <div
                    key={platform}
                    onClick={() => togglePlatform(platform)}
                    className={`p-4 rounded-lg border-2 text-center cursor-pointer transition-all ${
                      platforms.includes(platform)
                        ? 'border-accent bg-accent/10'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <div className="font-medium text-sm">{platform}</div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                <p className="text-sm text-muted-foreground">
                  Selected: <span className="font-bold text-foreground">{platforms.length} platform(s)</span>
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="border-border text-foreground" onClick={() => setCurrentStep(1)}>
                  Back
                </Button>
                <Button
                  className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1"
                  onClick={() => setCurrentStep(3)}
                  disabled={platforms.length === 0}
                >
                  Next: Banking <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Banking Details */}
        {currentStep === 3 && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bank className="w-5 h-5 text-accent" />
                Banking Information
              </CardTitle>
              <CardDescription>Used for payouts and premium payments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="accountHolder" className="text-foreground">Account Holder Name</Label>
                <Input
                  id="accountHolder"
                  placeholder="Your name as per bank"
                  value={bankingData.accountHolder}
                  onChange={(e) => handleBankingChange('accountHolder', e.target.value)}
                  className="bg-input border-border text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="accountNumber" className="text-foreground">Account Number</Label>
                <Input
                  id="accountNumber"
                  placeholder="Enter account number"
                  value={bankingData.accountNumber}
                  onChange={(e) => handleBankingChange('accountNumber', e.target.value)}
                  className="bg-input border-border text-foreground"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ifscCode" className="text-foreground">IFSC Code</Label>
                  <Input
                    id="ifscCode"
                    placeholder="e.g., SBIN0001234"
                    value={bankingData.ifscCode}
                    onChange={(e) => handleBankingChange('ifscCode', e.target.value)}
                    className="bg-input border-border text-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bankName" className="text-foreground">Bank Name</Label>
                  <Input
                    id="bankName"
                    placeholder="e.g., State Bank of India"
                    value={bankingData.bankName}
                    onChange={(e) => handleBankingChange('bankName', e.target.value)}
                    className="bg-input border-border text-foreground"
                  />
                </div>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-3">
                <p className="text-sm text-muted-foreground">
                  Your banking details are encrypted and only used for authorized transactions
                </p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="border-border text-foreground" onClick={() => setCurrentStep(2)}>
                  Back
                </Button>
                <Button
                  className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1"
                  onClick={() => setCurrentStep(4)}
                  disabled={!bankingData.accountNumber || !bankingData.ifscCode}
                >
                  Next: Review <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Verification & Summary */}
        {currentStep === 4 && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                Verify & Complete Setup
              </CardTitle>
              <CardDescription>Review your information before completing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-border/50">
                  <h3 className="font-medium mb-2">Personal Information</h3>
                  <p className="text-sm text-muted-foreground">Name: Amit Kumar | City: Mumbai</p>
                </div>

                <div className="p-4 rounded-lg border border-border/50">
                  <h3 className="font-medium mb-2">Delivery Platforms</h3>
                  <div className="flex flex-wrap gap-1">
                    {platforms.map((p) => (
                      <Badge key={p} className="bg-accent/20 text-accent">
                        {p}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-lg border border-border/50">
                  <h3 className="font-medium mb-2">Banking Details</h3>
                  <p className="text-sm text-muted-foreground">Account: ****{bankingData.accountNumber.slice(-4)}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Checkbox id="terms" className="mt-1" />
                  <Label htmlFor="terms" className="text-xs text-muted-foreground cursor-pointer">
                    I agree to the Terms of Service and understand that DEVTrails will use this information to provide insurance coverage and process claims
                  </Label>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 space-y-2">
                <h4 className="font-medium text-sm text-green-500">You're all set!</h4>
                <p className="text-sm text-muted-foreground">Your coverage starts this week with a base premium of ₹50-100 (adjusted for your profile)</p>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="border-border text-foreground" onClick={() => setCurrentStep(3)}>
                  Back
                </Button>
                <Button
                  className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1"
                  onClick={handleComplete}
                >
                  Complete Setup & Go to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

// Import Bank icon
import { Bank } from 'lucide-react';
