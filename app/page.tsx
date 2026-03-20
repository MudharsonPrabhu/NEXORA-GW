import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Shield, TrendingUp, Zap, BarChart3, MapPin, Clock, Cpu, Brain, LineChart, AlertCircle, Smartphone, Lock, Wallet, Users } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg hidden sm:inline bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">Nexora</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                AI-Powered Income <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">Security</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                Next-generation parametric insurance with real-time AI risk analysis. Instant payouts when weather, traffic, or disruptions impact your delivery earnings.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/auth/register">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground h-12 px-6">
                  Get Insured Now <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Button variant="outline" className="h-12 px-6 border-border text-foreground hover:bg-primary/10">
                Learn More
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div>
                <div className="text-2xl font-bold text-accent">₹50-100</div>
                <p className="text-sm text-muted-foreground">Weekly Premium</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">Instant</div>
                <p className="text-sm text-muted-foreground">Payouts</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">₹5000+</div>
                <p className="text-sm text-muted-foreground">Max Claim</p>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative h-96 hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-primary/10 to-transparent rounded-2xl border border-border/50 overflow-hidden">
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-1/4 right-1/4 w-40 h-40 rounded-full bg-accent blur-3xl"></div>
                <div className="absolute bottom-1/4 left-1/4 w-32 h-32 rounded-full bg-primary blur-3xl"></div>
              </div>
              <div className="relative h-full flex items-center justify-center">
                <div className="space-y-4 text-center px-8">
                  <BarChart3 className="w-16 h-16 mx-auto text-accent/80" />
                  <p className="text-sm font-medium text-muted-foreground">Real-time Risk Analysis</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Why Choose Nexora?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade AI insurance platform built specifically for India's gig delivery workers with parametric coverage that pays automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Brain,
                title: 'AI Risk Engine',
                description: 'Machine learning models continuously analyze 50+ risk factors for hyper-accurate pricing.',
              },
              {
                icon: Zap,
                title: 'Instant Payouts',
                description: 'Claims approved & paid within hours via auto-triggered parametric events with zero paperwork.',
              },
              {
                icon: LineChart,
                title: 'Dynamic Pricing',
                description: 'Weekly premiums adjust based on real-time weather, traffic, platform stability & location risk.',
              },
              {
                icon: AlertCircle,
                title: 'Predictive Alerts',
                description: 'Get notified of upcoming disruptive weather events 48 hours before they impact earnings.',
              },
              {
                icon: Lock,
                title: 'Fraud Detection',
                description: '6-layer AI fraud detection system with location validation, pattern analysis & device fingerprinting.',
              },
              {
                icon: Smartphone,
                title: 'Mobile Dashboard',
                description: 'Real-time earnings protection tracking, risk scores, and claim status on your pocket device.',
              },
              {
                icon: Users,
                title: 'Community Analytics',
                description: 'Benchmarked risk scores comparing your area with other delivery zones & platform performance.',
              },
              {
                icon: Wallet,
                title: 'Multi-Platform',
                description: 'Single policy covers Zomato, Swiggy, Amazon, Blinkit, Dunzo & all other delivery apps.',
              },
            ].map((feature, idx) => (
              <Card key={idx} className="bg-card border-border hover:border-accent/50 transition-colors group cursor-pointer">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-16 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Sign Up', desc: 'Create account & verify identity' },
              { step: 2, title: 'Pay Premium', desc: '₹50-100 per week based on risk' },
              { step: 3, title: 'Automatic Coverage', desc: 'Real-time risk monitoring begins' },
              { step: 4, title: 'Get Paid', desc: 'Claims approved & paid instantly' },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-7 -right-4 w-8 h-0.5 bg-accent/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Platforms */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50 border-t border-border">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Unified Coverage Across All Platforms</h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            One policy protects your income across food, packages, and grocery delivery. Works with every major platform.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Zomato', 'Swiggy', 'Amazon', 'Blinkit', 'Dunzo', 'EatFit', 'BigBasket', 'Others'].map((platform) => (
              <Card key={platform} className="bg-card border-border hover:border-accent/50 transition-colors">
                <CardContent className="flex items-center justify-center h-20">
                  <span className="font-medium text-sm">{platform}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-accent/30 to-secondary/30 rounded-2xl border border-accent/30 p-8 sm:p-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Join 10,000+ Protected Delivery Workers</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get started in 5 minutes. AI-powered income protection with the fastest claims in India.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/auth/register">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground h-12 px-8">
                Get Insured Now <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Button variant="outline" className="h-12 px-8 border-border text-foreground hover:bg-primary/10">
              View Pricing Details
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-accent" />
            <span>© 2026 Nexora Insurance. AI-Powered Income Protection. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
