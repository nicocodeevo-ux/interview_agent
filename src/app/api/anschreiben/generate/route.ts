import { NextRequest, NextResponse } from 'next/server'

interface CoverLetterData {
  personalInfo: {
    name: string
    address: string
    phone: string
    email: string
  }
  companyInfo: {
    company: string
    contactPerson: string
    companyAddress: string
  }
  positionInfo: {
    position: string
    motivation: string
    skills: string
    contribution: string
  }
}

export async function POST(request: NextRequest) {
  try {
    const coverLetterData: CoverLetterData = await request.json()
    
    // Validate required fields
    if (!coverLetterData.personalInfo.name || !coverLetterData.companyInfo.company) {
      return NextResponse.json({ error: 'Missing required information' }, { status: 400 })
    }

    // Generate German cover letter content
    const coverLetterContent = generateGermanCoverLetter(coverLetterData)
    
    return NextResponse.json({
      success: true,
      coverLetterContent,
      message: 'Cover letter generated successfully'
    })

  } catch (error) {
    console.error('Error generating cover letter:', error)
    return NextResponse.json({ 
      error: 'Failed to generate cover letter',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

function generateGermanCoverLetter(data: CoverLetterData): string {
  const { personalInfo, companyInfo, positionInfo } = data
  
  const currentDate = new Date().toLocaleDateString('de-DE', { 
    day: '2-digit', month: '2-digit', year: 'numeric' 
  })

  return `
${personalInfo.name}
${personalInfo.address}
${personalInfo.phone}
${personalInfo.email}

${companyInfo.company}
${companyInfo.contactPerson || 'Personalabteilung'}
${companyInfo.companyAddress}

${currentDate}

Bewerbung als ${positionInfo.position}

Sehr geehrte/r ${companyInfo.contactPerson || 'Damen und Herren'},

hiermit möchte ich mich bei der ${companyInfo.company} für die Position als ${positionInfo.position} bewerben.

${positionInfo.motivation}

Meine technischen Fähigkeiten und meine Erfahrung machen mich ideal für diese Position. ${positionInfo.skills}

${positionInfo.contribution}

Ich bin überzeugt, dass meine Fähigkeiten und meine Motivation gut zu den Anforderungen der Position passen. 
Auf die Gelegenheit, mich Ihnen persönlich vorzustellen, freue ich mich sehr.

Mit freundlichen Grüßen

${personalInfo.name}
  `.trim()
}