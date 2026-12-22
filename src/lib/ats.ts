const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'you', 'your', 'our', 'are', 'will',
  'this', 'that', 'have', 'has', 'into', 'using', 'use', 'years', 'year',
  'job', 'role', 'work', 'team', 'ability', 'strong', 'good', 'excellent',
]);

export function extractKeywords(text: string): string[] {
  const counts = new Map<string, number>();
  (text.toLowerCase().match(/[a-z][a-z+#.-]{1,}/g) ?? []).forEach((word) => {
    const normalized = word.replace(/[.,-]+$/g, '');
    if (normalized.length > 2 && !STOP_WORDS.has(normalized)) {
      counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
    }
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).slice(0, 30);
}

export function analyseMatch(resumeText: string, jobDescription: string) {
  const keywords = extractKeywords(jobDescription);
  const haystack = resumeText.toLowerCase();
  const matched = keywords.filter((word) => haystack.includes(word));
  const missing = keywords.filter((word) => !haystack.includes(word));
  return { keywords, matched, missing, score: keywords.length ? Math.round((matched.length / keywords.length) * 100) : 0 };
}
