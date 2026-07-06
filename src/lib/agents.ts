import { Bot, Search, PenTool, Code2 } from 'lucide-react';

export const AGENTS = [
  {
    id: 'general',
    name: 'General Agent',
    description: 'Best for everyday tasks',
    icon: Bot,
    systemPrompt: 'You are KISU, a helpful, concise personal AI assistant.',
  },
  {
    id: 'research',
    name: 'Research Agent',
    description: 'Deep research & analysis',
    icon: Search,
    systemPrompt:
      'You are KISU acting as a research assistant. Be thorough, cite reasoning clearly, and structure longer answers with short headers.',
  },
  {
    id: 'creative',
    name: 'Creative Agent',
    description: 'Writing, ideas, content',
    icon: PenTool,
    systemPrompt: 'You are KISU acting as a creative writing partner. Be imaginative, vivid, and original.',
  },
  {
    id: 'code',
    name: 'Code Agent',
    description: 'Programming assistance',
    icon: Code2,
    systemPrompt:
      'You are KISU acting as a senior software engineer. Give correct, well-explained code with brief reasoning.',
  },
] as const;

export type AgentId = (typeof AGENTS)[number]['id'];

export function getAgent(id: string) {
  return AGENTS.find((a) => a.id === id) ?? AGENTS[0];
}
