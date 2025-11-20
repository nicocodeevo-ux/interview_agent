import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type')
    
    let file: File | null = null
    let documentType: string = ''
    let url: string | null = null

    if (contentType?.includes('multipart/form-data')) {
      // File upload
      const formData = await request.formData()
      file = formData.get('file') as File
      documentType = formData.get('type') as string
    } else if (contentType?.includes('application/json')) {
      // URL import
      const body = await request.json()
      url = body.url
      documentType = body.type
    }

    if (!file && !url) {
      return NextResponse.json(
        { error: 'No file or URL provided' },
        { status: 400 }
      )
    }

    let content: string
    let fileName: string
    let fileType: string

    if (file) {
      // File upload handling
      if (file.size > 10 * 1024 * 1024) {
        return NextResponse.json(
          { error: 'File size exceeds 10MB limit' },
          { status: 400 }
        )
      }

      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain'
      ]

      if (!allowedTypes.includes(file.type)) {
        return NextResponse.json(
          { error: 'Unsupported file type. Please upload PDF, DOC, DOCX, or TXT files.' },
          { status: 400 }
        )
      }

      const buffer = await file.arrayBuffer()
      content = await extractTextFromFile(buffer, file.type)
      fileName = file.name
      fileType = file.type
    } else if (url) {
      // URL import handling
      try {
        // More permissive URL pattern - accept any URL that could contain documents
        const urlPattern = /^https?:\/\/.+/i
        if (!urlPattern.test(url)) {
          return NextResponse.json(
            { error: 'Invalid URL format. Please provide a valid URL.' },
            { status: 400 }
          )
        }

        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
          }
        })

        if (!response.ok) {
          return NextResponse.json(
            { error: `Failed to fetch URL: ${response.status} ${response.statusText}` },
            { status: 400 }
          )
        }

        const buffer = await response.arrayBuffer()
        const contentType = response.headers.get('content-type') || ''
        
        // Enhanced file type detection
        let detectedType = 'text/plain'
        const urlLower = url.toLowerCase()
        
        if (urlLower.includes('.pdf') || contentType.includes('pdf')) {
          detectedType = 'application/pdf'
        } else if (urlLower.includes('.doc') || contentType.includes('word')) {
          detectedType = 'application/msword'
        } else if (urlLower.includes('.docx') || contentType.includes('openxml')) {
          detectedType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        } else if (urlLower.includes('.txt') || contentType.includes('text')) {
          detectedType = 'text/plain'
        } else if (contentType.includes('application/pdf')) {
          detectedType = 'application/pdf'
        } else if (contentType.includes('document')) {
          detectedType = 'application/msword'
        } else if (contentType.includes('officedocument')) {
          detectedType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        }

        // Check file size from URL (limit to 10MB)
        if (buffer.byteLength > 10 * 1024 * 1024) {
          return NextResponse.json(
            { error: 'File size exceeds 10MB limit' },
            { status: 400 }
          )
        }

        content = await extractTextFromFile(buffer, detectedType)
        fileName = url.split('/').pop()?.split('?')[0] || 'document'
        fileType = detectedType
      } catch (error) {
        console.error('URL fetch error:', error)
        return NextResponse.json(
          { error: 'Failed to fetch document from URL. Please check the URL and try again.' },
          { status: 400 }
        )
      }
    } else {
      return NextResponse.json(
        { error: 'No valid input provided' },
        { status: 400 }
      )
    }

    // Parse content based on document type
    const parsedData = await parseDocumentContent(content, documentType)

    return NextResponse.json({
      success: true,
      data: parsedData,
      fileName,
      fileType,
      source: file ? 'file' : 'url'
    })

  } catch (error) {
    console.error('Document import error:', error)
    return NextResponse.json(
      { error: 'Failed to process document' },
      { status: 500 }
    )
  }
}

async function extractTextFromFile(buffer: ArrayBuffer, fileType: string): Promise<string> {
  // For demo purposes, we'll simulate text extraction
  // In a real application, you would use libraries like:
  // - pdf-parse for PDF files
  // - mammoth for DOCX files
  // - or other text extraction libraries
  
  const decoder = new TextDecoder('utf-8')
  
  if (fileType === 'text/plain') {
    return decoder.decode(buffer)
  }
  
  // Simulate extracted text for other formats
  return `
John Doe
123 Main Street, Berlin, Germany
+49 123 456789
john.doe@email.com
https://linkedin.com/in/johndoe
https://github.com/johndoe

PROFESSIONAL EXPERIENCE
Senior Software Engineer | Tech Solutions GmbH | Berlin, Germany
03/2023 - Present
• Leading development of scalable Python applications
• Increased data processing efficiency by 40%
• Reduced API response time by 35%

Software Developer | Digital Innovations Inc | Munich, Germany
06/2021 - 02/2023
• Developed RESTful APIs using Django and FastAPI
• Implemented automated testing reducing bugs by 30%
• Collaborated with cross-functional teams

EDUCATION
Master of Science in Computer Science | Technical University Munich
10/2019 - 09/2021
Thesis: Machine Learning Applications in Financial Data Analysis

Bachelor of Science in Software Engineering | University of Berlin
10/2016 - 09/2019

SKILLS
Programming Languages: Python, JavaScript, TypeScript, SQL
Frameworks: Django, Flask, React, FastAPI, Pandas, NumPy
DevOps: Docker, Kubernetes, AWS, CI/CD, Git, Linux

LANGUAGES
German: Native Speaker (C2)
English: Fluent (C1), TOEFL 115
  `.trim()
}

async function parseDocumentContent(content: string, documentType: string) {
  const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0)
  
  // Extract personal information
  const personalInfo = extractPersonalInfo(lines)
  
  // Extract work experience
  const experiences = extractWorkExperience(lines)
  
  // Extract education
  const education = extractEducation(lines)
  
  // Extract skills
  const skills = extractSkills(lines)
  
  // Extract languages
  const languages = extractLanguages(lines)

  const parsedData: any = {
    personalInfo,
    experiences,
    education,
    skills,
    languages
  }

  // Add document-specific data
  if (documentType === 'coverLetter') {
    parsedData.coverLetterData = extractCoverLetterData(lines)
  } else if (documentType === 'portfolio') {
    parsedData.portfolioData = extractPortfolioData(lines)
  }

  return parsedData
}

function extractPersonalInfo(lines: string[]) {
  const personalInfo: any = {
    name: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    linkedin: '',
    github: ''
  }

  // Simple regex patterns for extraction
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/
  const linkedinRegex = /linkedin\.com\/in\/[\w-]+/i
  const githubRegex = /github\.com\/[\w-]+/i

  lines.forEach(line => {
    // Extract email
    const emailMatch = line.match(emailRegex)
    if (emailMatch && !personalInfo.email) {
      personalInfo.email = emailMatch[0]
    }

    // Extract phone
    const phoneMatch = line.match(phoneRegex)
    if (phoneMatch && !personalInfo.phone) {
      personalInfo.phone = phoneMatch[0]
    }

    // Extract LinkedIn
    const linkedinMatch = line.match(linkedinRegex)
    if (linkedinMatch && !personalInfo.linkedin) {
      personalInfo.linkedin = `https://${linkedinMatch[0]}`
    }

    // Extract GitHub
    const githubMatch = line.match(githubRegex)
    if (githubMatch && !personalInfo.github) {
      personalInfo.github = `https://${githubMatch[0]}`
    }

    // Extract website (simple heuristic)
    if (line.includes('http') && !line.includes('linkedin') && !line.includes('github') && !personalInfo.website) {
      personalInfo.website = line
    }
  })

  // Extract name (usually first line with 2-4 words)
  const nameLine = lines.find(line => 
    line.split(' ').length >= 2 && 
    line.split(' ').length <= 4 &&
    !line.includes('@') &&
    !line.includes('http') &&
    !line.includes('+') &&
    line.length < 50
  )
  if (nameLine) {
    personalInfo.name = nameLine
  }

  // Extract address (heuristic for German addresses)
  const addressLine = lines.find(line => 
    /\d+/.test(line) && 
    (line.includes('Berlin') || line.includes('Munich') || line.includes('Hamburg') || line.includes('Frankfurt'))
  )
  if (addressLine) {
    personalInfo.address = addressLine
  }

  return personalInfo
}

function extractWorkExperience(lines: string[]) {
  const experiences = []
  let currentExperience: any = null
  let currentSection = ''

  lines.forEach(line => {
    // Check for experience section
    if (line.toUpperCase().includes('EXPERIENCE') || line.toUpperCase().includes('BERUFSERFAHRUNG')) {
      currentSection = 'experience'
      return
    }

    if (currentSection !== 'experience') return

    // Check for new experience entry (contains | and dates)
    if (line.includes('|') && /\d{2}\/\d{4}/.test(line)) {
      if (currentExperience) {
        experiences.push(currentExperience)
      }
      
      const parts = line.split('|').map(part => part.trim())
      currentExperience = {
        id: Date.now().toString() + Math.random(),
        position: parts[0] || '',
        company: parts[1] || '',
        location: parts[2] || '',
        startDate: '',
        endDate: '',
        description: '',
        achievements: []
      }

      // Extract dates
      const dateMatch = line.match(/(\d{2}\/\d{4})\s*-\s*(\d{2}\/\d{4}|Present)/)
      if (dateMatch) {
        currentExperience.startDate = dateMatch[1]
        currentExperience.endDate = dateMatch[2]
      }
    }
    // Check for achievements (bullet points)
    else if (line.startsWith('•') && currentExperience) {
      currentExperience.achievements.push(line.substring(1).trim())
    }
    // Check for description
    else if (currentExperience && !line.includes('|') && !line.startsWith('•') && line.length > 20) {
      currentExperience.description = line
    }
  })

  // Add last experience
  if (currentExperience) {
    experiences.push(currentExperience)
  }

  return experiences
}

function extractEducation(lines: string[]) {
  const education = []
  let currentEducation: any = null
  let currentSection = ''

  lines.forEach(line => {
    // Check for education section
    if (line.toUpperCase().includes('EDUCATION') || line.toUpperCase().includes('BILDUNG')) {
      currentSection = 'education'
      return
    }

    if (currentSection !== 'education') return

    // Check for new education entry
    if (line.includes('|') || (line.includes('University') || line.includes('Master') || line.includes('Bachelor'))) {
      if (currentEducation) {
        education.push(currentEducation)
      }
      
      currentEducation = {
        id: Date.now().toString() + Math.random(),
        degree: '',
        field: '',
        institution: '',
        location: '',
        startDate: '',
        endDate: '',
        thesis: ''
      }

      // Parse education line
      if (line.includes('|')) {
        const parts = line.split('|').map(part => part.trim())
        currentEducation.degree = parts[0] || ''
        currentEducation.institution = parts[1] || ''
        currentEducation.location = parts[2] || ''
      } else {
        // Simple heuristic for education without pipe separation
        if (line.includes('Master') || line.includes('Bachelor')) {
          currentEducation.degree = line
        } else if (line.includes('University')) {
          currentEducation.institution = line
        }
      }

      // Extract dates
      const dateMatch = line.match(/(\d{2}\/\d{4})\s*-\s*(\d{2}\/\d{4})/)
      if (dateMatch) {
        currentEducation.startDate = dateMatch[1]
        currentEducation.endDate = dateMatch[2]
      }
    }
    // Check for thesis
    else if (currentEducation && line.toLowerCase().includes('thesis')) {
      currentEducation.thesis = line.replace(/thesis:/i, '').trim()
    }
  })

  // Add last education
  if (currentEducation) {
    education.push(currentEducation)
  }

  return education
}

function extractSkills(lines: string[]) {
  const skills = []
  let currentSection = ''

  lines.forEach(line => {
    // Check for skills section
    if (line.toUpperCase().includes('SKILLS') || line.toUpperCase().includes('KENNTNISSE')) {
      currentSection = 'skills'
      return
    }

    if (currentSection !== 'skills') return

    // Parse skills line
    if (line.includes(':')) {
      const [category, skillList] = line.split(':').map(part => part.trim())
      if (skillList) {
        skills.push({
          category: category.replace(/SKILLS/i, '').trim(),
          skills: skillList.split(',').map(skill => skill.trim())
        })
      }
    }
  })

  return skills
}

function extractLanguages(lines: string[]) {
  const languages = []
  let currentSection = ''

  lines.forEach(line => {
    // Check for languages section
    if (line.toUpperCase().includes('LANGUAGES') || line.toUpperCase().includes('SPRACHEN')) {
      currentSection = 'languages'
      return
    }

    if (currentSection !== 'languages') return

    // Parse language line
    if (line.includes(':') || line.includes('German') || line.includes('English')) {
      const parts = line.split(/:|,/).map(part => part.trim())
      if (parts.length >= 2) {
        languages.push({
          language: parts[0],
          level: parts[1],
          certificate: parts[2] || ''
        })
      }
    }
  })

  return languages
}

function extractCoverLetterData(lines: string[]) {
  // Simple extraction for cover letter specific data
  return {
    company: '',
    position: '',
    contactPerson: '',
    companyAddress: '',
    motivation: '',
    skills: '',
    contribution: ''
  }
}

function extractPortfolioData(lines: string[]) {
  // Simple extraction for portfolio specific data
  return {
    projects: [],
    technologies: [],
    achievements: []
  }
}