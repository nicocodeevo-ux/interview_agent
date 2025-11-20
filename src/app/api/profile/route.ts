import { NextRequest, NextResponse } from 'next/server'

interface ProfileData {
  name: string
  title: string
  location: string
  email: string
  phone: string
  website: string
  summary: string
  experience: Array<{
    id: string
    title: string
    company: string
    location: string
    startDate: string
    endDate: string
    description: string
  }>
  education: Array<{
    id: string
    school: string
    degree: string
    field: string
    startDate: string
    endDate: string
  }>
  skills: string[]
  languages: Array<{
    language: string
    proficiency: string
  }>
  certifications: Array<{
    id: string
    name: string
    issuer: string
    date: string
  }>
  social: {
    github: string
    twitter: string
    linkedin: string
  }
}

const defaultProfile: ProfileData = {
  name: 'Nico Kuehn',
  title: 'Software Engineer',
  location: 'Berlin, Germany',
  email: 'nico@example.com',
  phone: '+49 123 456789',
  website: 'https://nico-kuehn.dev',
  summary: 'Passionate software engineer with expertise in full-stack development, cloud architecture, and building scalable applications.',
  experience: [
    {
      id: '1',
      title: 'Senior Software Engineer',
      company: 'Tech Company',
      location: 'Berlin, Germany',
      startDate: '2022-01',
      endDate: 'Present',
      description: 'Leading development of cloud-native applications and mentoring junior developers.'
    }
  ],
  education: [
    {
      id: '1',
      school: 'Technical University Berlin',
      degree: 'Master of Science',
      field: 'Computer Science',
      startDate: '2018-10',
      endDate: '2021-09'
    }
  ],
  skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes'],
  languages: [
    { language: 'German', proficiency: 'Native' },
    { language: 'English', proficiency: 'Fluent' }
  ],
  certifications: [
    {
      id: '1',
      name: 'AWS Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023-06'
    }
  ],
  social: {
    github: 'https://github.com/nicokuehn',
    twitter: 'https://twitter.com/nicokuehn',
    linkedin: 'https://www.linkedin.com/in/nico-kuehn-9b2072359/'
  }
}

export async function GET() {
  try {
    return NextResponse.json(defaultProfile)
  } catch (error) {
    console.error('Error fetching profile:', error)
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const profileData: ProfileData = await request.json()
    
    // Validate required fields
    if (!profileData.name || !profileData.title || !profileData.email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(profileData.email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 })
    }

    // Here you would typically save to a database
    // For now, we'll just return the updated profile
    console.log('Profile updated:', profileData)
    
    return NextResponse.json(profileData)
  } catch (error) {
    console.error('Error updating profile:', error)
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 })
  }
}