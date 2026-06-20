import { Inter } from 'next/font/google';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  Lock,
  MessageSquareText,
  ListTodo,
  FileText,
  Wallet,
  CalendarDays,
  Hourglass,
  FlaskConical,
  Zap,
  Users,
  BarChart2,
  Share2,
  BellRing,
  Database,
  Puzzle,
  Lightbulb,
} from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export default function Home() {
  return (
    <div className={`min-h-screen bg-zinc-50 ${inter.className}`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 bg-zinc-900 text-white">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-zinc-50">
              Transform Meetings into Action with AI
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-300">
              Stop sifting through notes. Our AI automatically summarizes meetings, extracts key decisions, and assigns actionable tasks, keeping your team aligned and productive.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dashboard"
                className="inline-flex items-center rounded-lg bg-zinc-50 px-6 py-3 text-base font-semibold text-zinc-900 shadow-sm hover:bg-zinc-200 transition-colors"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="#" className="inline-flex text-base font-semibold leading-6 text-white hover:text-zinc-200 transition-colors">
                Learn more <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
        {/* Background gradient/shape */}
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-950 opacity-80"></div>
          <Sparkles className="absolute top-1/4 left-1/4 h-32 w-32 text-zinc-700 animate-pulse" />
          <MessageSquareText className="absolute bottom-1/4 right-1/4 h-24 w-24 text-zinc-600 animate-spin-slow" />
          <ListTodo className="absolute top-1/2 left-1/2 h-20 w-20 text-zinc-500 animate-bounce" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Key Features
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-600">
              Streamline your workflow with intelligent automation.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="group flex flex-col items-start p-6 bg-white border border-zinc-200 rounded-xl shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-zinc-900 text-white">
                <MessageSquareText className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-900">AI Meeting Summaries</h3>
              <p className="mt-2 text-base leading-7 text-zinc-600">
                Get concise, accurate summaries of your meetings, highlighting critical discussion points and outcomes.
              </p>
            </div>
            <div className="group flex flex-col items-start p-6 bg-white border border-zinc-200 rounded-xl shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-zinc-900 text-white">
                <ListTodo className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-900">Action Item Tracking</h3>
              <p className="mt-2 text-base leading-7 text-zinc-600">
                Automatically identify and assign action items with due dates to ensure accountability.
              </p>
            </div>
            <div className="group flex flex-col items-start p-6 bg-white border border-zinc-200 rounded-xl shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-zinc-900 text-white">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-900">Workflow Automation</h3>
              <p className="mt-2 text-base leading-7 text-zinc-600">
                Integrate with your existing tools to automate follow-ups, notifications, and reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-zinc-100 py-24 sm:py-32">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Ready to streamline your meetings?
          </h2>
          <p className="mt-6 text-lg leading-8 text-zinc-600">
            Join thousands of teams who are already boosting productivity and accountability.
          </p>
          <div className="mt-10">
            <Link
              href="/dashboard"
              className="inline-flex items-center rounded-lg bg-zinc-900 px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-zinc-700 transition-colors"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 py-12 text-zinc-400 text-sm">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <p>&copy; {new Date().getFullYear()} Meeting Summary Action Tracker AI. All rights reserved.</p>
          <p className="mt-2">
            Built by <span className="text-zinc-200 font-semibold">NEXUS REPAIR</span> for demo purposes.
          </p>
        </div>
      </footer>
    </div>
  );
}