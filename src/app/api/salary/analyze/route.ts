import { NextRequest, NextResponse } from 'next/server'

interface SalaryData {
  role: string
  location?: string
  experience?: string
}

const salaryDatabase = {
  'python-developer': {
    germany: {
      average: 47500,
      median: 47500,
      top25: 65000,
      entry: 42000,
      experienced: 72000
    },
    leipzig: {
      average: 45500,
      median: 45000,
      top25: 62000,
      entry: 40000,
      experienced: 68000
    },
    berlin: {
      average: 52000,
      median: 51000,
      top25: 70000,
      entry: 46000,
      experienced: 78000
    },
    munich: {
      average: 58000,
      median: 57000,
      top25: 75000,
      entry: 52000,
      experienced: 85000
    }
  },
  'data-analyst': {
    germany: {
      average: 55240,
      median: 52000,
      top25: 70000,
      entry: 45000,
      experienced: 78000
    },
    leipzig: {
      average: 52000,
      median: 50000,
      top25: 68000,
      entry: 43000,
      experienced: 72000
    },
    berlin: {
      average: 58000,
      median: 56000,
      top25: 75000,
      entry: 48000,
      experienced: 82000
    },
    munich: {
      average: 62000,
      median: 60000,
      top25: 80000,
      entry: 52000,
      experienced: 90000
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const salaryRequest: SalaryData = await request.json()
    
    const { role, location = 'germany', experience = 'entry' } = salaryRequest
    
    // Validate role
    if (!salaryDatabase[role as keyof typeof salaryDatabase]) {
      return NextResponse.json({ error: 'Invalid role specified' }, { status: 400 })
    }

    // Get salary data for the role and location
    const roleData = salaryDatabase[role as keyof typeof salaryDatabase]
    const locationData = roleData[location as keyof typeof roleData] || roleData.germany
    
    // Calculate experience-based salary
    let baseSalary = locationData.entry
    if (experience === 'experienced') {
      baseSalary = locationData.experienced
    } else if (experience === 'median') {
      baseSalary = locationData.median
    }

    // Generate market insights
    const marketInsights = generateMarketInsights(role, location)
    
    return NextResponse.json({
      success: true,
      salary: {
        base: baseSalary,
        average: locationData.average,
        median: locationData.median,
        top25: locationData.top25,
        entry: locationData.entry,
        experienced: locationData.experienced
      },
      location,
      role,
      marketInsights,
      negotiationTips: generateNegotiationTips(role, experience)
    })

  } catch (error) {
    console.error('Error fetching salary data:', error)
    return NextResponse.json({ 
      error: 'Failed to fetch salary data',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

function generateMarketInsights(role: string, location: string): string[] {
  const insights = [
    `German economy projected to grow 1.5% in 2025 with 770,000+ open technical positions`,
    `${location === 'berlin' || location === 'munich' ? 'High' : 'Moderate'} demand for ${role.replace('-', ' ')} roles in ${location}`,
    'Companies increasingly value English-speaking professionals in tech roles',
    'German language skills provide significant advantage for career progression'
  ]

  if (role === 'python-developer') {
    insights.push('Python developers with cloud/Docker experience command premium salaries')
    insights.push('API development and microservices architecture skills in high demand')
  } else if (role === 'data-analyst') {
    insights.push('Data analysts with BI tools (Tableau/Power BI) earn 15-20% more')
    insights.push('Machine learning and predictive modeling skills increasingly required')
  }

  return insights
}

function generateNegotiationTips(role: string, experience: string): string[] {
  const tips = [
    'Quantify your achievements with specific metrics and percentages',
    'Research company-specific salary ranges before negotiation',
    'Consider total compensation including benefits, bonuses, and vacation days'
  ]

  if (experience === 'entry') {
    tips.push('Focus on learning potential and relevant project experience')
    tips.push('Highlight specialized tool knowledge or certifications')
  } else {
    tips.push('Emphasize proven track record and measurable business impact')
    tips.push('Leverage competing offers if available')
  }

  if (role === 'python-developer') {
    tips.push('Highlight experience with scalable systems and performance optimization')
  } else if (role === 'data-analyst') {
    tips.push('Showcase experience with data-driven decision making and business impact')
  }

  return tips
}