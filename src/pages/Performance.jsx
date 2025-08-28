import React, { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  Users,
  Target,
  Eye,
  MousePointer,
  Calendar,
  Info,
  Loader2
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
  const [isLoading, setIsLoading] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  
  // Handle responsive behavior
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    // Initial check
    checkScreenSize()
    
    // Add event listener
    window.addEventListener('resize', checkScreenSize)
    
    // Cleanup
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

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
      icon: Eye,
      tooltip: 'Number of times your ads were shown to users'
    },
    {
      title: 'Total Clicks',
      value: formatNumber(totalClicks),
      change: '+8.2%',
      trend: 'up',
      icon: MousePointer,
      tooltip: 'Number of times users clicked on your ads'
    },
    {
      title: 'Conversions',
      value: totalConversions,
      change: '+15.3%',
      trend: 'up',
      icon: Target,
      tooltip: 'Number of users who completed a desired action after clicking'
    },
    {
      title: 'Total Spend',
      value: formatCurrency(totalSpend),
      change: '+5.1%',
      trend: 'up',
      icon: DollarSign,
      tooltip: 'Total amount spent on your ad campaigns'
    },
    {
      title: 'Click-Through Rate',
      value: `${ctr.toFixed(2)}%`,
      change: '-0.3%',
      trend: 'down',
      icon: TrendingUp,
      tooltip: 'Percentage of impressions that resulted in clicks'
    },
    {
      title: 'Conversion Rate',
      value: `${conversionRate.toFixed(2)}%`,
      change: '+2.1%',
      trend: 'up',
      icon: Users,
      tooltip: 'Percentage of clicks that resulted in conversions'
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Performance Dashboard</h1>
          <p className="text-muted-foreground mt-1 text-sm sm:text-base">
            Track your campaign performance with clear, actionable insights
          </p>
        </div>
        <div className="flex items-center gap-1 sm:gap-2 self-start sm:self-auto">
          <Button 
            variant={timeRange === '7d' ? 'primary' : 'outline'} 
            size="sm"
            className="text-xs sm:text-sm px-2 sm:px-3"
            onClick={() => {
              setIsLoading(true);
              setTimeRange('7d');
              setTimeout(() => setIsLoading(false), 500);
            }}
            disabled={isLoading}
          >
            {isLoading && timeRange === '7d' ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : null}
            7 Days
          </Button>
          <Button 
            variant={timeRange === '30d' ? 'primary' : 'outline'} 
            size="sm"
            className="text-xs sm:text-sm px-2 sm:px-3"
            onClick={() => {
              setIsLoading(true);
              setTimeRange('30d');
              setTimeout(() => setIsLoading(false), 500);
            }}
            disabled={isLoading}
          >
            {isLoading && timeRange === '30d' ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : null}
            30 Days
          </Button>
          <Button 
            variant={timeRange === '90d' ? 'primary' : 'outline'} 
            size="sm"
            className="text-xs sm:text-sm px-2 sm:px-3"
            onClick={() => {
              setIsLoading(true);
              setTimeRange('90d');
              setTimeout(() => setIsLoading(false), 500);
            }}
            disabled={isLoading}
          >
            {isLoading && timeRange === '90d' ? <Loader2 className="h-3 w-3 mr-1 animate-spin" /> : null}
            90 Days
          </Button>
        </div>
      </div>

      {/* Performance Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {performanceCards.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.title} variant="elevated" className="overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {card.title}
                  </CardTitle>
                  <div className="relative group ml-1">
                    <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                    <div className="absolute left-0 bottom-full mb-2 w-48 p-2 bg-foreground text-background text-xs rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity z-50">
                      {card.tooltip}
                    </div>
                  </div>
                </div>
                <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </CardHeader>
              <CardContent>
                <div className="text-xl sm:text-2xl font-bold">{card.value}</div>
                <div className="flex items-center mt-1">
                  {card.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-accent mr-1" aria-hidden="true" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-destructive mr-1" aria-hidden="true" />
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
        <TabsList className="w-full overflow-x-auto flex-nowrap justify-start sm:justify-center">
          <TabsTrigger value="overview" className="flex-shrink-0">Overview</TabsTrigger>
          <TabsTrigger value="engagement" className="flex-shrink-0">Engagement</TabsTrigger>
          <TabsTrigger value="conversions" className="flex-shrink-0">Conversions</TabsTrigger>
          <TabsTrigger value="spend" className="flex-shrink-0">Spend Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card variant="elevated" className="overflow-hidden">
              <CardHeader className="pb-3">
                <CardTitle>Impressions & Clicks</CardTitle>
                <CardDescription>
                  Daily performance over the selected period
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0 sm:p-6">
                <div className="h-[250px] sm:h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="date" 
                        tick={{ fontSize: isMobile ? 10 : 12 }}
                        tickMargin={5}
                      />
                      <YAxis 
                        tick={{ fontSize: isMobile ? 10 : 12 }}
                        tickFormatter={(value) => isMobile ? formatNumber(value) : value}
                      />
                      <Tooltip 
                        contentStyle={{ fontSize: '12px' }}
                        formatter={(value) => [formatNumber(value), '']}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="impressions" 
                        name="Impressions"
                        stackId="1"
                        stroke="hsl(210, 80%, 50%)" 
                        fill="hsl(210, 80%, 50%)" 
                        fillOpacity={0.2}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="clicks" 
                        name="Clicks"
                        stackId="2"
                        stroke="hsl(160, 70%, 45%)" 
                        fill="hsl(160, 70%, 45%)"
                        fillOpacity={0.2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card variant="elevated" className="overflow-hidden">
              <CardHeader className="pb-3">
                <CardTitle>ROI Trend</CardTitle>
                <CardDescription>
                  Return on investment over time
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0 sm:p-6">
                <div className="h-[250px] sm:h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="date" 
                        tick={{ fontSize: isMobile ? 10 : 12 }}
                        tickMargin={5}
                      />
                      <YAxis 
                        tick={{ fontSize: isMobile ? 10 : 12 }}
                      />
                      <Tooltip 
                        contentStyle={{ fontSize: '12px' }}
                        formatter={(value) => [`${value} conversions`, '']}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="conversions" 
                        name="Conversions"
                        stroke="hsl(160, 70%, 45%)" 
                        strokeWidth={3}
                        dot={{ fill: "hsl(160, 70%, 45%)" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-6">
          <Card variant="elevated" className="overflow-hidden">
            <CardHeader className="pb-3">
              <CardTitle>Engagement Metrics</CardTitle>
              <CardDescription>
                Click-through rates and engagement patterns
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 sm:p-6">
              <div className="h-[300px] sm:h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: isMobile ? 10 : 12 }}
                      tickMargin={5}
                    />
                    <YAxis 
                      tick={{ fontSize: isMobile ? 10 : 12 }}
                      tickFormatter={(value) => isMobile ? formatNumber(value) : value}
                    />
                    <Tooltip 
                      contentStyle={{ fontSize: '12px' }}
                      formatter={(value) => [`${formatNumber(value)} clicks`, '']}
                    />
                    <Bar 
                      dataKey="clicks" 
                      name="Clicks"
                      fill="hsl(210, 80%, 50%)" 
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conversions" className="space-y-6">
          <Card variant="elevated" className="overflow-hidden">
            <CardHeader className="pb-3">
              <CardTitle>Conversion Analysis</CardTitle>
              <CardDescription>
                Track your conversion performance and trends
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 sm:p-6">
              <div className="h-[300px] sm:h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: isMobile ? 10 : 12 }}
                      tickMargin={5}
                    />
                    <YAxis 
                      tick={{ fontSize: isMobile ? 10 : 12 }}
                    />
                    <Tooltip 
                      contentStyle={{ fontSize: '12px' }}
                      formatter={(value) => [`${value} conversions`, '']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="conversions" 
                      name="Conversions"
                      stroke="hsl(160, 70%, 45%)" 
                      strokeWidth={3}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="spend" className="space-y-6">
          <Card variant="elevated" className="overflow-hidden">
            <CardHeader className="pb-3">
              <CardTitle>Spend Analysis</CardTitle>
              <CardDescription>
                Monitor your advertising spend and efficiency
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0 sm:p-6">
              <div className="h-[300px] sm:h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fontSize: isMobile ? 10 : 12 }}
                      tickMargin={5}
                    />
                    <YAxis 
                      tick={{ fontSize: isMobile ? 10 : 12 }}
                      tickFormatter={(value) => isMobile ? formatCurrency(value).replace('.00', '') : formatCurrency(value)}
                    />
                    <Tooltip 
                      contentStyle={{ fontSize: '12px' }}
                      formatter={(value) => [formatCurrency(value), '']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="spend" 
                      name="Spend"
                      stroke="hsl(210, 80%, 50%)" 
                      fill="hsl(210, 80%, 50%)"
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
