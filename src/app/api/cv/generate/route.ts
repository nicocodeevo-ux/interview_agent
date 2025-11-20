import { NextRequest, NextResponse } from 'next/server'

interface CVData {
  personalInfo: {
    name: string
    address: string
    phone: string
    email: string
    website: string
    linkedin: string
    github: string
    birthDate: string
    nationality: string
  }
  targetRole: string
  experiences: Array<{
    id: string
    company: string
    position: string
    location: string
    startDate: string
    endDate: string
    description: string
    achievements: string[]
  }>
  education: Array<{
    id: string
    institution: string
    degree: string
    field: string
    location: string
    startDate: string
    endDate: string
    thesis?: string
  }>
  skills: Array<{
    category: string
    skills: string[]
  }>
  languages: Array<{
    language: string
    level: string
    certificate?: string
  }>
}

export async function POST(request: NextRequest) {
  try {
    const cvData: CVData = await request.json()
    
    // Validate required fields
    if (!cvData.personalInfo.name || !cvData.personalInfo.email) {
      return NextResponse.json({ error: 'Missing required personal information' }, { status: 400 })
    }

    // Generate ATS-optimized CV content
    const cvContent = generateGermanCV(cvData)
    
    return NextResponse.json({
      success: true,
      cvContent,
      message: 'CV generated successfully'
    })

  } catch (error) {
    console.error('Error generating CV:', error)
    return NextResponse.json({ 
      error: 'Failed to generate CV',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

function generateGermanCV(data: CVData): string {
  const { personalInfo, targetRole, experiences, education, skills, languages } = data
  
  return `
${personalInfo.name.toUpperCase()}
${personalInfo.address}
${personalInfo.phone} | ${personalInfo.email} | ${personalInfo.website}

PROFESSIONAL SUMMARY
Results-oriented ${targetRole === 'python-developer' ? 'Python Developer' : 'Data Analyst'} with strong expertise in ${skills[0]?.skills?.slice(0, 3).join(', ') || 'Python, SQL, Data Analysis'}. 
Proven track record of delivering measurable improvements in system performance and data analysis efficiency.

TECHNICAL SKILLS
${skills.map(skill => `${skill.category.toUpperCase()}: ${skill.skills.join(', ')}`).join('\n')}

LANGUAGES
${languages.map(lang => `${lang.language}: ${lang.level}${lang.certificate ? ` (${lang.certificate})` : ''}`).join('\n')}

PROFESSIONAL EXPERIENCE
${experiences.map(exp => `
${exp.position.toUpperCase()} | ${exp.company} | ${exp.location}
${exp.startDate} - ${exp.endDate}
${exp.description}
${exp.achievements.map(achievement => `• ${achievement}`).join('\n')}
`).join('\n')}

EDUCATION
${education.map(edu => `
${edu.degree.toUpperCase()} IN ${edu.field.toUpperCase()}
${edu.institution} | ${edu.location}
${edu.startDate} - ${edu.endDate}
${edu.thesis ? `Thesis: ${edu.thesis}` : ''}
`).join('\n')}

CERTIFICATIONS & ADDITIONAL INFORMATION
• German Work Permit: Available
• Available from: Immediately
• References: Available upon request
  `.trim()
}