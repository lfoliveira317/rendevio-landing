import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  Globe, 
  LayoutDashboard, 
  Menu, 
  MessageSquare, 
  Play, 
  Shield, 
  Smartphone, 
  Users, 
  Zap 
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background overflow-x-hidden">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/40">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg shadow-primary/20">
              R
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-foreground">Rendevio</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">How it Works</a>
            <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Testimonials</a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="font-medium">Log in</Button>
            <Button className="font-medium shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">Get Started</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 bg-background border-b border-border p-4 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top-5">
            <a href="#features" className="text-sm font-medium p-2 hover:bg-muted rounded-lg" onClick={() => setIsMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="text-sm font-medium p-2 hover:bg-muted rounded-lg" onClick={() => setIsMenuOpen(false)}>How it Works</a>
            <a href="#testimonials" className="text-sm font-medium p-2 hover:bg-muted rounded-lg" onClick={() => setIsMenuOpen(false)}>Testimonials</a>
            <a href="#pricing" className="text-sm font-medium p-2 hover:bg-muted rounded-lg" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <div className="flex flex-col gap-2 mt-2">
              <Button variant="outline" className="w-full justify-center">Log in</Button>
              <Button className="w-full justify-center">Get Started</Button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none z-0">
            <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob"></div>
            <div className="absolute top-40 -left-20 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-20 left-1/3 w-[300px] h-[300px] bg-accent/10 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob animation-delay-4000"></div>
          </div>

          <div className="container relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col gap-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-secondary text-secondary-foreground text-xs font-semibold w-fit mx-auto lg:mx-0">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  New: AI-Powered Scheduling
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight text-foreground">
                  Seamless Scheduling for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Modern Teams</span>
                </h1>
                
                <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Eliminate the back-and-forth emails. Rendevio streamlines your meetings, appointments, and team collaboration with intelligent automation.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mt-4">
                  <Button size="lg" className="h-12 px-8 text-base shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300">
                    Start for Free <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                  <Button size="lg" variant="outline" className="h-12 px-8 text-base hover:bg-secondary/20 border-primary/20 text-primary">
                    <Play className="mr-2 w-4 h-4 fill-current" /> Watch Demo
                  </Button>
                </div>
                
                <div className="flex items-center gap-4 justify-center lg:justify-start mt-8 text-sm text-muted-foreground">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <p>Trusted by 10,000+ professionals</p>
                </div>
              </div>
              
              <div className="relative lg:h-[600px] flex items-center justify-center">
                <div className="relative w-full max-w-lg aspect-square lg:aspect-auto lg:h-full">
                  {/* Main Hero Image */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/5 rounded-3xl transform rotate-3 scale-95 opacity-50 blur-sm"></div>
                  <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-2xl border border-white/20 glass-card p-2">
                    <img 
                      src="/images/hero-collaboration.png" 
                      alt="Collaboration Interface" 
                      className="w-full h-full object-cover rounded-xl"
                    />
                    
                    {/* Floating Elements */}
                    <div className="absolute -left-8 top-1/4 glass p-4 rounded-xl shadow-lg animate-float hidden md:block">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Meeting Confirmed</p>
                          <p className="font-bold text-sm">Product Review</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="absolute -right-8 bottom-1/3 glass p-4 rounded-xl shadow-lg animate-float animation-delay-2000 hidden md:block">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                          <Users className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Team Availability</p>
                          <div className="flex gap-1 mt-1">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Logos Section */}
        <section className="py-10 border-y border-border/40 bg-muted/30">
          <div className="container">
            <p className="text-center text-sm font-medium text-muted-foreground mb-8">POWERING NEXT-GEN COMPANIES</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {['Acme Corp', 'GlobalTech', 'Nebula', 'FoxRun', 'Circle', 'Treva'].map((logo) => (
                <span key={logo} className="text-xl font-bold font-heading">{logo}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 lg:py-32 relative">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Everything you need to manage your time</h2>
              <p className="text-lg text-muted-foreground">
                Powerful features designed to help you focus on what matters most—your work, not your calendar.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="glass-card border-none shadow-lg overflow-hidden group">
                <CardContent className="p-0">
                  <div className="h-48 overflow-hidden bg-secondary/20 relative">
                    <img 
                      src="/images/feature-scheduling.png" 
                      alt="Smart Scheduling" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                  </div>
                  <div className="p-6 relative">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 -mt-12 shadow-lg bg-background">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Smart Scheduling</h3>
                    <p className="text-muted-foreground">
                      Share your availability with a simple link. Let others book time without the email ping-pong.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-none shadow-lg overflow-hidden group">
                <CardContent className="p-0">
                  <div className="h-48 overflow-hidden bg-secondary/20 relative">
                    <img 
                      src="/images/feature-mobile.png" 
                      alt="Mobile Access" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                  </div>
                  <div className="p-6 relative">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4 -mt-12 shadow-lg bg-background">
                      <Smartphone className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Mobile Access</h3>
                    <p className="text-muted-foreground">
                      Manage your schedule on the go. Our mobile-first design ensures you never miss a beat.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-none shadow-lg overflow-hidden group">
                <CardContent className="p-0">
                  <div className="h-48 overflow-hidden bg-secondary/20 relative">
                    <img 
                      src="/images/feature-analytics.png" 
                      alt="Analytics" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
                  </div>
                  <div className="p-6 relative">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4 -mt-12 shadow-lg bg-background">
                      <LayoutDashboard className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Insightful Analytics</h3>
                    <p className="text-muted-foreground">
                      Understand how you spend your time with detailed reports and productivity insights.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section id="how-it-works" className="py-20 bg-muted/30">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl transform -rotate-2 scale-105 opacity-20 blur-lg"></div>
                  <div className="relative bg-background rounded-2xl shadow-xl border border-border p-8">
                    <div className="space-y-8">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">1</div>
                        <div>
                          <h4 className="text-lg font-bold mb-1">Connect your calendar</h4>
                          <p className="text-muted-foreground text-sm">We integrate with Google, Outlook, and iCloud calendars to check for conflicts in real-time.</p>
                        </div>
                      </div>
                      <div className="w-px h-8 bg-border ml-5 -my-4"></div>
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">2</div>
                        <div>
                          <h4 className="text-lg font-bold mb-1">Set your preferences</h4>
                          <p className="text-muted-foreground text-sm">Define your working hours, buffer times, and daily limits to protect your schedule.</p>
                        </div>
                      </div>
                      <div className="w-px h-8 bg-border ml-5 -my-4"></div>
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">3</div>
                        <div>
                          <h4 className="text-lg font-bold mb-1">Share your link</h4>
                          <p className="text-muted-foreground text-sm">Send your personalized booking link to guests or embed it on your website.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Simple setup, powerful results</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Getting started with Rendevio takes less than 2 minutes. We've designed the onboarding process to be intuitive and frictionless, so you can start saving time immediately.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                      <Zap className="w-5 h-5" />
                    </div>
                    <h5 className="font-bold">Instant Sync</h5>
                    <p className="text-sm text-muted-foreground">Changes reflect immediately across all devices.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                      <Shield className="w-5 h-5" />
                    </div>
                    <h5 className="font-bold">Enterprise Security</h5>
                    <p className="text-sm text-muted-foreground">Bank-level encryption for your data.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
                      <Globe className="w-5 h-5" />
                    </div>
                    <h5 className="font-bold">Timezone Smart</h5>
                    <p className="text-sm text-muted-foreground">Auto-detection for seamless global meetings.</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <h5 className="font-bold">Automated Reminders</h5>
                    <p className="text-sm text-muted-foreground">Reduce no-shows with email & SMS alerts.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-32">
          <div className="container">
            <div className="relative rounded-3xl overflow-hidden bg-primary text-primary-foreground px-6 py-16 md:px-16 md:py-20 text-center">
              {/* Abstract Background */}
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
              </div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Ready to reclaim your time?</h2>
                <p className="text-lg md:text-xl text-primary-foreground/80 mb-10">
                  Join thousands of professionals who trust Rendevio to manage their schedule. Start your 14-day free trial today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-bold text-primary hover:bg-white">
                    Get Started for Free
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/30 text-white hover:bg-white/10">
                    Contact Sales
                  </Button>
                </div>
                <p className="mt-6 text-sm text-primary-foreground/60">No credit card required. Cancel anytime.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-md">
                  R
                </div>
                <span className="font-heading font-bold text-lg">Rendevio</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Making scheduling effortless for everyone, everywhere.
              </p>
              <div className="flex gap-4">
                {/* Social Icons Placeholder */}
                <div className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </div>
                <div className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Changelog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Rendevio Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
