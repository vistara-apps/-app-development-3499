import React from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, 
  Target, 
  Wand2, 
  BarChart3, 
  Users,
  CheckCircle,
  Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Landing() {
  const features = [
    {
      icon: Wand2,
      title: 'Template-Driven Ad Builder',
      description: 'Create high-converting ads with pre-vetted templates and AI-powered copy generation.'
    },
    {
      icon: Target,
      title: 'AI-Powered Targeting',
      description: 'Automatically identify and reach the most relevant customer segments for your products.'
    },
    {
      icon: BarChart3,
      title: 'Jargon-Free Analytics',
      description: 'Understand your ad performance with clear metrics directly linked to business outcomes.'
    },
    {
      icon: Users,
      title: 'Curated Talent Network',
      description: 'Connect with pre-vetted creative professionals to enhance your campaigns.'
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Chen',
      company: 'Bloom Botanicals',
      content: 'AdSimple helped us increase our ROAS by 180% in just 3 months. The AI targeting is incredible!',
      rating: 5
    },
    {
      name: 'Marcus Rodriguez',
      company: 'Tech Startup Co',
      content: 'Finally, a platform that speaks our language. No more confusing metrics - just clear results.',
      rating: 5
    },
    {
      name: 'Emma Thompson',
      company: 'Local Coffee Shop',
      content: 'The template builder saved us thousands on creative agencies. Our ads look professional and convert well.',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-surface">
        <div className="container flex items-center justify-between py-4">
          <h1 className="text-xl font-bold">AdSimple</h1>
          <div className="flex items-center space-x-4">
            <Link to="/dashboard">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link to="/dashboard">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">
            Advertising Made Simple for Small Brands
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Create and manage effective digital ad campaigns without enterprise budgets or technical expertise. 
            Get AI-powered targeting, jargon-free analytics, and access to creative talent.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Link to="/dashboard">
              <Button size="lg">
                Start Your Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              Watch Demo
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            No credit card required • 14-day free trial
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Everything you need to succeed</h2>
          <p className="text-lg text-muted-foreground">
            Powerful tools designed specifically for small businesses
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} variant="elevated" className="text-center">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Loved by small businesses</h2>
          <p className="text-lg text-muted-foreground">
            See how AdSimple is helping brands grow their business
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} variant="elevated">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-sm mb-4">"{testimonial.content}"</p>
                <div>
                  <div className="font-medium">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Simple, transparent pricing</h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that fits your business needs
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Starter</CardTitle>
              <CardDescription>Perfect for getting started</CardDescription>
              <div className="text-3xl font-bold">$99<span className="text-lg font-normal text-muted-foreground">/month</span></div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Up to 5 campaigns</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">AI ad copy generation</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Basic analytics</span>
              </div>
              <Button className="w-full mt-6" variant="outline">Get Started</Button>
            </CardContent>
          </Card>

          <Card variant="elevated" className="ring-2 ring-primary">
            <CardHeader>
              <CardTitle>Professional</CardTitle>
              <CardDescription>Most popular choice</CardDescription>
              <div className="text-3xl font-bold">$199<span className="text-lg font-normal text-muted-foreground">/month</span></div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Unlimited campaigns</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Advanced AI targeting</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Full analytics suite</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Talent marketplace access</span>
              </div>
              <Button className="w-full mt-6">Get Started</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Enterprise</CardTitle>
              <CardDescription>For growing businesses</CardDescription>
              <div className="text-3xl font-bold">$499<span className="text-lg font-normal text-muted-foreground">/month</span></div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Everything in Professional</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Priority support</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Custom integrations</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent mr-3" />
                <span className="text-sm">Dedicated account manager</span>
              </div>
              <Button className="w-full mt-6" variant="outline">Contact Sales</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20">
        <Card variant="elevated" className="bg-primary text-primary-foreground">
          <CardContent className="text-center py-16">
            <h2 className="text-3xl font-bold mb-4">Ready to simplify your advertising?</h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of small businesses already growing with AdSimple
            </p>
            <Link to="/dashboard">
              <Button size="lg" variant="secondary">
                Start Your Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-surface py-12">
        <div className="container">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold">AdSimple</h3>
              <p className="text-sm text-muted-foreground">Advertising made simple for small brands.</p>
            </div>
            <div className="flex space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground">Privacy</a>
              <a href="#" className="hover:text-foreground">Terms</a>
              <a href="#" className="hover:text-foreground">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}