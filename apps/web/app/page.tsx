import Link from 'next/link';
import { ArrowRight, Sparkles, Calendar, BarChart2, Users, Zap, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Sparkles,
    title: 'AI Content Generation',
    description: 'Generate captions, hashtags, and repurposed content with GPT-4 in seconds.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: Calendar,
    title: 'Cross-Platform Scheduler',
    description: 'Plan and schedule posts across Instagram, YouTube, and LinkedIn from one place.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: BarChart2,
    title: 'Unified Analytics',
    description: 'Track reach, engagement, and follower growth across all platforms in real-time.',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Invite your team, assign roles, and collaborate on content seamlessly.',
    color: 'bg-orange-100 text-orange-600',
  },
];

const steps = [
  { step: '01', title: 'Connect', desc: 'Link your Instagram, YouTube, and LinkedIn accounts in minutes.' },
  { step: '02', title: 'Create', desc: 'Use AI to generate content and schedule posts across all platforms.' },
  { step: '03', title: 'Grow', desc: 'Analyze performance data and double down on what works.' },
];

const platformLogos = [
  { name: 'Instagram', color: 'text-pink-500', bg: 'bg-pink-50', letter: 'IG' },
  { name: 'YouTube', color: 'text-red-500', bg: 'bg-red-50', letter: 'YT' },
  { name: 'LinkedIn', color: 'text-blue-600', bg: 'bg-blue-50', letter: 'LI' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">Nexus Creator OS</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-600">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 pb-20 pt-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djZoLTZ2LTZoNnptMC0xMHY2aC02di02aDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            AI-Powered Content Platform
          </div>
          <h1 className="mt-6 text-5xl font-extrabold text-white sm:text-6xl lg:text-7xl">
            Your Content{' '}
            <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              Command Center
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Centralize your content operations across Instagram, YouTube, and LinkedIn.
            Plan, create with AI, schedule, and analyze — all from one beautiful platform.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="gap-2 bg-white text-blue-600 hover:bg-white/90 shadow-lg">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="gap-2 border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm">
                View Demo
              </Button>
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-white/60">
            {['Free 14-day trial', 'No credit card required', 'Cancel anytime'].map((t) => (
              <span key={t} className="flex items-center gap-1">
                <Check className="h-3.5 w-3.5 text-green-300" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Platform logos bar */}
      <section className="border-b bg-gray-50 py-8">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm font-medium text-gray-500">Publish everywhere from one place</p>
          <div className="mt-6 flex items-center justify-center gap-8">
            {platformLogos.map((p) => (
              <div key={p.name} className="flex items-center gap-2">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${p.bg}`}>
                  <span className={`text-xs font-bold ${p.color}`}>{p.letter}</span>
                </div>
                <span className="text-sm font-medium text-gray-600">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Everything you need to scale your content
            </h2>
            <p className="mt-4 text-gray-500">
              Built for creators who are serious about growing their audience
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Card key={f.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className={`inline-flex rounded-xl p-3 ${f.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-semibold text-gray-900">{f.title}</h3>
                    <p className="mt-2 text-sm text-gray-500">{f.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mt-4 text-gray-500">Get started in minutes, not months</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="absolute left-1/2 top-6 hidden h-0.5 w-full -translate-y-1/2 bg-gradient-to-r from-blue-200 to-purple-200 sm:block" />
                )}
                <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-sm font-bold text-white shadow-lg">
                  {s.step}
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to take control of your content?</h2>
          <p className="mt-4 text-white/80">
            Join thousands of creators who use Nexus to grow their audience
          </p>
          <Link href="/register">
            <Button size="lg" className="mt-8 gap-2 bg-white text-blue-600 hover:bg-white/90 shadow-lg">
              Start for Free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                <Zap className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-bold text-gray-800">Nexus Creator OS</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="#" className="hover:text-gray-800">Privacy</Link>
              <Link href="#" className="hover:text-gray-800">Terms</Link>
              <Link href="#" className="hover:text-gray-800">Docs</Link>
              <Link href="#" className="hover:text-gray-800">Blog</Link>
            </div>
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} Nexus Creator OS. MIT License.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
