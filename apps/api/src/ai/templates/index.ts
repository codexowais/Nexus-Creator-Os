export function buildPrompt(
  templateName: string,
  niche: string,
  tone: string,
  content?: string,
): string {
  const toneDescriptions: Record<string, string> = {
    casual: 'friendly and conversational',
    professional: 'formal and authoritative',
    witty: 'humorous and clever',
    inspirational: 'motivational and uplifting',
  };

  const toneDesc = toneDescriptions[tone] ?? 'engaging';

  switch (templateName) {
    case 'caption':
      return `Write 3 social media captions for a ${niche} content creator. Tone: ${toneDesc}. ${content ? `Context: ${content}` : ''} Format: one caption per paragraph, include relevant emojis and hashtags.`;

    case 'hashtag':
      return `Generate 3 sets of 10-15 optimized hashtags for a ${niche} creator. Tone: ${toneDesc}. ${content ? `Post context: ${content}` : ''} Format: each set on a new paragraph, hashtags separated by spaces.`;

    case 'repurpose':
      return `Repurpose this content for 3 different platforms (Instagram, LinkedIn, Twitter/X): "${content ?? `${niche} content`}". Make each version platform-appropriate with tone: ${toneDesc}.`;

    case 'ab-variant':
      return `Create 3 A/B test variants for this ${niche} post: "${content ?? 'engaging content'}". Tone: ${toneDesc}. Each variant should have a different hook or call-to-action.`;

    default:
      return `Create 3 content variants for a ${niche} creator with tone: ${toneDesc}.`;
  }
}
