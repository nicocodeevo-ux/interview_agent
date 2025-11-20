'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  FileText, 
  Download, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Code, 
  Database, 
  GitBranch, 
  Target,
  TrendingUp,
  Users,
  Building,
  Mail,
  Phone,
  MapPin,
  Globe,
  Languages,
  Calculator,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  BarChart,
  Plus,
  Upload,
  User,
  Settings,
  Globe2,
  Linkedin,
  Sparkles,
  ChevronRight,
  Star,
  ArrowRight,
  Wrench
} from 'lucide-react'

interface PersonalInfo {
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

interface Experience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  description: string
  achievements: string[]
}

interface Education {
  id: string
  institution: string
  degree: string
  field: string
  location: string
  startDate: string
  endDate: string
  thesis?: string
}

interface Skill {
  category: string
  skills: string[]
}

interface Language {
  language: string
  level: string
  certificate?: string
}

interface STARAchievement {
  situation: string
  task: string
  action: string
  result: string
  metrics: string
}

interface InterviewPrep {
  targetCompany: string
  targetPosition: string
  interviewType: string
  keyRequirements: string[]
  documentsNeeded: string[]
}

interface GeneratedDocument {
  id: string
  type: 'cv' | 'coverletter' | 'interviewprep' | 'portfolio' | 'certificate'
  title: string
  content: string
  createdAt: string
  format: string
}

export default function GermanJobApplicationToolkit() {
  const [activeTab, setActiveTab] = useState('overview')
  const [targetRole, setTargetRole] = useState('python-developer')
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: 'Max Mustermann',
    address: 'Musterstraße 123, 04109 Leipzig',
    phone: '+49 123 456789',
    email: 'max.mustermann@email.com',
    website: 'https://maxmustermann.dev',
    linkedin: 'https://linkedin.com/in/maxmustermann',
    github: 'https://github.com/maxmustermann',
    birthDate: '01.01.1995',
    nationality: 'German'
  })

  const [experiences, setExperiences] = useState<Experience[]>([
    {
      id: '1',
      company: 'Tech Solutions GmbH',
      position: 'Senior Python Developer',
      location: 'Leipzig, Germany',
      startDate: '03/2023',
      endDate: 'Present',
      description: 'Leading development of scalable Python applications and mentoring junior developers.',
      achievements: [
        'Increased data processing efficiency by 40% through Python optimization',
        'Reduced API response time by 35% implementing caching strategies',
        'Automated deployment processes reducing manual work by 60%'
      ]
    }
  ])

  const [education, setEducation] = useState<Education[]>([
    {
      id: '1',
      institution: 'Leipzig University',
      degree: 'Master of Science',
      field: 'Computer Science',
      location: 'Leipzig, Germany',
      startDate: '10/2020',
      endDate: '09/2022',
      thesis: 'Machine Learning Applications in Financial Data Analysis'
    }
  ])

  const [skills, setSkills] = useState<Skill[]>([
    {
      category: 'Core Programming',
      skills: ['Python', 'TypeScript', 'JavaScript', 'SQL']
    },
    {
      category: 'Frameworks & Libraries',
      skills: ['Django', 'Flask', 'React', 'FastAPI', 'Pandas', 'NumPy']
    },
    {
      category: 'DevOps & Cloud',
      skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Git', 'Linux']
    }
  ])

  const [languages, setLanguages] = useState<Language[]>([
    { language: 'German', level: 'Native Speaker (C2)' },
    { language: 'English', level: 'Fluent (C1)', certificate: 'TOEFL 115' }
  ])

  const [starAchievement, setStarAchievement] = useState<STARAchievement>({
    situation: '',
    task: '',
    action: '',
    result: '',
    metrics: ''
  })

  const [coverLetterData, setCoverLetterData] = useState({
    company: '',
    position: '',
    contactPerson: '',
    companyAddress: '',
    motivation: '',
    skills: '',
    contribution: ''
  })

  const [assistantQuery, setAssistantQuery] = useState('')
  const [assistantResponse, setAssistantResponse] = useState('')
  const [assistantSuggestions, setAssistantSuggestions] = useState<string[]>([])
  const [isAssistantLoading, setIsAssistantLoading] = useState(false)
  const [autoFillMode, setAutoFillMode] = useState(false)
  const [interviewPrep, setInterviewPrep] = useState<InterviewPrep>({
    targetCompany: '',
    targetPosition: '',
    interviewType: 'technical',
    keyRequirements: [],
    documentsNeeded: []
  })
  const [documentType, setDocumentType] = useState('cv')
  const [documentFormat, setDocumentFormat] = useState('german')
  const [documentTemplate, setDocumentTemplate] = useState('professional')
  const [aiFeatures, setAiFeatures] = useState({
    level: 'basic',
    plan: 'free'
  })
  const [generatedDocuments, setGeneratedDocuments] = useState<GeneratedDocument[]>([])

  const pricingPlans = {
    basic: {
      name: 'Basic',
      price: '€0',
      features: ['Form filling', 'Basic documents', '5 AI queries/month'],
      color: 'gray'
    },
    professional: {
      name: 'Professional',
      price: '€19.99',
      features: ['Unlimited AI queries', 'Advanced templates', 'Auto-formatting', 'Priority support'],
      color: 'blue'
    },
    enterprise: {
      name: 'Enterprise',
      price: '€49.99',
      features: ['Custom templates', 'API access', 'Team collaboration', 'White-label options'],
      color: 'purple'
    }
  }
  const [isGeneratingCV, setIsGeneratingCV] = useState(false)
  const [isGeneratingCoverLetter, setIsGeneratingCoverLetter] = useState(false)
  const [lastAction, setLastAction] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'de' | 'es' | 'fr' | 'it' | 'pt' | 'nl' | 'pl' | 'zh' | 'ja' | 'ko' | 'ar'>('en')
  const [linkedinUrl, setLinkedinUrl] = useState('')
  const [isImporting, setIsImporting] = useState(false)
  
  // Import document states
  const [importModalOpen, setImportModalOpen] = useState(false)
  const [importFileType, setImportFileType] = useState<'cv' | 'coverLetter' | 'portfolio'>('cv')
  const [importProcessing, setImportProcessing] = useState(false)
  const [importSuccess, setImportSuccess] = useState<string | null>(null)
  const [importMethod, setImportMethod] = useState<'file' | 'url'>('file')
  const [importUrl, setImportUrl] = useState('')
  const [urlProcessing, setUrlProcessing] = useState(false)

  const salaryData = {
    'python-developer': {
      average: 47500,
      median: 47500,
      top25: 65000,
      entry: 42000,
      experienced: 72000
    },
    'data-analyst': {
      average: 55240,
      median: 52000,
      top25: 70000,
      entry: 45000,
      experienced: 78000
    }
  }

  const atsKeywords = {
    'python-developer': [
      'Python', 'Core Python', 'OOP', 'Object-Oriented Programming', 'API Development',
      'REST', 'Django', 'Flask', 'Git', 'Version Control', 'CI/CD', 'SQL',
      'PostgreSQL', 'Docker', 'AWS', 'Agile', 'Scrum', 'Testing', 'Debugging'
    ],
    'data-analyst': [
      'SQL', 'Data Analysis', 'Statistical Analysis', 'Data Manipulation', 'Python',
      'Pandas', 'NumPy', 'Data Visualization', 'Tableau', 'Power BI', 'Matplotlib',
      'Seaborn', 'Predictive Modeling', 'Business Intelligence', 'Report Generation',
      'Excel', 'Machine Learning', 'Data Cleaning', 'ETL'
    ]
  }

  const interviewQuestions = {
    technical: {
      python: [
        {
          question: 'What are the key differences between Python lists and NumPy arrays?',
          answer: 'NumPy arrays are more memory efficient, faster for numerical operations, support vectorized operations, and require homogeneous data types. Python lists are more flexible but slower for numerical computations.',
          difficulty: 'intermediate'
        },
        {
          question: 'Explain the difference between loc and iloc in Pandas',
          answer: 'loc uses label-based indexing (row/column names) while iloc uses integer-based indexing (positions). loc is more explicit and readable for named data.',
          difficulty: 'intermediate'
        }
      ]
    },
    behavioral: [
      {
        question: 'Describe a challenging technical problem you solved',
        answer: 'Use STAR method: Describe the situation/task, specific actions you took, and measurable results. Focus on problem-solving approach, collaboration, and business impact.',
        difficulty: 'intermediate'
      }
    ]
  }

  const generateSTARStatement = () => {
    if (!starAchievement.situation || !starAchievement.task || !starAchievement.action || !starAchievement.result) {
      return 'Please fill in all STAR components'
    }
    return `• ${starAchievement.result} by ${starAchievement.metrics.toLowerCase()} through ${starAchievement.action.toLowerCase()}, addressing ${starAchievement.task.toLowerCase()} in ${starAchievement.situation.toLowerCase()}`
  }

  const handleLinkedInImport = async () => {
    if (!linkedinUrl.trim()) {
      alert('Please enter a LinkedIn profile URL')
      return
    }
    
    setIsImporting(true)
    try {
      const response = await fetch('/api/linkedin/scrape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ profileUrl: linkedinUrl }),
      })
      
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setLinkedinUrl('')
          alert('Profile imported successfully! Review the imported data and make any necessary adjustments.')
        }
      } else {
        alert('Failed to import profile. Please check the URL and try again.')
      }
    } catch (error) {
      console.error('Import error:', error)
      alert('Error importing profile. Please try again.')
    } finally {
      setIsImporting(false)
    }
  }

  const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    
    setImportProcessing(true)
    setImportSuccess(null)
    
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('type', importFileType)
      
      const response = await fetch('/api/import/document', {
        method: 'POST',
        body: formData
      })
      
      if (response.ok) {
        const data = await response.json()
        
        // Update form data based on imported file type
        if (importFileType === 'cv' && data.data.personalInfo) {
          setPersonalInfo(prev => ({ ...prev, ...data.data.personalInfo }))
          if (data.data.experiences) setExperiences(data.data.experiences)
          if (data.data.education) setEducation(data.data.education)
          if (data.data.skills) setSkills(data.data.skills)
          if (data.data.languages) setLanguages(data.data.languages)
        } else if (importFileType === 'coverLetter' && data.data.coverLetterData) {
          setCoverLetterData(prev => ({ ...prev, ...data.data.coverLetterData }))
        } else if (importFileType === 'portfolio' && data.data.portfolioData) {
          // Handle portfolio data
          console.log('Portfolio data imported:', data.data.portfolioData)
        }
        
        setImportSuccess(`${file.name} imported successfully!`)
        setTimeout(() => {
          setImportModalOpen(false)
          setImportSuccess(null)
        }, 2000)
      } else {
        throw new Error('Import failed')
      }
    } catch (error) {
      console.error('File import error:', error)
      setImportSuccess('Error importing file. Please check the file format and try again.')
    } finally {
      setImportProcessing(false)
    }
  }

  const handleUrlImport = async () => {
    if (!importUrl.trim()) {
      setImportSuccess('Please enter a valid URL')
      return
    }

    // More permissive URL validation - accept any valid URL
    const urlPattern = /^https?:\/\/.+/i
    if (!urlPattern.test(importUrl)) {
      setImportSuccess('Please enter a valid URL')
      return
    }

    setUrlProcessing(true)
    setImportSuccess(null)
    
    try {
      const response = await fetch('/api/import/document', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          url: importUrl,
          type: importFileType
        })
      })
      
      if (response.ok) {
        const data = await response.json()
        
        // Update form data based on imported file type
        if (importFileType === 'cv' && data.data.personalInfo) {
          setPersonalInfo(prev => ({ ...prev, ...data.data.personalInfo }))
          if (data.data.experiences) setExperiences(data.data.experiences)
          if (data.data.education) setEducation(data.data.education)
          if (data.data.skills) setSkills(data.data.skills)
          if (data.data.languages) setLanguages(data.data.languages)
        } else if (importFileType === 'coverLetter' && data.data.coverLetterData) {
          setCoverLetterData(prev => ({ ...prev, ...data.data.coverLetterData }))
        } else if (importFileType === 'portfolio' && data.data.portfolioData) {
          console.log('Portfolio data imported:', data.data.portfolioData)
        }
        
        setImportSuccess(`Document from URL imported successfully!`)
        setImportUrl('')
        setTimeout(() => {
          setImportModalOpen(false)
          setImportSuccess(null)
        }, 2000)
      } else {
        const errorData = await response.json()
        throw new Error(errorData.error || 'URL import failed')
      }
    } catch (error) {
      console.error('URL import error:', error)
      setImportSuccess(`Error importing from URL: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setUrlProcessing(false)
    }
  }

  const handleAssistantQuery = async () => {
    if (!assistantQuery.trim()) return
    
    setIsAssistantLoading(true)
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: autoFillMode ? 'autofill' : 'general',
          query: assistantQuery,
          role: targetRole,
          experience: 'entry',
          language: selectedLanguage,
          interviewPrep: autoFillMode ? interviewPrep : null
        }),
      })
      
      if (response.ok) {
        const data = await response.json()
        setAssistantResponse(data.response)
        setAssistantSuggestions(data.suggestions || [])
        
        // Auto-fill forms if response contains form data
        if (autoFillMode && data.formData) {
          handleAutoFill(data.formData)
        }
      }
    } catch (error) {
      console.error('Assistant query failed:', error)
      setAssistantResponse('Sorry, I encountered an error. Please try again.')
    } finally {
      setIsAssistantLoading(false)
    }
  }

  const handleAutoFill = (formData: any) => {
    // Auto-fill personal information
    if (formData.personalInfo) {
      setPersonalInfo(prev => ({
        ...prev,
        ...formData.personalInfo
      }))
    }
    
    // Auto-fill experiences
    if (formData.experiences && formData.experiences.length > 0) {
      setExperiences(formData.experiences)
    }
    
    // Auto-fill education
    if (formData.education && formData.education.length > 0) {
      setEducation(formData.education)
    }
    
    // Auto-fill skills
    if (formData.skills && formData.skills.length > 0) {
      setSkills(formData.skills)
    }
    
    // Auto-fill languages
    if (formData.languages && formData.languages.length > 0) {
      setLanguages(formData.languages)
    }
    
    // Auto-fill cover letter data
    if (formData.coverLetter) {
      setCoverLetterData(prev => ({
        ...prev,
        ...formData.coverLetter
      }))
    }
    
    setLastAction('Forms auto-filled successfully!')
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const generateInterviewDocuments = async () => {
    setIsGeneratingCV(true)
    setLastAction('')
    setShowSuccess(false)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Generate tailored documents based on interview requirements
      const documents: GeneratedDocument[] = []
      
      // CV
      documents.push({
        id: Date.now().toString(),
        type: 'cv',
        title: `${interviewPrep.targetPosition} CV for ${interviewPrep.targetCompany}`,
        content: generateTailoredCV(),
        createdAt: new Date().toISOString(),
        format: documentFormat
      })
      
      // Cover Letter
      documents.push({
        id: (Date.now() + 1).toString(),
        type: 'coverletter',
        title: `Cover Letter for ${interviewPrep.targetPosition} at ${interviewPrep.targetCompany}`,
        content: generateTailoredCoverLetter(),
        createdAt: new Date().toISOString(),
        format: documentFormat
      })
      
      // Interview Prep Document
      documents.push({
        id: (Date.now() + 2).toString(),
        type: 'interviewprep',
        title: `Interview Prep: ${interviewPrep.interviewType} Questions`,
        content: generateInterviewPrepQuestions(),
        createdAt: new Date().toISOString(),
        format: 'text'
      })
      
      // Portfolio
      documents.push({
        id: (Date.now() + 3).toString(),
        type: 'portfolio',
        title: 'Project Portfolio',
        content: generatePortfolioContent(),
        createdAt: new Date().toISOString(),
        format: 'html'
      })
      
      setGeneratedDocuments(prev => [...prev, ...documents])
      
      setLastAction('Interview documents generated successfully!')
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)
    } catch (error) {
      setLastAction('Error generating interview documents. Please try again.')
      setTimeout(() => setLastAction(''), 3000)
    } finally {
      setIsGeneratingCV(false)
    }
  }

  const generateTailoredCV = () => {
    const cvContent = `
${personalInfo.name.toUpperCase()}
${personalInfo.address}
${personalInfo.phone} | ${personalInfo.email} | ${personalInfo.website}

PROFESSIONAL SUMMARY
Results-oriented ${interviewPrep.targetPosition} with expertise in ${interviewPrep.keyRequirements.join(', ')}. 
Specifically prepared for ${interviewPrep.targetCompany} interview process.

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

INTERVIEW PREPARATION
Target Company: ${interviewPrep.targetCompany}
Target Position: ${interviewPrep.targetPosition}
Interview Type: ${interviewPrep.interviewType}
Key Requirements: ${interviewPrep.keyRequirements.join(', ')}
Documents Needed: ${interviewPrep.documentsNeeded.join(', ')}

CERTIFICATIONS & ADDITIONAL INFORMATION
• German Work Permit: Available
• Available from: Immediately
• References: Available upon request
• Interview Prepared: Yes
• ${documentFormat.toUpperCase()} Format: ${documentFormat === 'german' ? 'German Standards' : 'International Standards'}
    `.trim()

    return cvContent
  }

  const generateTailoredCoverLetter = () => {
    const currentDate = new Date().toLocaleDateString('de-DE', { 
      day: '2-digit', month: '2-digit', year: 'numeric' 
    })

    const coverLetterContent = `
${personalInfo.name}
${personalInfo.address}
${personalInfo.phone}
${personalInfo.email}

${interviewPrep.targetCompany}
${coverLetterData.contactPerson || 'Hiring Manager'}
${coverLetterData.companyAddress || 'Company Address'}

${currentDate}

Bewerbung als ${interviewPrep.targetPosition}

Sehr geehrte/r ${coverLetterData.contactPerson || 'Hiring Manager'},

hiermit möchte ich mich bei der ${interviewPrep.targetCompany} für die Position als ${interviewPrep.targetPosition} bewerben.

${coverLetterData.motivation || `Meine umfassende Erfahrung in ${interviewPrep.keyRequirements.join(', ')} macht mich zu einem idealen Kandidaten für diese Position.`}

Meine technischen Fähigkeiten umfassen ${skills.slice(0, 3).map(skill => skill.skills).flat().slice(0, 5).join(', ')}. 
${coverLetterData.skills || `Ich habe nachgewiesene Expertise in ${interviewPrep.keyRequirements.join(', ')} und bin überzeugt, diese erfolgreich in Ihrem Unternehmen einsetzen zu können.`}

${coverLetterData.contribution || `Ich bin überzeugt, dass ich durch meine proaktive Arbeitsweise und meine Fähigkeit zur Problemlösung einen wesentlichen Beitrag zum Erfolg Ihres Teams leisten kann.`}

Ich bin überzeugt, dass meine Fähigkeiten und meine Motivation gut zu den Anforderungen der Position passen. 
Auf die Gelegenheit, mich Ihnen persönlich vorzustellen, freue ich mich sehr.

Mit freundlichen Grüßen

${personalInfo.name}
    `.trim()

    return coverLetterContent
  }

  const generateInterviewPrepQuestions = () => {
    const questions = {
      technical: {
        python: [
          {
            question: `Describe your experience with ${interviewPrep.keyRequirements.join(', ')} for ${interviewPrep.targetPosition}`,
            answer: `Use STAR method: Situation (your experience), Task (your responsibility), Action (what you did), Result (quantified outcome). Focus on ${interviewPrep.targetCompany}'s tech stack.`,
            difficulty: 'intermediate'
          },
          {
            question: `How would you solve [specific technical challenge] at ${interviewPrep.targetCompany}?`,
            answer: `Break down the problem, propose solutions, discuss trade-offs, and explain your decision-making process. Show technical depth relevant to ${interviewPrep.targetPosition}.`,
            difficulty: 'advanced'
          }
        ]
      },
      behavioral: [
        {
            question: `Tell me about a time you had to work with a difficult team member at ${interviewPrep.targetCompany}`,
            answer: `Use STAR method: Describe the situation, your role, actions taken, and results. Emphasize collaboration, communication, and problem resolution. Show how you maintained professionalism.`,
            difficulty: 'intermediate'
        },
        {
            question: `Why do you want to work at ${interviewPrep.targetCompany}?`,
            answer: `Research ${interviewPrep.targetCompany}'s recent projects, values, and culture. Connect your personal values to the company's mission. Show genuine interest and long-term commitment.`,
            difficulty: 'intermediate'
        }
      ]
    }

    return questions[interviewPrep.interviewType] || questions.technical
  }

  const generatePortfolioContent = () => {
    return `
<!DOCTYPE html>
<html lang="${selectedLanguage}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${personalInfo.name} - Professional Portfolio</title>
    <style>
        body { font-family: 'Inter', sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 20px; background: #f8f9fa; }
        .portfolio { max-width: 1200px; margin: 0 auto; background: white; padding: 40px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .header { text-align: center; margin-bottom: 40px; }
        .header h1 { color: #2c3e50; font-size: 2.5em; margin-bottom: 10px; }
        .header p { color: #666; font-size: 1.1em; }
        .project { margin-bottom: 40px; padding: 30px; border: 1px solid #e9ecef; border-radius: 6px; background: #f8f9fa; }
        .project h3 { color: #2c3e50; margin-bottom: 15px; }
        .project p { color: #666; line-height: 1.6; }
        .project .tech { display: flex; flex-wrap: gap: 8px; margin-top: 15px; }
        .tech span { background: #e9ecef; color: #2c3e50; padding: 4px 8px; border-radius: 4px; font-size: 0.9em; }
        .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e9ecef; }
        .footer p { color: #666; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="portfolio">
        <div class="header">
            <h1>${personalInfo.name}</h1>
            <p>${interviewPrep.targetPosition} | Professional Portfolio</p>
        </div>

        ${experiences.map(exp => `
        <div class="project">
            <h3>${exp.position} at ${exp.company}</h3>
            <p>${exp.description}</p>
            <p><strong>Key Achievements:</strong></p>
            <ul>
                ${exp.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
            </ul>
            <div class="tech">
                ${skills.filter(skill => skill.category === 'Core Programming' || skill.category === 'Frameworks & Libraries').map(skill => `<span>${skill}</span>`).join('')}
            </div>
        </div>
        `).join('')}

        <div class="footer">
            <p>&copy; 2025 ${personalInfo.name}. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
    `.trim()
  }

  const upgradeToProfessional = () => {
    setAiFeatures(prev => ({ ...prev, level: 'professional', plan: 'professional' }))
    setLastAction('Upgraded to Professional plan!')
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const generateDocument = async (type: string) => {
    setIsGeneratingCV(true)
    setLastAction('')
    setShowSuccess(false)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      let content = ''
      let title = ''
      
      switch (type) {
        case 'cv':
          content = generateTailoredCV()
          title = `${interviewPrep.targetPosition} CV`
          break
        case 'coverletter':
          content = generateTailoredCoverLetter()
          title = `Cover Letter for ${interviewPrep.targetPosition}`
          break
        case 'portfolio':
          content = generatePortfolioContent()
          title = 'Professional Portfolio'
          break
        case 'certificate':
          content = generateCertificateContent()
          title = 'Professional Certificates'
          break
        default:
          content = 'Document type not supported'
          title = 'Document Generation'
      }
      
      const document = {
        id: Date.now().toString(),
        type: type as any,
        title,
        content,
        createdAt: new Date().toISOString(),
        format: documentFormat
      }
      
      setGeneratedDocuments(prev => [...prev, document])
      
      setLastAction(`${title} generated successfully!`)
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)
    } catch (error) {
      setLastAction('Error generating document. Please try again.')
      setTimeout(() => setLastAction(''), 3000)
    } finally {
      setIsGeneratingCV(false)
    }
  }

  const generateCertificateContent = () => {
    return `
PROFESSIONAL CERTIFICATES

${personalInfo.name.toUpperCase()}
${personalInfo.address}
${personalInfo.phone} | ${personalInfo.email}

CERTIFICATES
• ${skills.slice(0, 3).join(', ')} - Professional Development
• German Language Proficiency - C2 Level
• ${education[0]?.degree || 'Bachelor Degree'} in ${education[0]?.field || 'Computer Science'}

EXPIRATION DATES
• No expiration dates - Lifetime validity
• Issued by German Job Application Toolkit
• Verification available upon request

VERIFICATION
• Certificates can be verified through our online portal
• QR codes available for digital verification
• Blockchain verification for enhanced security

This certificate confirms professional qualifications and German language proficiency.
    `.trim()
  }

  const generateCV = async () => {
    setIsGeneratingCV(true)
    setLastAction('')
    setShowSuccess(false)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const cvContent = `
${personalInfo.name.toUpperCase()}
${personalInfo.address}
${personalInfo.phone} | ${personalInfo.email} | ${personalInfo.website}

PROFESSIONAL SUMMARY
Results-oriented ${targetRole === 'python-developer' ? 'Python Developer' : 'Data Analyst'} with strong expertise in ${skills[0].skills.slice(0, 3).join(', ')}. 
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

      const blob = new Blob([cvContent], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${personalInfo.name.replace(/\s+/g, '_')}_CV.txt`
      a.click()
      URL.revokeObjectURL(url)
      
      setLastAction('CV generated successfully!')
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)
    } catch (error) {
      setLastAction('Error generating CV. Please try again.')
      setTimeout(() => setLastAction(''), 3000)
    } finally {
      setIsGeneratingCV(false)
    }
  }

  const generateCoverLetter = async () => {
    setIsGeneratingCoverLetter(true)
    setLastAction('')
    setShowSuccess(false)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const currentDate = new Date().toLocaleDateString('de-DE', { 
        day: '2-digit', month: '2-digit', year: 'numeric' 
      })

      const coverLetterContent = `
${personalInfo.name}
${personalInfo.address}
${personalInfo.phone}
${personalInfo.email}

${coverLetterData.company}
${coverLetterData.contactPerson}
${coverLetterData.companyAddress}

${currentDate}

Bewerbung als ${coverLetterData.position}

Sehr geehrte/r ${coverLetterData.contactPerson || 'Damen und Herren'},

hiermit möchte ich mich bei der ${coverLetterData.company} für die Position als ${coverLetterData.position} bewerben.

${coverLetterData.motivation}

Meine technischen Fähigkeiten umfassen ${skills[0].skills.join(', ')}, ${skills[1].skills.join(', ')}. 
${coverLetterData.skills}

${coverLetterData.contribution}

Ich bin überzeugt, dass meine Fähigkeiten und meine Motivation gut zu den Anforderungen der Position passen. 
Auf die Gelegenheit, mich Ihnen persönlich vorzustellen, freue ich mich sehr.

Mit freundlichen Grüßen

${personalInfo.name}
      `.trim()

      const blob = new Blob([coverLetterContent], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${personalInfo.name.replace(/\s+/g, '_')}_Anschreiben.txt`
      a.click()
      URL.revokeObjectURL(url)
      
      setLastAction('Cover letter generated successfully!')
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)
    } catch (error) {
      setLastAction('Error generating cover letter. Please try again.')
      setTimeout(() => setLastAction(''), 3000)
    } finally {
      setIsGeneratingCoverLetter(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50" suppressHydrationWarning={true}>
      {/* Success/Error Notification */}
      {lastAction && (
        <div className={`fixed top-6 right-6 z-50 max-w-md p-4 rounded-2xl shadow-2xl border transform transition-all duration-500 ${
          showSuccess 
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
            : 'bg-rose-50 text-rose-800 border-rose-200'
        }`}>
          <div className="flex items-center gap-3">
            {showSuccess ? (
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
            ) : (
              <div className="w-8 h-8 bg-rose-500 rounded-full flex items-center justify-center">
                <AlertCircle className="w-4 h-4 text-white" />
              </div>
            )}
            <div className="flex-1">
              <p className="font-semibold">{lastAction}</p>
              {showSuccess && (
                <p className="text-sm opacity-75">Document downloaded successfully</p>
              )}
            </div>
            <button
              onClick={() => setLastAction('')}
              className="w-6 h-6 rounded-full hover:bg-black/10 transition-colors flex items-center justify-center"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/50 sticky top-0 z-40" suppressHydrationWarning={true}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">German Job Toolkit</h1>
                <p className="text-sm text-slate-600">Professional Application Suite</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="hidden md:flex items-center space-x-2 px-3 py-2 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-blue-900">All Systems Active</span>
              </div>
              <Button variant="outline" size="sm" className="border-slate-200">
                <Globe className="w-4 h-4 mr-2" />
                EN
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold mb-1">{experiences.length}</div>
              <p className="text-blue-100">Work Experience</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold mb-1">{education.length}</div>
              <p className="text-emerald-100">Education</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold mb-1">{skills.reduce((acc, skill) => acc + skill.skills.length, 0)}</div>
              <p className="text-purple-100">Technical Skills</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold mb-1">75%</div>
              <p className="text-orange-100">Profile Complete</p>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6" suppressHydrationWarning={true}>
          <TabsList className="grid w-full grid-cols-7 h-auto p-1 bg-white/60 backdrop-blur-sm border border-slate-200/50 rounded-2xl shadow-lg">
            <TabsTrigger 
              value="overview" 
              className="flex-col gap-1 py-3 px-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:rounded-xl data-[state=active]:border-0 transition-all duration-200"
            >
              <User className="w-4 h-4" />
              <span className="text-xs font-medium">Profile</span>
            </TabsTrigger>
            <TabsTrigger 
              value="import" 
              className="flex-col gap-1 py-3 px-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:rounded-xl data-[state=active]:border-0 transition-all duration-200"
            >
              <Linkedin className="w-4 h-4" />
              <span className="text-xs font-medium">Import</span>
            </TabsTrigger>
            <TabsTrigger 
              value="cv" 
              className="flex-col gap-1 py-3 px-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:rounded-xl data-[state=active]:border-0 transition-all duration-200"
            >
              <FileText className="w-4 h-4" />
              <span className="text-xs font-medium">CV</span>
            </TabsTrigger>
            <TabsTrigger 
              value="coverletter" 
              className="flex-col gap-1 py-3 px-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:rounded-xl data-[state=active]:border-0 transition-all duration-200"
            >
              <Mail className="w-4 h-4" />
              <span className="text-xs font-medium">Letter</span>
            </TabsTrigger>
            <TabsTrigger 
              value="star" 
              className="flex-col gap-1 py-3 px-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:rounded-xl data-[state=active]:border-0 transition-all duration-200"
            >
              <Star className="w-4 h-4" />
              <span className="text-xs font-medium">STAR</span>
            </TabsTrigger>
            <TabsTrigger 
              value="interview" 
              className="flex-col gap-1 py-3 px-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:rounded-xl data-[state=active]:border-0 transition-all duration-200"
            >
              <BookOpen className="w-4 h-4" />
              <span className="text-xs font-medium">Interview</span>
            </TabsTrigger>
            <TabsTrigger 
              value="assistant" 
              className="flex-col gap-1 py-3 px-2 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:rounded-xl data-[state=active]:border-0 transition-all duration-200"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-medium">AI Help</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab Content Area */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-slate-200/50 shadow-xl p-8">
            {/* Overview Tab Content */}
            <TabsContent value="overview" className="mt-0">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome to Your Career Toolkit</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Complete your profile and generate professional German job application documents in minutes.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">Complete Profile</h3>
                    <p className="text-sm text-slate-600 mb-4">Fill in your personal and professional information</p>
                    <Button 
                      onClick={() => setActiveTab('import')}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-50 to-green-50 hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">Generate Documents</h3>
                    <p className="text-sm text-slate-600 mb-4">Create ATS-optimized CV and cover letters</p>
                    <Button 
                      onClick={generateCV}
                      disabled={isGeneratingCV}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50"
                    >
                      {isGeneratingCV ? 'Generating...' : 'Create CV'}
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">AI Assistant</h3>
                    <p className="text-sm text-slate-600 mb-4">Get personalized help and advice</p>
                    <Button 
                      onClick={() => setActiveTab('assistant')}
                      className="w-full bg-purple-600 hover:bg-purple-700"
                    >
                      Get Help
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Import Tab */}
            <TabsContent value="import" className="mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Import Section */}
                <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-50 to-indigo-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Upload className="w-5 h-5" />
                      Import Your Data
                    </CardTitle>
                    <CardDescription>
                      Upload documents or import from LinkedIn to auto-fill your profile.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>Import Source</Label>
                      <Select value={importMethod} onValueChange={(value: 'file' | 'url') => setImportMethod(value)}>
                        <SelectTrigger className="text-base">
                          <SelectValue placeholder="Select import method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="file">File Upload (CV, Cover Letter, Portfolio)</SelectItem>
                          <SelectItem value="url">LinkedIn Profile URL</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {importMethod === 'file' ? (
                      <div className="space-y-2">
                        <Label>Document Type</Label>
                        <Select value={importFileType} onValueChange={(value: 'cv' | 'coverLetter' | 'portfolio') => setImportFileType(value)}>
                          <SelectTrigger className="text-base">
                            <SelectValue placeholder="Select document type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cv">CV/Resume</SelectItem>
                            <SelectItem value="coverLetter">Cover Letter</SelectItem>
                            <SelectItem value="portfolio">Portfolio</SelectItem>
                          </SelectContent>
                        </Select>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors mt-4">
                          <input
                            type="file"
                            id="document-import"
                            accept=".pdf,.doc,.docx,.txt"
                            onChange={handleFileImport}
                            className="hidden"
                            disabled={importProcessing}
                          />
                          <label 
                            htmlFor="document-import" 
                            className="cursor-pointer flex flex-col items-center space-y-2"
                          >
                            <Upload className="w-8 h-8 text-gray-400" />
                            <span className="text-sm text-gray-600">
                              {importProcessing ? 'Processing...' : 'Click to upload or drag and drop'}
                            </span>
                            <span className="text-xs text-gray-500">
                              PDF, DOC, DOCX, TXT (MAX. 10MB)
                            </span>
                          </label>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Label>LinkedIn Profile URL</Label>
                        <Input
                          value={linkedinUrl}
                          onChange={(e) => setLinkedinUrl(e.target.value)}
                          placeholder="https://linkedin.com/in/username"
                          className="text-base"
                          disabled={isImporting}
                        />
                        <Button 
                          onClick={handleLinkedInImport}
                          disabled={isImporting || !linkedinUrl.trim()}
                          className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 mt-4"
                        >
                          {isImporting ? (
                            <>
                              <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Importing Profile...
                            </>
                          ) : (
                            <>
                              <Linkedin className="w-4 h-4 mr-2" />
                              Import Profile Data
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                    
                    {importSuccess && (
                      <div className={`p-3 rounded-lg text-sm ${importSuccess.includes('Error') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                        {importSuccess}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Imported Data Preview Section */}
                <Card className="border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Imported Data Preview
                    </CardTitle>
                    <CardDescription>
                      Review the data extracted from your imported documents or LinkedIn profile.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm text-slate-700">
                    <h4 className="font-semibold text-slate-900">Personal Information:</h4>
                    <p><strong>Name:</strong> {personalInfo.name}</p>
                    <p><strong>Email:</strong> {personalInfo.email}</p>
                    <p><strong>Phone:</strong> {personalInfo.phone}</p>
                    <p><strong>LinkedIn:</strong> <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{personalInfo.linkedin}</a></p>
                    
                    <Separator />

                    <h4 className="font-semibold text-slate-900">Experience:</h4>
                    {experiences.length > 0 ? (
                      experiences.map((exp) => (
                        <div key={exp.id} className="mb-2">
                          <p><strong>{exp.position}</strong> at {exp.company} ({exp.startDate} - {exp.endDate})</p>
                          <ul className="list-disc list-inside ml-4">
                            {exp.achievements.map((ach, idx) => (
                              <li key={idx}>{ach}</li>
                            ))}
                          </ul>
                        </div>
                      ))
                    ) : (
                      <p>No experience data imported yet.</p>
                    )}

                    <Separator />

                    <h4 className="font-semibold text-slate-900">Education:</h4>
                    {education.length > 0 ? (
                      education.map((edu) => (
                        <div key={edu.id} className="mb-2">
                          <p><strong>{edu.degree}</strong> in {edu.field} from {edu.institution} ({edu.startDate} - {edu.endDate})</p>
                        </div>
                      ))
                    ) : (
                      <p>No education data imported yet.</p>
                    )}

                    <Separator />

                    <h4 className="font-semibold text-slate-900">Skills:</h4>
                    {skills.length > 0 ? (
                      skills.map((skillCat, index) => (
                        <p key={index}><strong>{skillCat.category}:</strong> {skillCat.skills.join(', ')}</p>
                      ))
                    ) : (
                      <p>No skills data imported yet.</p>
                    )}
                    
                    <Separator />

                    <h4 className="font-semibold text-slate-900">Languages:</h4>
                    {languages.length > 0 ? (
                      languages.map((lang, index) => (
                        <p key={index}><strong>{lang.language}:</strong> {lang.level}</p>
                      ))
                    ) : (
                      <p>No language data imported yet.</p>
                    )}

                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* CV Tab */}
            <TabsContent value="cv" className="mt-0">
              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    ATS-Optimized CV
                  </CardTitle>
                  <CardDescription>
                    German Lebenslauf formatted for ATS systems and professional standards
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-semibold text-yellow-800 mb-2">ATS Optimization Tips:</h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• Use standard fonts (Arial, Calibri)</li>
                      <li>• Maintain consistent formatting throughout</li>
                      <li>• Include clear headings (Work Experience, Education, Skills)</li>
                      <li>• Avoid graphics, icons, or unusual text boxes</li>
                      <li>• Use keywords from job descriptions naturally</li>
                      <li>• Save as .docx or PDF for best compatibility</li>
                    </ul>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button 
                      onClick={generateCV}
                      disabled={isGeneratingCV}
                      className="bg-green-600 hover:bg-green-700 disabled:opacity-50"
                    >
                      {isGeneratingCV ? (
                        <>
                          <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" />
                          Download CV
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Cover Letter Tab */}
            <TabsContent value="coverletter" className="mt-0">
              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
                  <CardTitle>German Cover Letter (Anschreiben)</CardTitle>
                  <CardDescription>
                    Formal German cover letter following strict formatting requirements
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Company Name</Label>
                      <Input
                        value={coverLetterData.company}
                        onChange={(e) => setCoverLetterData({...coverLetterData, company: e.target.value})}
                        placeholder="Tech Solutions GmbH"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Contact Person</Label>
                      <Input
                        value={coverLetterData.contactPerson}
                        onChange={(e) => setCoverLetterData({...coverLetterData, contactPerson: e.target.value})}
                        placeholder="Herr/Frau [Name]"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Company Address</Label>
                    <Textarea
                      value={coverLetterData.companyAddress}
                      onChange={(e) => setCoverLetterData({...coverLetterData, companyAddress: e.target.value})}
                      placeholder="Straße 123&#10;12345 Berlin&#10;Germany"
                      rows={2}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Position</Label>
                    <Input
                      value={coverLetterData.position}
                      onChange={(e) => setCoverLetterData({...coverLetterData, position: e.target.value})}
                      placeholder="Junior Python Developer"
                    />
                </div>
                  
                  <div className="flex justify-end">
                    <Button 
                      onClick={generateCoverLetter}
                      disabled={isGeneratingCoverLetter}
                      className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50"
                    >
                      {isGeneratingCoverLetter ? (
                        <>
                          <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" />
                          Generate Cover Letter
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* STAR Method Tab */}
            <TabsContent value="star" className="mt-0">
              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50">
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    STAR Method Builder
                  </CardTitle>
                  <CardDescription>
                    Create quantified achievement statements for maximum impact
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Label>Situation</Label>
                      <Textarea
                        value={starAchievement.situation}
                        onChange={(e) => setStarAchievement({...starAchievement, situation: e.target.value})}
                        placeholder="What was the context or challenge?"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-4">
                      <Label>Task</Label>
                      <Textarea
                        value={starAchievement.task}
                        onChange={(e) => setStarAchievement({...starAchievement, task: e.target.value})}
                        placeholder="What was your specific responsibility?"
                        rows={3}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Label>Action</Label>
                      <Textarea
                        value={starAchievement.action}
                        onChange={(e) => setStarAchievement({...starAchievement, action: e.target.value})}
                        placeholder="What specific actions did you take?"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-4">
                      <Label>Result</Label>
                      <Textarea
                        value={starAchievement.result}
                        onChange={(e) => setStarAchievement({...starAchievement, result: e.target.value})}
                        placeholder="What was the outcome?"
                        rows={3}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <Label>Metrics</Label>
                    <Input
                      value={starAchievement.metrics}
                      onChange={(e) => setStarAchievement({...starAchievement, metrics: e.target.value})}
                      placeholder="Quantify your achievement (e.g., 'increased efficiency by 40%')"
                    />
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-800 mb-2">STAR Statement:</h4>
                    <p className="text-sm text-blue-700">{generateSTARStatement()}</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Interview Tab */}
            <TabsContent value="interview" className="mt-0">
              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50">
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Interview Preparation
                  </CardTitle>
                  <CardDescription>
                    Technical and behavioral questions with example answers
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Technical Questions</h3>
                    <div className="space-y-3">
                      {interviewQuestions.technical.python.map((qa, index) => (
                        <div key={index} className="border border-slate-200 rounded-lg p-4">
                          <div className="flex items-start gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {qa.difficulty}
                            </Badge>
                            <p className="font-medium">{qa.question}</p>
                          </div>
                          <p className="text-sm text-slate-600">{qa.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900 mb-3">Behavioral Questions</h3>
                    <div className="space-y-3">
                      {interviewQuestions.behavioral.map((qa, index) => (
                        <div key={index} className="border border-slate-200 rounded-lg p-4">
                          <div className="flex items-start gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {qa.difficulty}
                            </Badge>
                            <p className="font-medium">{qa.question}</p>
                          </div>
                          <p className="text-sm text-slate-600">{qa.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* AI Assistant Tab */}
            <TabsContent value="assistant" className="mt-0">
              <Card className="border-0 shadow-xl">
                <CardHeader className="bg-gradient-to-r from-cyan-50 to-blue-50">
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    AI Career Assistant
                  </CardTitle>
                  <CardDescription>
                    Get personalized help, form filling, and document generation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Mode Toggle */}
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-blue-900">AI Assistant Mode</h3>
                        <p className="text-sm text-blue-600">Choose how you want to interact with the AI</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant={autoFillMode ? "default" : "outline"}
                        onClick={() => setAutoFillMode(!autoFillMode)}
                        className="px-4 py-2"
                      >
                        {autoFillMode ? (
                          <>
                            <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Auto-Fill Mode
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 mr-2" />
                            Chat Mode
                          </>
                        )}
                      </Button>
                      
                      <div className="text-sm text-blue-600">
                        {autoFillMode ? 'Auto-filling forms' : 'General assistance'}
                      </div>
                    </div>
                  </div>

                  {/* Interview Prep Section */}
                  {autoFillMode && (
                    <div className="space-y-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
                      <h4 className="font-semibold text-amber-800 mb-3">🎯 Interview Preparation</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Target Company</Label>
                          <Input
                            value={interviewPrep.targetCompany}
                            onChange={(e) => setInterviewPrep({...interviewPrep, targetCompany: e.target.value})}
                            placeholder="e.g., SAP SE, BMW, Siemens"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Target Position</Label>
                          <Input
                            value={interviewPrep.targetPosition}
                            onChange={(e) => setInterviewPrep({...interviewPrep, targetPosition: e.target.value})}
                            placeholder="e.g., Senior Python Developer"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Interview Type</Label>
                          <Select value={interviewPrep.interviewType} onValueChange={(value) => setInterviewPrep({...interviewPrep, interviewType: value})}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="technical">Technical Interview</SelectItem>
                              <SelectItem value="behavioral">Behavioral Interview</SelectItem>
                              <SelectItem value="case-study">Case Study</SelectItem>
                              <SelectItem value="system-design">System Design</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label>Key Requirements</Label>
                          <Input
                            value={interviewPrep.keyRequirements.join(', ')}
                            onChange={(e) => setInterviewPrep({...interviewPrep, keyRequirements: e.target.value.split(',').map(req => req.trim())})}
                            placeholder="e.g., Python, Django, AWS, German B2"
                            className="text-sm"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Documents Needed</Label>
                          <Input
                            value={interviewPrep.documentsNeeded.join(', ')}
                            onChange={(e) => setInterviewPrep({...interviewPrep, documentsNeeded: e.target.value.split(',').map(doc => doc.trim())})}
                            placeholder="e.g., CV, Cover Letter, Portfolio, Certificates"
                            className="text-sm"
                          />
                        </div>
                      </div>
                      
                      <Button 
                        onClick={generateInterviewDocuments}
                        disabled={isGeneratingCV}
                        className="w-full bg-amber-600 hover:bg-amber-700 disabled:opacity-50"
                      >
                        {isGeneratingCV ? (
                          <>
                            <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Generating Interview Documents...
                          </>
                        ) : (
                          <>
                            <FileText className="w-4 h-4 mr-2" />
                            Generate Interview-Ready Documents
                          </>
                        )}
                      </Button>
                    </div>
                  )}

                  {/* Main Chat Interface */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <Label>
                          {autoFillMode ? 'Command or Request' : 'Your Question'}
                        </Label>
                        <Textarea
                          value={assistantQuery}
                          onChange={(e) => setAssistantQuery(e.target.value)}
                          placeholder={
                            autoFillMode 
                              ? "Describe what you want to auto-fill (e.g., 'Fill my profile with Python developer experience at Google', 'Prepare my CV for BMW interview')"
                              : "Ask me anything about German job applications, CV writing, interviews, or career advice..."
                          }
                          rows={3}
                          className="resize-none"
                        />
                      </div>
                    </div>
                    
                    <Button 
                      onClick={handleAssistantQuery}
                      disabled={isAssistantLoading}
                      className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50"
                    >
                      {isAssistantLoading ? (
                        <>
                          <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          {autoFillMode ? 'Processing...' : 'Getting Response...'}
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 mr-2" />
                          {autoFillMode ? 'Execute Command' : 'Get AI Assistance'}
                        </>
                      )}
                    </Button>
                  </div>

                  {/* AI Response Display */}
                  {assistantResponse && (
                    <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-slate-900">AI Assistant Response</h3>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setAssistantResponse('')}
                        >
                          ×
                        </Button>
                      </div>
                      <div className="bg-blue-50 border border-blue-200 rounded p-3">
                        <p className="text-sm text-slate-800 whitespace-pre-wrap">{assistantResponse}</p>
                      </div>
                      
                      {assistantSuggestions.length > 0 && (
                        <div className="mt-3">
                          <h4 className="font-semibold text-slate-900 mb-2">Suggested Next Steps:</h4>
                          <ul className="space-y-2">
                            {assistantSuggestions.map((suggestion, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm">
                                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                               
                                <span className="text-slate-700">{suggestion}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </main>

      {/* AI Response Display */}
      {assistantResponse && (
        <div className="fixed bottom-4 right-4 max-w-md bg-white border border-slate-200 rounded-lg shadow-lg p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-slate-900">AI Assistant Response</h3>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setAssistantResponse('')}
            >
              ×
            </Button>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded p-3">
            <p className="text-sm text-slate-800 whitespace-pre-wrap">{assistantResponse}</p>
          </div>
          
          {assistantSuggestions.length > 0 && (
            <div className="mt-3">
              <h4 className="font-semibold text-slate-900 mb-2">Suggested Next Steps:</h4>
              <ul className="space-y-1">
                {assistantSuggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white/60 backdrop-blur-sm border-t border-slate-200/50 mt-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-slate-500">
            © 2025 German Job Application Toolkit. Built for success in the German tech market.
          </div>
        </div>
      </footer>

      {/* Advanced Import Modal */}
      <Dialog open={importModalOpen} onOpenChange={setImportModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Advanced Document Import Options
            </DialogTitle>
            <DialogDescription>
              Configure advanced settings for document parsing and data extraction
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Import Settings */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900">Import Settings</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Document Language</Label>
                  <Select defaultValue="auto">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto-detect</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="de">German</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="es">Spanish</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Extraction Mode</Label>
                  <Select defaultValue="smart">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="smart">Smart Extraction</SelectItem>
                      <SelectItem value="conservative">Conservative</SelectItem>
                      <SelectItem value="aggressive">Aggressive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>URL Import Settings</Label>
                <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Allow redirects when fetching URLs</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Verify SSL certificates</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Follow cloud storage redirects</span>
                  </label>
                  <div className="space-y-2">
                    <Label className="text-sm">Request timeout (seconds)</Label>
                    <Input type="number" defaultValue="30" min="10" max="120" className="text-sm" />
                  </div>
                </div>
              </div>
            </div>

            {/* Field Mapping */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900">Field Mapping</h3>
              
              <div className="bg-slate-50 rounded-lg p-4">
                <h4 className="font-medium text-slate-800 mb-3">Auto-detected Fields</h4>
                <div className="space-y-2">
                  {['Personal Information', 'Work Experience', 'Education', 'Skills', 'Languages'].map((field) => (
                    <div key={field} className="flex items-center justify-between p-2 bg-white rounded border border-slate-200">
                      <span className="text-sm font-medium">{field}</span>
                      <Badge variant="outline" className="text-green-600 border-green-200">
                        ✓ Detected
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-800 mb-2">URL Import Features</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Document import from any web URL</li>
                  <li>• Automatic content type detection</li>
                  <li>• Support for cloud storage links</li>
                  <li>• Enhanced document parsing</li>
                  <li>• Error handling for unreachable URLs</li>
                  <li>• Support for PDF, DOC, DOCX, TXT and more</li>
                </ul>
              </div>
            </div>

            {/* Quality Checks */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900">Quality Checks</h3>
              
              <div className="space-y-3">
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Validate email addresses</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Check phone number formats</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Standardize date formats</span>
                </label>
                <label className="flex items-center gap-3">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Remove duplicate entries</span>
                </label>
              </div>
            </div>

            {/* Preview Section */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900">Import Preview</h3>
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                  <div className="text-sm text-amber-800">
                    <p className="font-medium mb-1">Preview Mode</p>
                    <p>Upload a document to see how your data will be extracted and mapped to the application forms.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setImportModalOpen(false)}>
                Cancel
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700">
                Save Settings
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}