export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };
export type SortDir = 'asc' | 'desc';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'member' | 'guest';
  plan: 'free' | 'pro' | 'enterprise';
  avatar: string; // URL to avatar image
  joinedAt: string; // ISO date string
}

export interface MeetingSummary {
  id: string;
  title: string;
  date: string; // ISO date string (e.g., '2023-10-26')
  durationMinutes: number;
  attendees: string[]; // User IDs
  summary: string;
  keyDecisions: string[]; // List of key decisions
  nextSteps: string[]; // List of next steps
  status: 'draft' | 'reviewed' | 'published' | 'archived';
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  tags: string[]; // e.g., ['strategy', 'product', 'marketing']
  source: 'manual' | 'transcript' | 'email';
}

export interface ActionItem {
  id: string;
  summaryId: string; // Link to MeetingSummary
  description: string;
  assigneeId: string; // User ID
  dueDate: string; // ISO date string (e.g., '2023-11-01')
  status: 'open' | 'in_progress' | 'completed' | 'blocked';
  priority: 'low' | 'medium' | 'high';
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface ActivityEvent {
  id: string;
  userId: string;
  type: 'summary_created' | 'action_assigned' | 'summary_reviewed' | 'action_completed' | 'export_generated';
  timestamp: string; // ISO date string
  details: string;
  relatedId?: string; // ID of summary or action item
}

export interface DemoMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  detail: string;
}

export interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType; // Lucide icon component
  current: boolean;
  beta?: boolean;
  locked?: boolean;
}

// New type definition for DemoRecord, derived from src/lib/data.ts content
export interface DemoRecord {
  id: string;
  name: string;
  customer: string;
  status: 'approved' | 'in_review' | 'queued' | 'blocked' | 'completed'; // Added 'completed' for completeness
  owner: string;
  value: number;
  priority: 'low' | 'medium' | 'high';
  confidence: number; // Percentage 0-100
  cycleTime: string; // e.g., '1.8d'
  nextStep: string;
  notes: string;
  createdAt: string; // ISO date string
}