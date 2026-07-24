/** Metadata for LiteLLM model aliases (helm-v2 picker + /api/models). */
export const GROUP_ORDER = [
  'openrouter_paid',
  'openrouter_free',
  'ollama',
  'claude_alias',
  'other',
];

export const GROUP_LABELS = {
  openrouter_paid: 'OpenRouter — payant',
  openrouter_free: 'OpenRouter — gratuit',
  ollama: 'Ollama Cloud',
  claude_alias: 'Alias menu Claude Code',
  other: 'Autres',
};

/** @type {Record<string, { label?: string, group: string, hint: string, profile?: string, thinking?: string, sort?: number }>} */
export const MODEL_META = {
  'or-kimi-k3': {
    group: 'openrouter_paid',
    hint: 'Top qualité coding',
    profile: 'top',
    thinking: 'optional',
    sort: 10,
  },
  'or-deepseek-v4-pro': {
    group: 'openrouter_paid',
    hint: 'Meilleur rapport qualité/prix',
    profile: 'value',
    thinking: 'optional',
    sort: 20,
  },
  'or-deepseek-v4-flash': {
    group: 'openrouter_paid',
    hint: 'Le plus rapide',
    profile: 'fast',
    thinking: 'light',
    sort: 30,
  },
  'or-kimi-k2.7-code': {
    group: 'openrouter_paid',
    hint: 'Spécialisé code',
    profile: 'code',
    sort: 40,
  },
  'or-kimi-k2.6': {
    group: 'openrouter_paid',
    hint: 'Agentic / long horizon',
    profile: 'agent',
    sort: 50,
  },
  'or-glm-5.2': {
    group: 'openrouter_paid',
    hint: 'Planification profonde',
    profile: 'planning',
    thinking: 'strong',
    sort: 60,
  },
  'or-glm-4.7-flash': {
    group: 'openrouter_paid',
    hint: 'GLM léger et rapide',
    profile: 'light',
    sort: 70,
  },
  'or-qwen-coder': {
    group: 'openrouter_free',
    hint: 'Gratuit · code',
    profile: 'free',
    sort: 110,
  },
  'or-qwen': {
    group: 'openrouter_free',
    hint: 'Gratuit · instruct 80B',
    profile: 'free',
    sort: 120,
  },
  'or-deepseek': {
    group: 'openrouter_free',
    hint: 'Gratuit · HY3',
    profile: 'free',
    sort: 130,
  },
  'or-gemini': {
    group: 'openrouter_free',
    hint: 'Gratuit · Gemma 4',
    profile: 'free',
    sort: 140,
  },
  'or-llama': {
    group: 'openrouter_free',
    hint: 'Gratuit · Llama 3.3 70B',
    profile: 'free',
    sort: 150,
  },
  'minimax-m3': {
    group: 'ollama',
    hint: 'Ollama Cloud · premium',
    profile: 'ollama',
    sort: 210,
  },
  'minimax-m2.5': {
    group: 'ollama',
    hint: 'Ollama Cloud',
    profile: 'ollama',
    sort: 220,
  },
  'nemotron-30b': {
    group: 'ollama',
    hint: 'Ollama · rapide',
    profile: 'fast',
    sort: 230,
  },
  'gpt-oss-20b': {
    group: 'ollama',
    hint: 'Ollama · léger',
    profile: 'light',
    sort: 240,
  },
  'claude-haiku-4-5-20251001': {
    label: 'Haiku (menu) → Kimi K3',
    group: 'claude_alias',
    hint: 'Sélection menu Haiku Claude Code',
    profile: 'menu',
    sort: 310,
  },
  'claude-3-5-haiku-20241022': {
    label: 'Haiku legacy → Kimi K3',
    group: 'claude_alias',
    hint: 'Alias Haiku → Kimi K3',
    profile: 'menu',
    sort: 320,
  },
  'claude-3-5-haiku-latest': {
    label: 'Haiku latest → Kimi K3',
    group: 'claude_alias',
    hint: 'Alias Haiku → Kimi K3',
    profile: 'menu',
    sort: 330,
  },
  'claude-3-5-sonnet-20241022': {
    label: 'Sonnet alias → MiniMax M3',
    group: 'claude_alias',
    hint: 'Alias Sonnet → Ollama',
    profile: 'menu',
    sort: 340,
  },
  'claude-ollama': {
    group: 'claude_alias',
    hint: '→ GPT-OSS 20B',
    sort: 350,
  },
  'claude-ollama-fast': {
    group: 'claude_alias',
    hint: '→ Nemotron 30B',
    profile: 'fast',
    sort: 360,
  },
  'claude-minimax-m3': {
    group: 'claude_alias',
    hint: '→ MiniMax M3',
    sort: 370,
  },
  'claude-or-qwen-coder': {
    group: 'claude_alias',
    hint: '→ Qwen Coder free',
    profile: 'free',
    sort: 380,
  },
};

export function inferGroup(id) {
  const s = String(id || '');
  if (s.startsWith('or-')) {
    return s.includes('free') || ['or-qwen', 'or-deepseek', 'or-gemini', 'or-llama'].includes(s)
      ? 'openrouter_free'
      : 'openrouter_paid';
  }
  if (s.startsWith('claude-')) return 'claude_alias';
  if (['minimax-m3', 'minimax-m2.5', 'nemotron-30b', 'gpt-oss-20b'].includes(s)) return 'ollama';
  return 'other';
}

export function decorateModelEntry({ id, label }) {
  const meta = MODEL_META[id] || {};
  const group = meta.group || inferGroup(id);
  const human = meta.label || label || id;
  const hintParts = [meta.hint, meta.thinking ? `thinking: ${meta.thinking}` : null].filter(Boolean);
  return {
    id,
    label: human,
    group,
    groupLabel: GROUP_LABELS[group] || GROUP_LABELS.other,
    hint: hintParts.join(' · ') || id,
    profile: meta.profile || null,
    thinking: meta.thinking || null,
    sort: meta.sort ?? 900,
  };
}

export function sortModels(models) {
  const groupRank = Object.fromEntries(GROUP_ORDER.map((g, i) => [g, i]));
  return [...models].sort((a, b) => {
    const ga = groupRank[a.group] ?? 99;
    const gb = groupRank[b.group] ?? 99;
    if (ga !== gb) return ga - gb;
    return (a.sort ?? 999) - (b.sort ?? 999) || String(a.label).localeCompare(String(b.label));
  });
}
