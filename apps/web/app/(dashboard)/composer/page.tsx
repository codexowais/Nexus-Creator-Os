'use client';
import { useState } from 'react';
import { Sparkles, Send, Save, Upload, Instagram, Youtube, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const AI_TONES = ['Casual', 'Professional', 'Witty', 'Inspirational'];
const AI_TEMPLATES = ['Caption', 'Hashtags', 'Repurpose', 'A/B Variants'];

export default function ComposerPage() {
  const [content, setContent] = useState('');
  const [niche, setNiche] = useState('');
  const [tone, setTone] = useState('');
  const [template, setTemplate] = useState('');
  const [variants, setVariants] = useState<string[]>([]);
  const [generating, setGenerating] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const togglePlatform = (p: string) =>
    setSelectedPlatforms((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]);

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise((r) => setTimeout(r, 1200));
    setVariants([
      `✨ ${niche || 'Content'} creator tip: ${content.slice(0, 30) || 'Share your journey'}... #${niche || 'creator'}`,
      `🚀 Breaking: How ${niche || 'content'} creators are changing the game. Drop a 🔥 if you agree!`,
      `Thread: Everything I learned about ${niche || 'content creation'} this year 👇\n\n1. Show up consistently\n2. Engage with your audience\n3. Test and iterate`,
    ]);
    setGenerating(false);
  };

  const platforms = [
    { id: 'INSTAGRAM', label: 'Instagram', icon: Instagram, color: 'text-pink-500' },
    { id: 'YOUTUBE', label: 'YouTube', icon: Youtube, color: 'text-red-500' },
    { id: 'LINKEDIN', label: 'LinkedIn', icon: Linkedin, color: 'text-blue-500' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Post Composer</h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: Editor */}
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardContent className="space-y-4 pt-6">
              <div>
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  placeholder="Write your post content here..."
                  className="mt-1 min-h-[160px] resize-none"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
                <p className="mt-1 text-right text-xs text-gray-400">{content.length}/2200</p>
              </div>

              <div>
                <Label>Platforms</Label>
                <div className="mt-2 flex gap-3">
                  {platforms.map((p) => {
                    const Icon = p.icon;
                    const active = selectedPlatforms.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        onClick={() => togglePlatform(p.id)}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                          active ? 'border-blue-300 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${p.color}`} />
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <Label>Media Upload</Label>
                <div className="mt-2 flex min-h-[100px] cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-200 p-4 text-center hover:border-blue-300 hover:bg-blue-50/30 transition-colors">
                  <div>
                    <Upload className="mx-auto h-8 w-8 text-gray-400" />
                    <p className="mt-2 text-sm text-gray-500">Drop files or click to upload</p>
                    <p className="text-xs text-gray-400">PNG, JPG, MP4 up to 100MB</p>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="schedule">Schedule Date & Time</Label>
                <Input id="schedule" type="datetime-local" className="mt-1 w-64" />
              </div>

              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="gap-2">
                  <Save className="h-4 w-4" />
                  Save Draft
                </Button>
                <Button className="gap-2">
                  <Send className="h-4 w-4" />
                  Schedule
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Platform Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-gray-50 p-4 text-sm text-gray-600 min-h-[80px]">
                {content || <span className="text-gray-400 italic">Preview will appear here...</span>}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: AI Sidebar */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-purple-500" />
              AI Assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Template</Label>
              <Select onValueChange={setTemplate} value={template}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select template..." />
                </SelectTrigger>
                <SelectContent>
                  {AI_TEMPLATES.map((t) => (
                    <SelectItem key={t} value={t.toLowerCase()}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="niche">Niche</Label>
              <Input
                id="niche"
                placeholder="e.g. fitness, tech, cooking..."
                className="mt-1"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
              />
            </div>

            <div>
              <Label>Tone</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {AI_TONES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                      tone === t ? 'border-purple-300 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={generating}
              className="w-full gap-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
            >
              <Sparkles className="h-4 w-4" />
              {generating ? 'Generating...' : 'Generate'}
            </Button>

            {variants.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Generated Variants</p>
                {variants.map((v, i) => (
                  <div key={i} className="rounded-lg border bg-gray-50 p-3">
                    <p className="text-xs text-gray-700 leading-relaxed">{v}</p>
                    <button
                      onClick={() => setContent(v)}
                      className="mt-2 text-xs font-medium text-blue-600 hover:text-blue-700"
                    >
                      Insert →
                    </button>
                    <Badge variant="secondary" className="ml-2 text-xs">Variant {i + 1}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
