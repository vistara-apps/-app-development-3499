import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  Users,
  PlusCircle,
  ArrowRight,
  Loader2
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatNumber, calculateROI } from '@/lib/utils'
import { mockCampaigns, mockPerformanceMetrics } from '@/data/mockData'

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(false)

  // Calculate summary statistics
  const activeCampaigns = mockCampaigns.filter(c => c.status === 'active').length
  const totalSpend = mockPerformanceMetrics.reduce((sum, metric) => sum + metric.spend, 0)
  const totalConversions = mockPerformanceMetrics.reduce((sum, metric) => sum + metric.conversions, 0)
  const avgROI = mockPerformanceMetrics.reduce((sum, metric) => sum + metric.roi, 0) / mockPerformanceMetrics.length

  const stats = [
    {
      title: 'Active Campaigns',
      value: activeCampaigns,
      icon: Target,
      trend: '+2 this month',
      trendType: 'positive'
    },
    {
      title: 'Total Spend',
      value: formatCurrency(totalSpend),
      icon: DollarSign,
      trend: '+12% from last month',
      trendType: 'neutral'
    },
    {
      title: 'Conversions',
      value: totalConversions,
      icon: Users,
      trend: '+18% from last month',
      trendType: 'positive'
    },
    {
      title: 'Average ROI',
      value: `${avgROI.toFixed(1)}%`,
      icon: TrendingUp,
      trend: '+5.2% from last month',
      trendType: 'positive'
    }
  ]

  const recentCampaigns = mockCampaigns.slice(0, 3)

  // Simulate loading for demo purposes
  const handleCreateCampaign = () => {
    setIsLoading(true)
    // In a real app, this would be an API call
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">
            Welcome back! Here's what's happening with your campaigns.
          </p>
        </div>
        <Link to="/ad-builder" className="self-start sm:self-auto">
          <Button onClick={handleCreateCampaign} disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <PlusCircle className="mr-2 h-4 w-4" />
            )}
            Create Campaign
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} variant="elevated" className="overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold">{stat.value}</div>
                <p className={`text-xs mt-1 ${
                  stat.trendType === 'positive' ? 'text-accent' : 
                  stat.trendType === 'negative' ? 'text-destructive' : 
                  'text-muted-foreground'
                }`}>
                  {stat.trendType === 'positive' && <TrendingUp className="inline h-3 w-3 mr-1" />}
                  {stat.trend}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Recent Campaigns and Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Campaigns */}
        <Card variant="elevated" className="overflow-hidden">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <CardTitle>Recent Campaigns</CardTitle>
              <Link to="/campaigns">
                <Button variant="ghost" size="sm" className="h-8">
                  <span className="sm:inline">View All</span>
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <CardDescription>
              Your latest campaign activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentCampaigns.map((campaign) => (
                <div 
                  key={campaign.campaignId} 
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-md gap-2"
                >
                  <div>
                    <h4 className="font-medium">{campaign.name}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {campaign.targetAudience}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:flex-col sm:items-end">
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      campaign.status === 'active' ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'
                    }`}>
                      {campaign.status}
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground sm:mt-1">
                      {formatCurrency(campaign.budget)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card variant="elevated" className="overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Get started with common tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Link to="/ad-builder">
                <Button variant="outline" className="w-full justify-start">
                  <PlusCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                  Create New Campaign
                </Button>
              </Link>
              <Link to="/performance">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" aria-hidden="true" />
                  View Performance
                </Button>
              </Link>
              <Link to="/talent">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" aria-hidden="true" />
                  Find Talent
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
