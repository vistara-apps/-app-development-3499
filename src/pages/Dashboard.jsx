import React from 'react'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  Users,
  PlusCircle,
  ArrowRight
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatCurrency, formatNumber, calculateROI } from '@/lib/utils'
import { mockCampaigns, mockPerformanceMetrics } from '@/data/mockData'

export default function Dashboard() {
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
      trend: '+2 this month'
    },
    {
      title: 'Total Spend',
      value: formatCurrency(totalSpend),
      icon: DollarSign,
      trend: '+12% from last month'
    },
    {
      title: 'Conversions',
      value: totalConversions,
      icon: Users,
      trend: '+18% from last month'
    },
    {
      title: 'Average ROI',
      value: `${avgROI.toFixed(1)}%`,
      icon: TrendingUp,
      trend: '+5.2% from last month'
    }
  ]

  const recentCampaigns = mockCampaigns.slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what's happening with your campaigns.
          </p>
        </div>
        <Link to="/ad-builder">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Campaign
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} variant="elevated">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-accent mt-1">
                  {stat.trend}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Recent Campaigns */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Campaigns</CardTitle>
              <Link to="/campaigns">
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <CardDescription>
              Your latest campaign activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentCampaigns.map((campaign) => (
                <div key={campaign.campaignId} className="flex items-center justify-between p-3 border rounded-md">
                  <div>
                    <h4 className="font-medium">{campaign.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {campaign.targetAudience}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      campaign.status === 'active' ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'
                    }`}>
                      {campaign.status}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {formatCurrency(campaign.budget)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Get started with common tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Link to="/ad-builder">
                <Button variant="outline" className="w-full justify-start">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Create New Campaign
                </Button>
              </Link>
              <Link to="/performance">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  View Performance
                </Button>
              </Link>
              <Link to="/talent">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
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