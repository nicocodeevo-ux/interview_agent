import { NextRequest, NextResponse } from 'next/server'

interface InterviewRequest {
  role: string
  category?: string
  difficulty?: string
}

const interviewDatabase = {
  'python-developer': {
    technical: {
      python: [
        {
          question: 'What are the key differences between Python lists and NumPy arrays?',
          answer: 'NumPy arrays are more memory efficient, faster for numerical operations, support vectorized operations, and require homogeneous data types. Python lists are more flexible, can store mixed data types, but are slower for numerical computations.',
          difficulty: 'intermediate',
          category: 'python'
        },
        {
          question: 'Explain the difference between loc and iloc in Pandas',
          answer: 'loc uses label-based indexing (row/column names) while iloc uses integer-based indexing (positions). loc includes the end of slices, iloc excludes it. loc is more explicit and readable for named data.',
          difficulty: 'intermediate',
          category: 'python'
        },
        {
          question: 'How do you handle missing values in a dataset using Pandas?',
          answer: 'Use fillna() to replace missing values, dropna() to remove them, or interpolate() for estimated values. Common strategies include mean/median imputation for numerical data or mode for categorical data.',
          difficulty: 'beginner',
          category: 'python'
        },
        {
          question: 'What is Python GIL and how does it affect multi-threading?',
          answer: 'The Global Interpreter Lock allows only one thread to execute Python bytecode at a time. This limits CPU-bound multi-threading performance, but I/O-bound operations can still benefit from threading. For CPU-bound tasks, use multiprocessing instead.',
          difficulty: 'advanced',
          category: 'python'
        },
        {
          question: 'Explain decorators and their use cases in Python',
          answer: 'Decorators are functions that modify other functions without changing their source code. Use cases include logging, timing, authentication, caching, and input validation. Syntax: @decorator_name above function definition.',
          difficulty: 'intermediate',
          category: 'python'
        }
      ],
      sql: [
        {
          question: 'What is the difference between INNER JOIN and LEFT JOIN?',
          answer: 'INNER JOIN returns only matching rows from both tables. LEFT JOIN returns all rows from the left table and matching rows from the right table, with NULL for non-matching right table rows.',
          difficulty: 'beginner',
          category: 'sql'
        },
        {
          question: 'Explain the purpose of database indexes',
          answer: 'Indexes speed up data retrieval operations by creating pointers to data locations. They slow down write operations but dramatically improve read performance. Best for columns frequently used in WHERE, JOIN, and ORDER BY clauses.',
          difficulty: 'intermediate',
          category: 'sql'
        },
        {
          question: 'What are the differences between Star and Snowflake schemas?',
          answer: 'Star schema has a central fact table connected directly to dimension tables (denormalized). Snowflake schema normalizes dimension tables into multiple related tables. Star is simpler and faster for queries; Snowflake saves storage space but requires more joins.',
          difficulty: 'intermediate',
          category: 'sql'
        }
      ],
      git: [
        {
          question: 'What is the difference between git fetch and git pull?',
          answer: 'git fetch downloads remote changes without merging, allowing you to review before integrating. git pull downloads and automatically merges changes into your current branch. fetch is safer for reviewing changes before integration.',
          difficulty: 'beginner',
          category: 'git'
        },
        {
          question: 'Explain git merge vs git rebase',
          answer: 'git merge creates a merge commit combining branch histories. git rebase reapplies your commits on top of the target branch, creating linear history. merge preserves complete history; rebase creates cleaner history but can cause issues if used on shared branches.',
          difficulty: 'intermediate',
          category: 'git'
        },
        {
          question: 'What is the difference between git revert and git reset?',
          answer: 'git revert creates a new commit that undoes previous changes, preserving history. git reset moves branch pointer, effectively removing commits from history. revert is safe for public branches; reset is typically used for private branches.',
          difficulty: 'intermediate',
          category: 'git'
        }
      ]
    },
    behavioral: [
      {
        question: 'Describe a challenging technical problem you solved',
        answer: 'Use STAR method: Describe the situation/task, specific actions you took, and measurable results. Focus on problem-solving approach, collaboration, and business impact.',
        difficulty: 'intermediate',
        category: 'behavioral'
      },
      {
        question: 'How do you handle tight deadlines and pressure?',
        answer: 'Discuss prioritization techniques, communication with stakeholders, breaking down tasks, and maintaining code quality under pressure. Provide specific examples from past experiences.',
        difficulty: 'intermediate',
        category: 'behavioral'
      },
      {
        question: 'Describe a situation where you had to learn a new technology quickly',
        answer: 'Show learning methodology: documentation, tutorials, practice projects, seeking help. Emphasize ability to adapt and quickly become productive with new technologies.',
        difficulty: 'beginner',
        category: 'behavioral'
      }
    ]
  },
  'data-analyst': {
    technical: {
      python: [
        {
          question: 'How would you optimize a slow Pandas operation?',
          answer: 'Use vectorization instead of loops, leverage NumPy operations, use appropriate data types (category for strings), consider chunking large datasets, and use methods like apply() efficiently or switch to Dask for big data.',
          difficulty: 'intermediate',
          category: 'python'
        },
        {
          question: 'Explain the difference between merge, join, and concat in Pandas',
          answer: 'merge combines DataFrames based on columns (SQL-like joins). join combines based on indices. concat stacks DataFrames vertically or horizontally. merge is most flexible for database-style operations.',
          difficulty: 'intermediate',
          category: 'python'
        }
      ],
      sql: [
        {
          question: 'Explain window functions and provide examples',
          answer: 'Window functions perform calculations across a set of table rows related to the current row. Examples: ROW_NUMBER(), RANK(), LAG(), LEAD(), SUM() OVER(). Used for running totals, moving averages, and ranking without grouping.',
          difficulty: 'advanced',
          category: 'sql'
        },
        {
          question: 'How do you optimize slow SQL queries?',
          answer: 'Add appropriate indexes, avoid SELECT *, use EXPLAIN to analyze query plans, minimize subqueries, use proper JOIN types, consider query hints, and ensure statistics are up-to-date.',
          difficulty: 'intermediate',
          category: 'sql'
        }
      ],
      visualization: [
        {
          question: 'When would you use a bar chart vs a line chart?',
          answer: 'Bar charts for categorical comparisons and discrete data. Line charts for trends over time or continuous data. Choose based on data type and the story you want to tell.',
          difficulty: 'beginner',
          category: 'visualization'
        },
        {
          question: 'How do you choose the right visualization for your data?',
          answer: 'Consider data type, relationships to show, audience, and key message. Use comparison charts for differences, trend charts for time series, distribution charts for spread, and correlation charts for relationships.',
          difficulty: 'intermediate',
          category: 'visualization'
        }
      ]
    },
    behavioral: [
      {
        question: 'How do you ensure data quality in your analysis?',
        answer: 'Discuss data validation, outlier detection, consistency checks, documentation, and stakeholder communication. Emphasize attention to detail and systematic approaches.',
        difficulty: 'intermediate',
        category: 'behavioral'
      },
      {
        question: 'Describe a time when your analysis led to business impact',
        answer: 'Use STAR method to show how your insights drove decisions, saved costs, increased revenue, or improved processes. Quantify the business value created.',
        difficulty: 'intermediate',
          category: 'behavioral'
      }
    ]
  }
}

export async function POST(request: NextRequest) {
  try {
    const interviewRequest: InterviewRequest = await request.json()
    
    const { role, category = 'all', difficulty = 'all' } = interviewRequest
    
    // Validate role
    if (!interviewDatabase[role as keyof typeof interviewDatabase]) {
      return NextResponse.json({ error: 'Invalid role specified' }, { status: 400 })
    }

    const roleData = interviewDatabase[role as keyof typeof interviewDatabase]
    let questions: any[] = []

    // Collect questions based on category filter
    if (category === 'all') {
      questions = [
        ...roleData.technical.python,
        ...roleData.technical.sql,
        ...(roleData.technical.git || []),
        ...(roleData.technical.visualization || []),
        ...roleData.behavioral
      ]
    } else if (category === 'technical') {
      questions = [
        ...roleData.technical.python,
        ...roleData.technical.sql,
        ...(roleData.technical.git || []),
        ...(roleData.technical.visualization || [])
      ]
    } else if (category === 'behavioral') {
      questions = roleData.behavioral
    } else if (roleData.technical[category as keyof typeof roleData.technical]) {
      questions = roleData.technical[category as keyof typeof roleData.technical]
    }

    // Filter by difficulty if specified
    if (difficulty !== 'all') {
      questions = questions.filter(q => q.difficulty === difficulty)
    }

    // Shuffle and limit to reasonable number
    const shuffled = questions.sort(() => 0.5 - Math.random())
    const selectedQuestions = shuffled.slice(0, 10)

    // Generate interview tips
    const interviewTips = generateInterviewTips(role)
    
    return NextResponse.json({
      success: true,
      questions: selectedQuestions,
      role,
      category,
      difficulty,
      interviewTips,
      culturalNotes: generateCulturalNotes()
    })

  } catch (error) {
    console.error('Error generating interview questions:', error)
    return NextResponse.json({ 
      error: 'Failed to generate interview questions',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

function generateInterviewTips(role: string): string[] {
  const generalTips = [
    'Be punctual - arrive 5-10 minutes early for in-person interviews',
    'Communicate directly and honestly - German interviewers appreciate straightforwardness',
    'Show structured problem-solving - think aloud during technical questions',
    'Demonstrate attention to detail - double-check your work',
    'Ask thoughtful questions about the role, team, and company culture'
  ]

  const roleSpecificTips = role === 'python-developer' ? [
    'Be prepared for live coding challenges on platforms like DevSkiller or Codility',
    'Practice explaining technical concepts clearly to both technical and non-technical audiences',
    'Highlight experience with version control, testing, and deployment processes'
  ] : [
    'Be ready to analyze sample datasets and provide insights',
    'Prepare to discuss data visualization choices and business implications',
    'Practice explaining statistical concepts in simple terms'
  ]

  return [...generalTips, ...roleSpecificTips]
}

function generateCulturalNotes(): string[] {
  return [
    'German companies value thoroughness and precision in responses',
    'It\'s acceptable to say "I don\'t know" but explain how you would find the answer',
    'Follow-up questions are encouraged - they show engagement and critical thinking',
    'Professional attire is expected even for tech companies',
    'Shaking hands is common for in-person interviews (post-COVID guidelines may vary)'
  ]
}