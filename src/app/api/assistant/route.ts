import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

interface AssistantRequest {
  type: 'cv' | 'coverletter' | 'interview' | 'salary' | 'star' | 'general'
  query: string
  context?: any
  role?: string
  experience?: string
  language?: 'en' | 'de' | 'es' | 'fr' | 'it' | 'pt' | 'nl' | 'pl' | 'zh' | 'ja' | 'ko' | 'ar'
}

export async function POST(request: NextRequest) {
  try {
    const assistantRequest: AssistantRequest = await request.json()
    
    if (!assistantRequest.query || !assistantRequest.type) {
      return NextResponse.json({ error: 'Query and type are required' }, { status: 400 })
    }

    const zai = await ZAI.create()
    
    // Create context-aware prompt based on request type
    const systemPrompt = generateSystemPrompt(assistantRequest)
    
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: assistantRequest.query
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    })

    const response = completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response.'
    
    return NextResponse.json({
      success: true,
      response,
      type: assistantRequest.type,
      language: assistantRequest.language || 'en',
      suggestions: await generateSuggestions(assistantRequest, zai)
    })

  } catch (error) {
    console.error('Error in assistant API:', error)
    return NextResponse.json({ 
      error: 'Failed to process assistant request',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

function generateSystemPrompt(request: AssistantRequest): string {
  const language = request.language || 'en'
  const languageName = getLanguageName(language)
  const isGerman = language === 'de'
  
  const basePrompt = isGerman ? 
    `You are an expert German job application assistant specializing in German tech market. 
    You help candidates optimize their applications for Junior Python Developer and Data Analyst roles in Germany.
    You understand German professional culture, ATS optimization, and specific requirements of German recruiters.
    Always provide practical, actionable advice with concrete examples.
    Focus on quantifiable achievements and German professional standards.
    Respond in German language.` :
    `You are an expert job application assistant specializing in tech market careers.
    You help candidates optimize their applications for Junior Python Developer and Data Analyst roles.
    You understand professional culture, ATS optimization, and specific requirements of tech recruiters.
    Always provide practical, actionable advice with concrete examples.
    Focus on quantifiable achievements and professional standards.
    Respond in ${languageName} language.`

  switch (request.type) {
    case 'cv':
      return `${basePrompt}
        
      ${isGerman ? 'CV-spezifische Expertise:' : 'CV-specific expertise:'}
      - ATS optimization for ${isGerman ? 'German' : 'modern'} systems
      - ${isGerman ? 'German Lebenslauf' : 'Professional CV'} formatting standards
      - STAR method for achievement statements
      - Language classification (avoid A1/B1/C1 confusion)
      - Quantified impact statements
      - ${isGerman ? 'German professional photo requirements' : 'Professional presentation standards'}
      
      ${isGerman ? 'Aktuelle Rolle:' : 'Current role focus:'} ${request.role || 'Not specified'}
      ${isGerman ? 'Erfahrungslevel:' : 'Experience level:'} ${request.experience || 'Not specified'}`

    case 'coverletter':
      return `${basePrompt}
      
      ${isGerman ? 'Anschreiben Expertise:' : 'Cover letter expertise:'}
      - ${isGerman ? 'Strict German formatting requirements' : 'Professional formatting requirements'}
      - Proper address layout and contact person inclusion
      - ${isGerman ? 'Formal German business communication' : 'Formal business communication'}
      - "${isGerman ? 'Mit freundlichen Grüßen' : 'Sincerely/Best regards'}" closing
      - One-page limit enforcement
      - Company-specific customization
      
      ${isGerman ? 'Zielrolle:' : 'Target role:'} ${request.role || 'Not specified'}`

    case 'interview':
      return `${basePrompt}
      
      ${isGerman ? 'Interview-Vorbereitung Expertise:' : 'Interview preparation expertise:'}
      - ${isGerman ? 'German interview culture and expectations' : 'Professional interview culture and expectations'}
      - Technical questions for Python/SQL/Git
      - Behavioral questions with STAR responses
      - Assessment platform preparation (DevSkiller, Codility)
      - Cultural fit and communication style
      - Punctuality and professional conduct
      
      Rolle: ${request.role || 'Not specified'}`

    case 'salary':
      return `${basePrompt}
      
      ${isGerman ? 'Gehaltsverhandlung Expertise:' : 'Salary negotiation expertise:'}
      - ${isGerman ? 'German market salary benchmarks' : 'Market salary benchmarks'}
      - Role-specific compensation data
      - Location-based variations (Leipzig, Berlin, Munich)
      - Total compensation considerations
      - Quantified achievement leverage
      - ${isGerman ? 'German negotiation styles' : 'Professional negotiation styles'}
      
      Rolle: ${request.role || 'Not specified'}
      ${isGerman ? 'Standort:' : 'Location:'} ${request.context?.location || 'Germany'}`

    case 'star':
      return `${basePrompt}
      
      STAR Method Expertise:
      - Situation/Task definition
      - Action-oriented descriptions
      - Quantified results and metrics
      - Business impact articulation
      - ${isGerman ? 'German preference for concrete facts' : 'Preference for concrete facts'}
      - Entry-level project application
      
      ${isGerman ? 'Projektkontext:' : 'Project context:'} ${request.context?.projectType || 'Not specified'}`

    default:
      return basePrompt
  }
}

function getLanguageName(languageCode: string): string {
  const languages: Record<string, string> = {
    'en': 'English',
    'de': 'German',
    'es': 'Spanish',
    'fr': 'French',
    'it': 'Italian',
    'pt': 'Portuguese',
    'nl': 'Dutch',
    'pl': 'Polish',
    'zh': 'Chinese',
    'ja': 'Japanese',
    'ko': 'Korean',
    'ar': 'Arabic'
  }
  return languages[languageCode] || 'English'
}

async function generateSuggestions(request: AssistantRequest, zai: any): Promise<string[]> {
  try {
    const language = request.language || 'en'
    const isGerman = language === 'de'
    
    const suggestionPrompt = isGerman ? 
      `Basierend auf der Anfrage des Benutzers über ${request.type} für deutsche Jobbewerbungen, 
      schlage 3-4 spezifische, umsetzbare nächste Schritte vor. Seien Sie sehr spezifisch und praktisch.` :
      `Based on the user's request about ${request.type} for job applications, 
      suggest 3-4 specific, actionable next steps they should take. Be very specific and practical.`
    
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: isGerman ? 'Sie sind ein deutscher Jobbewerbungs-Experte. Geben Sie spezifische, umsetzbare Vorschläge.' : 'You are a job application expert. Provide specific, actionable suggestions.'
        },
        {
          role: 'user',
          content: suggestionPrompt
        }
      ],
      temperature: 0.6,
      max_tokens: 300
    })

    const response = completion.choices[0]?.message?.content || ''
    return response.split('\n').filter(s => s.trim()).slice(0, 4)
    
  } catch (error) {
    return [
      'Review your documents for ATS compliance',
      'Quantify all achievements with metrics',
      'Research target companies thoroughly',
      'Practice interview questions aloud'
    ]
  }
}