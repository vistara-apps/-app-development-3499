export const mockCampaigns = [
  {
    campaignId: 'camp_1',
    userId: 'user_1',
    name: 'Summer Sale 2024',
    objective: 'conversions',
    targetAudience: 'Women 25-45, Fashion Interest',
    budget: 2500,
    startDate: '2024-01-15',
    endDate: '2024-02-15',
    status: 'active',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-15'
  },
  {
    campaignId: 'camp_2',
    userId: 'user_1',
    name: 'Product Launch',
    objective: 'awareness',
    targetAudience: 'Tech Enthusiasts 18-35',
    budget: 1500,
    startDate: '2024-01-20',
    endDate: '2024-02-20',
    status: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20'
  },
  {
    campaignId: 'camp_3',
    userId: 'user_1',
    name: 'Holiday Special',
    objective: 'conversions',
    targetAudience: 'All Ages, Holiday Shoppers',
    budget: 3000,
    startDate: '2023-12-01',
    endDate: '2023-12-31',
    status: 'completed',
    createdAt: '2023-11-25',
    updatedAt: '2023-12-31'
  }
]

export const mockAds = [
  {
    adId: 'ad_1',
    campaignId: 'camp_1',
    adType: 'image',
    copy: 'Transform your summer wardrobe with 50% off premium styles!',
    visualUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
    status: 'active',
    platform: 'facebook',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    adId: 'ad_2',
    campaignId: 'camp_2',
    adType: 'video',
    copy: 'Introducing the future of productivity. Get early access now.',
    visualUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400',
    status: 'active',
    platform: 'instagram',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20'
  }
]

export const mockPerformanceMetrics = [
  {
    metricId: 'metric_1',
    adId: 'ad_1',
    date: '2024-01-20',
    impressions: 25000,
    clicks: 1250,
    conversions: 85,
    spend: 450,
    roi: 188.9
  },
  {
    metricId: 'metric_2',
    adId: 'ad_2',
    date: '2024-01-20',
    impressions: 18000,
    clicks: 720,
    conversions: 32,
    spend: 320,
    roi: 125.0
  },
  {
    metricId: 'metric_3',
    adId: 'ad_1',
    date: '2024-01-19',
    impressions: 22000,
    clicks: 1100,
    conversions: 78,
    spend: 420,
    roi: 165.7
  }
]

export const mockTalent = [
  {
    talentId: 'talent_1',
    name: 'Sarah Chen',
    specialty: 'Social Media Designer',
    rate: 75,
    portfolioUrl: 'https://sarahchen.design',
    rating: 4.9,
    completedProjects: 156,
    createdAt: '2023-08-15',
    updatedAt: '2024-01-15'
  },
  {
    talentId: 'talent_2',
    name: 'Marcus Rodriguez',
    specialty: 'Copywriter',
    rate: 85,
    portfolioUrl: 'https://marcuswords.com',
    rating: 4.8,
    completedProjects: 203,
    createdAt: '2023-06-10',
    updatedAt: '2024-01-10'
  },
  {
    talentId: 'talent_3',
    name: 'Emma Thompson',
    specialty: 'Video Producer',
    rate: 120,
    portfolioUrl: 'https://emmavideo.co',
    rating: 5.0,
    completedProjects: 89,
    createdAt: '2023-09-22',
    updatedAt: '2024-01-12'
  }
]

export const adTemplates = [
  {
    id: 'template_1',
    category: 'E-commerce',
    title: 'Sale Announcement',
    description: 'Perfect for promoting discounts and limited-time offers',
    copyTemplate: 'Save {discount}% on {product_category}! Limited time offer - shop now before it\'s gone.',
    visualStyle: 'bold_text_overlay',
    targetAudience: 'Existing customers, Deal seekers',
    recommended: true
  },
  {
    id: 'template_2',
    category: 'Product Launch',
    title: 'New Product Reveal',
    description: 'Generate excitement for new product introductions',
    copyTemplate: 'Introducing {product_name} - the {key_benefit} you\'ve been waiting for. Get early access now.',
    visualStyle: 'product_showcase',
    targetAudience: 'Early adopters, Brand followers',
    recommended: false
  },
  {
    id: 'template_3',
    category: 'Brand Awareness',
    title: 'Story-Driven Content',
    description: 'Build emotional connection with your audience',
    copyTemplate: 'Every {customer_type} deserves {core_value}. That\'s why we created {brand_name}.',
    visualStyle: 'lifestyle_imagery',
    targetAudience: 'Broad demographic, Brand-conscious consumers',
    recommended: false
  }
]