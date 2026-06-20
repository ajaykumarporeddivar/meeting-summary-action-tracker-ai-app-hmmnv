import { meetings, actionItems, demoUsers } from '@/lib/data'
import { Meeting, ActionItem, DemoUser } from '@/lib/types'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q') || ''
  const type = searchParams.get('type')
  const lowerCaseQuery = query.toLowerCase()

  let results: (Meeting | ActionItem | DemoUser)[] = []

  if (!query) {
    // If query is empty, return first 5 meetings as default
    results = meetings.slice(0, 5)
    return new Response(JSON.stringify({
      ok: true,
      data: { results, total: results.length, query: query },
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        ...CORS_HEADERS,
      },
    })
  }

  const searchInMeetings = (): Meeting[] => {
    return meetings.filter(m =>
      m.title.toLowerCase().includes(lowerCaseQuery) ||
      m.rawInput.toLowerCase().includes(lowerCaseQuery) ||
      m.summary.toLowerCase().includes(lowerCaseQuery) ||
      m.status.toLowerCase().includes(lowerCaseQuery)
    )
  }

  const searchInActionItems = (): ActionItem[] => {
    return actionItems.filter(a =>
      a.description.toLowerCase().includes(lowerCaseQuery) ||
      a.owner.toLowerCase().includes(lowerCaseQuery) ||
      a.priority.toLowerCase().includes(lowerCaseQuery) ||
      a.status.toLowerCase().includes(lowerCaseQuery)
    )
  }

  const searchInUsers = (): DemoUser[] => {
    return demoUsers.filter(u =>
      u.name.toLowerCase().includes(lowerCaseQuery) ||
      u.email.toLowerCase().includes(lowerCaseQuery) ||
      u.role.toLowerCase().includes(lowerCaseQuery) ||
      u.plan.toLowerCase().includes(lowerCaseQuery)
    )
  }

  if (type) {
    switch (type) {
      case 'meetings':
        results = searchInMeetings()
        break
      case 'actionItems':
        results = searchInActionItems()
        break
      case 'users':
        results = searchInUsers()
        break
      default:
        // If an unknown type is requested, return empty results
        results = []
    }
  } else {
    // Search across all relevant entities if no type is specified
    results = [
      ...searchInMeetings(),
      ...searchInActionItems(),
      ...searchInUsers(),
    ]
  }

  // Limit to max 20 results
  const finalResults = results.slice(0, 20)

  return new Response(JSON.stringify({
    ok: true,
    data: { results: finalResults, total: finalResults.length, query: query },
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      ...CORS_HEADERS,
    },
  })
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, {
    status: 200,
    headers: CORS_HEADERS,
  })
}