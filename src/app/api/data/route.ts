import { meetings, actionItems, demoUsers } from '@/lib/data'
import { Meeting, ActionItem, DemoUser } from '@/lib/types'

// Define a placeholder STATS object since it's not explicitly in src/lib/data.ts in the prompt
const STATS = {
  totalMeetings: meetings.length,
  summarizedMeetings: meetings.filter(m => m.status === 'summarized').length,
  completedActionItems: actionItems.filter(a => a.status === 'completed').length,
  openActionItems: actionItems.filter(a => a.status === 'open' || a.status === 'in-progress').length,
  users: demoUsers.length,
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function GET(request: Request): Promise<Response> {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get('type')

  let data: Meeting[] | ActionItem[] | DemoUser[] = []
  let entityName: string | undefined

  switch (type) {
    case 'meetings':
      data = meetings
      entityName = 'meetings'
      break
    case 'actionItems':
      data = actionItems
      entityName = 'actionItems'
      break
    case 'users':
      data = demoUsers
      entityName = 'users'
      break
    default:
      return new Response(JSON.stringify({
        ok: true,
        data: {
          meetings: meetings,
          actionItems: actionItems,
          users: demoUsers,
          stats: STATS,
        },
        total: meetings.length + actionItems.length + demoUsers.length,
      }), {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          ...CORS_HEADERS,
        },
      })
  }

  return new Response(JSON.stringify({
    ok: true,
    data: {
      [entityName]: data,
      stats: STATS,
    },
    total: data.length,
  }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      ...CORS_HEADERS,
    },
  })
}

export async function POST(request: Request): Promise<Response> {
  let body
  try {
    body = await request.json()
  } catch (error) {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON body' }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json',
        ...CORS_HEADERS,
      },
    })
  }

  return new Response(JSON.stringify({
    ok: true,
    message: 'Demo mode — data not persisted',
    received: body,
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