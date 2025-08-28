import React, { useState } from 'react'
import { 
  Users, 
  Star, 
  Search,
  Filter,
  MessageCircle,
  ExternalLink,
  Heart,
  DollarSign
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { formatCurrency } from '@/lib/utils'
import { mockTalent } from '@/data/mockData'

export default function Talent() {
  const [searchQuery, setSearchQuery] = useState('')
  const [specialtyFilter, setSpecialtyFilter] = useState('all')
  const [savedTalent, setSavedTalent] = useState(new Set())

  const specialties = ['all', 'Designer', 'Copywriter', 'Video Producer', 'Influencer']

  const filteredTalent = mockTalent.filter(talent => {
    const matchesSearch = talent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         talent.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSpecialty = specialtyFilter === 'all' || 
                            talent.specialty.toLowerCase().includes(specialtyFilter.toLowerCase())
    
    return matchesSearch && matchesSpecialty
  })

  const toggleSave = (talentId) => {
    const newSaved = new Set(savedTalent)
    if (newSaved.has(talentId)) {
      newSaved.delete(talentId)
    } else {
      newSaved.add(talentId)
    }
    setSavedTalent(newSaved)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Talent Marketplace</h1>
          <p className="text-muted-foreground mt-1">
            Connect with pre-vetted creative professionals to enhance your campaigns
          </p>
        </div>
        <Button variant="outline">
          <Filter className="mr-2 h-4 w-4" />
          Advanced Filters
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search talent by name or skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {specialties.map((specialty) => (
                <Button
                  key={specialty}
                  variant={specialtyFilter === specialty ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setSpecialtyFilter(specialty)}
                >
                  {specialty === 'all' ? 'All' : specialty}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card variant="elevated">
          <CardContent className="pt-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-primary mr-3" />
              <div>
                <div className="text-2xl font-bold">{mockTalent.length}+</div>
                <div className="text-sm text-muted-foreground">Verified Creators</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card variant="elevated">
          <CardContent className="pt-6">
            <div className="flex items-center">
              <Star className="h-8 w-8 text-accent mr-3" />
              <div>
                <div className="text-2xl font-bold">4.9</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card variant="elevated">
          <CardContent className="pt-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-accent mr-3" />
              <div>
                <div className="text-2xl font-bold">$75</div>
                <div className="text-sm text-muted-foreground">Average Hourly Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Talent Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredTalent.map((talent) => (
          <Card key={talent.talentId} variant="elevated" className="group hover:shadow-lg transition-all duration-200">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                    {talent.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{talent.name}</CardTitle>
                    <CardDescription>{talent.specialty}</CardDescription>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleSave(talent.talentId)}
                  className={savedTalent.has(talent.talentId) ? 'text-red-500' : ''}
                >
                  <Heart className={`h-4 w-4 ${savedTalent.has(talent.talentId) ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Rating and Projects */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    <span className="font-medium">{talent.rating}</span>
                    <span className="text-muted-foreground ml-1">
                      ({talent.completedProjects} projects)
                    </span>
                  </div>
                  <div className="font-medium">
                    {formatCurrency(talent.rate)}/hr
                  </div>
                </div>

                {/* Sample work or skills */}
                <div className="text-sm text-muted-foreground">
                  Specializes in creating high-converting ad creatives with proven track record
                  in {talent.specialty.toLowerCase()} for small to medium businesses.
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Message
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(talent.portfolioUrl, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredTalent.length === 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No talent found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or browse all available talent.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchQuery('')
                  setSpecialtyFilter('all')
                }}
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}