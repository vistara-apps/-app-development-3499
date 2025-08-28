import React, { useState } from 'react'
import { 
  Wand2, 
  Target, 
  Image, 
  Type,
  Lightbulb,
  ArrowRight,
  Loader2
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { adTemplates } from '@/data/mockData'
import { useOpenAI } from '@/hooks/useOpenAI'

export default function AdBuilder() {
  const [step, setStep] = useState('template')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [productInfo, setProductInfo] = useState({
    name: '',
    category: '',
    benefits: '',
    pricePoint: ''
  })
  const [targetAudience, setTargetAudience] = useState('')
  const [adGoal, setAdGoal] = useState('')
  const [generatedCopy, setGeneratedCopy] = useState([])
  const [audienceInsights, setAudienceInsights] = useState('')

  const { generateAdCopy, generateAudienceInsights, loading, error } = useOpenAI()

  const handleGenerateCopy = async () => {
    const variations = await generateAdCopy(productInfo, targetAudience, adGoal)
    setGeneratedCopy(variations)
  }

  const handleGenerateInsights = async () => {
    const insights = await generateAudienceInsights(productInfo)
    setAudienceInsights(insights)
  }

  const renderTemplateSelection = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Choose Your Ad Template</h2>
        <p className="text-muted-foreground">
          Start with a proven template designed for your campaign type
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {adTemplates.map((template) => (
          <Card 
            key={template.id}
            className={`cursor-pointer transition-all hover:shadow-card ${
              selectedTemplate?.id === template.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedTemplate(template)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{template.title}</CardTitle>
                {template.recommended && (
                  <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full">
                    Recommended
                  </span>
                )}
              </div>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-sm">
                  <span className="font-medium">Category:</span> {template.category}
                </div>
                <div className="text-sm">
                  <span className="font-medium">Best for:</span> {template.targetAudience}
                </div>
                <div className="text-sm text-muted-foreground border-l-2 border-muted pl-3 mt-3">
                  "{template.copyTemplate}"
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-end">
        <Button 
          onClick={() => setStep('details')} 
          disabled={!selectedTemplate}
        >
          Continue
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )

  const renderProductDetails = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Tell Us About Your Product</h2>
        <p className="text-muted-foreground">
          Provide details to help us create targeted ad copy
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label htmlFor="productName">Product Name</Label>
            <Input
              id="productName"
              value={productInfo.name}
              onChange={(e) => setProductInfo(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Wireless Headphones Pro"
            />
          </div>

          <div>
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={productInfo.category}
              onChange={(e) => setProductInfo(prev => ({ ...prev, category: e.target.value }))}
              placeholder="e.g., Electronics, Fashion, Home & Garden"
            />
          </div>

          <div>
            <Label htmlFor="benefits">Key Benefits</Label>
            <Input
              id="benefits"
              value={productInfo.benefits}
              onChange={(e) => setProductInfo(prev => ({ ...prev, benefits: e.target.value }))}
              placeholder="e.g., Noise-canceling, 30-hour battery"
            />
          </div>

          <div>
            <Label htmlFor="pricePoint">Price Point</Label>
            <Input
              id="pricePoint"
              value={productInfo.pricePoint}
              onChange={(e) => setProductInfo(prev => ({ ...prev, pricePoint: e.target.value }))}
              placeholder="e.g., Premium ($200+), Budget ($50-100)"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="targetAudience">Target Audience</Label>
            <Input
              id="targetAudience"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g., Tech enthusiasts, 25-45 years old"
            />
          </div>

          <div>
            <Label htmlFor="adGoal">Campaign Goal</Label>
            <Input
              id="adGoal"
              value={adGoal}
              onChange={(e) => setAdGoal(e.target.value)}
              placeholder="e.g., Drive sales, Increase awareness"
            />
          </div>

          <Button 
            onClick={handleGenerateInsights}
            variant="outline" 
            className="w-full"
            disabled={loading || !productInfo.name || !productInfo.category}
          >
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Lightbulb className="mr-2 h-4 w-4" />
            )}
            Get AI Audience Insights
          </Button>

          {audienceInsights && (
            <Alert>
              <Lightbulb className="h-4 w-4" />
              <AlertDescription className="whitespace-pre-line text-sm">
                {audienceInsights}
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setStep('template')}>
          Back
        </Button>
        <Button 
          onClick={() => setStep('generate')}
          disabled={!productInfo.name || !targetAudience || !adGoal}
        >
          Generate Ad Copy
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )

  const renderGenerate = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">AI-Generated Ad Copy</h2>
        <p className="text-muted-foreground">
          Review and customize your AI-generated ad variations
        </p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex justify-center">
        <Button 
          onClick={handleGenerateCopy}
          disabled={loading}
          size="lg"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              Generate Ad Copy
            </>
          )}
        </Button>
      </div>

      {generatedCopy.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Generated Variations:</h3>
          <div className="grid gap-4">
            {generatedCopy.map((copy, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium mb-2">Variation {index + 1}</h4>
                    <p className="text-sm">{copy}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Use This
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setStep('details')}>
          Back
        </Button>
        <Button disabled={generatedCopy.length === 0}>
          Create Campaign
        </Button>
      </div>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Ad Builder</h1>
        <p className="text-muted-foreground mt-1">
          Create high-converting ads with AI-powered tools
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center space-x-4 mb-8">
        <div className={`flex items-center space-x-2 ${step === 'template' ? 'text-primary' : step === 'details' || step === 'generate' ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step === 'template' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
            1
          </div>
          <span className="text-sm font-medium">Choose Template</span>
        </div>
        <div className="w-8 h-px bg-muted"></div>
        <div className={`flex items-center space-x-2 ${step === 'details' ? 'text-primary' : step === 'generate' ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step === 'details' ? 'bg-primary text-primary-foreground' : step === 'generate' ? 'bg-muted' : 'bg-muted'}`}>
            2
          </div>
          <span className="text-sm font-medium">Product Details</span>
        </div>
        <div className="w-8 h-px bg-muted"></div>
        <div className={`flex items-center space-x-2 ${step === 'generate' ? 'text-primary' : 'text-muted-foreground'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step === 'generate' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
            3
          </div>
          <span className="text-sm font-medium">Generate & Review</span>
        </div>
      </div>

      {/* Step Content */}
      <Card variant="elevated">
        <CardContent className="p-8">
          {step === 'template' && renderTemplateSelection()}
          {step === 'details' && renderProductDetails()}
          {step === 'generate' && renderGenerate()}
        </CardContent>
      </Card>
    </div>
  )
}