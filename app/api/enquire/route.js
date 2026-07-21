import { NextResponse } from 'next/server'

// In-memory store to simulate persistence for this demo/mock API.
// Resets whenever the serverless function cold-starts — swap for a real
// database (e.g. Postgres, Supabase, Airtable) in production.
const submissions = []

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(request) {
  let body

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: 'Invalid request body.' }, { status: 400 })
  }

  const { name, email, company, teamSize, message } = body || {}

  if (!name || !email || !company) {
    return NextResponse.json(
      { message: 'Name, work email, and company are required.' },
      { status: 400 }
    )
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ message: 'Please provide a valid email address.' }, { status: 400 })
  }

  const entry = {
    id: submissions.length + 1,
    name,
    email,
    company,
    teamSize: teamSize || 'unspecified',
    message: message || '',
    submittedAt: new Date().toISOString(),
  }

  submissions.push(entry)

  // Simulate network latency so the loading state in the UI is visible.
  await new Promise((resolve) => setTimeout(resolve, 500))

  return NextResponse.json(
    { message: 'Enquiry received successfully.', data: entry },
    { status: 201 }
  )
}

export async function GET() {
  return NextResponse.json({ count: submissions.length, submissions })
}
