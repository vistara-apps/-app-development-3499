import React, { useState } from 'react'
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Users,
  Target,
  Eye,
  MousePointer,
  Calendar
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts'
import { formatCurrency, formatNumber, calculateROI } from '@/lib/utils'
import { mockPerformanceMetrics, mockCampaigns } from '@/data/mockData'

export default function Performance() {
  const [timeRange, setTimeRange] = useState('7d')

  // Calculate aggregated metrics
  const totalImpressions = mockPerformanceMetrics.reduce((sum, metric) => sum + metric.impressions, 0)
  const totalClicks = mockPerformanceMetrics.reduce((sum, metric) => sum + metric.clicks, 0)
  const totalConversions = mockPerformanceMetrics.reduce((sum, metric) => sum + metric.conversions, 0)
  const totalSpend = mockPerformanceMetrics.reduce((sum, metric) => sum + metric.spend, 0)
  const avgROI = mockPerformanceMetrics.reduce((sum, metric) => sum + metric.roi, 0) / mockPerformanceMetrics.length

  const ctr = (totalClicks / totalImpressions) * 100
  const conversionRate = (totalConversions / totalClicks) * 100

  const performanceCards = [
    {
      title: 'Total Impressions',
      value: formatNumber(totalImpressions),
      change: '+12.5%',
      trend: 'up',
      icon: Eye
    },
    {
      title: 'Total Clicks',
      value: formatNumber(totalClicks),
      change: '+8.2%',
      trend: 'up',
      icon: MousePointer
    },
    {
      title: 'Conversions',
      value: totalConversions,
      change: '+15.3%',
      trend: 'up',
      icon: Target
    },
    {
      title: 'Total Spend',
      value: formatCurrency(totalSpend),
      change: '+5.1%',
      trend: 'up',
      icon: DollarSign
    },
    {
      title: 'Click-Through Rate',
      value: `${ctr.toFixed(2)}%`,
      change: '-0.3%',
      trend: 'down',
      icon: TrendingUp
    },
    {
      title: 'Conversion Rate',
      value: `${conversionRate.toFixed(2)}%`,
      change: '+2.1%',
      trend: 'up',
      icon: Users
    }
  ]

  // Sample chart data (in real app, this would be calculated from metrics)
  const chartData = [
    { date: 'Jan 15', impressions: 22000, clicks: 1100, conversions: 78, spend: 420 },
    { date: 'Jan 16', impressions: 25000, clicks: 1250, conversions: 85, spend: 450 },
    { date: 'Jan 17', impressions: 28000, clicks: 1400, conversions: 92, spend: 480 },
    { date: 'Jan 18', impressions: 24000, clicks: 1200, conversions: 88, spend: 430 },
    { date: 'Jan 19', impressions: 26000, clicks: 1300, conversions: 95, spend: 470 },
    { date: 'Jan 20', impressions: 30000, clicks: 1500, conversions: 105, spend: 520 },
    { date: 'Jan 21', impressions: 27000, clicks: 1350, conversions: 98, spend: 490 }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Performance Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Track your campaign performance with clear, actionable insights
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button 
            variant={timeRange === '7d' ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => setTimeRange('7d')}
          >
            7 Days
          </Button>
          <Button 
            variant={timeRange === '30d' ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => setTimeRange('30d')}
          >
            30 Days
          </Button>
          <Button 
            variant={timeRange === '90d' ? 'primary' : 'outline'} 
            size="sm"
            onClick={() => setTimeRange('90d')}
          >
            90 Days
          </Button>
        </div>
      </div>

      {/* Performance Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {performanceCards.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.title} variant="elevated">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <div className="flex items-center mt-1">
                  {card.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-accent mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-destructive mr-1" />
                  )}
                  <span className={`text-xs ${card.trend === 'up' ? 'text-accent' : 'text-destructive'}`}>
                    {card.change} from last period
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts Section */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="conversions">Conversions</TabsTrigger>
          <TabsTrigger value="spend">Spend Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Impressions & Clicks</CardTitle>
                <CardDescription>
                  Daily performance over the selected period
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="impressions" 
                      stackId="1"
                      stroke="hsl(210, 80%, 50%)" 
                      fill="hsl(210, 80%, 50%)" 
                      fillOpacity={0.2}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="clicks" 
                      stackId="2"
                      stroke="hsl(160, 70%, 45%)" 
                      fill="hsl(160, 70%, 45%)"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <CardTitle>ROI Trend</CardTitle>
                <CardDescription>
                  Return on investment over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="conversions" 
                      stroke="hsl(160, 70%, 45%)" 
                      strokeWidth={3}
                      dot={{ fill: "hsl(160, 70%, 45%)" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-6">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Engagement Metrics</CardTitle>
              <CardDescription>
                Click-through rates and engagement patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="clicks" fill="hsl(210, 80%, 50%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conversions" className="space-y-6">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Conversion Analysis</CardTitle>
              <CardDescription>
                Track your conversion performance and trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="conversions" 
                    stroke="hsl(160, 70%, 45%)" 
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="spend" className="space-y-6">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Spend Analysis</CardTitle>
              <CardDescription>
                Monitor your advertising spend and efficiency
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="spend" 
                    stroke="hsl(210, 80%, 50%)" 
                    fill="hsl(210, 80%, 50%)"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}