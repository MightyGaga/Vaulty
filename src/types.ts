export interface Account {
  id: string;
  website: string;
  username: string;
  password: string;
  createdAt: number;
}

export type ThemeColor = 'indigo' | 'emerald' | 'rose' | 'amber' | 'slate' | 'violet';

export interface ThemeConfig {
  name: ThemeColor;
  primary: string;
  bg: string;
  accent: string;
}

export const THEMES: Record<ThemeColor, ThemeConfig> = {
  indigo: { name: 'indigo', primary: 'bg-indigo-600', bg: 'bg-indigo-50', accent: 'text-indigo-600' },
  emerald: { name: 'emerald', primary: 'bg-emerald-600', bg: 'bg-emerald-50', accent: 'text-emerald-600' },
  rose: { name: 'rose', primary: 'bg-rose-600', bg: 'bg-rose-50', accent: 'text-rose-600' },
  amber: { name: 'amber', primary: 'bg-amber-600', bg: 'bg-amber-50', accent: 'text-amber-600' },
  slate: { name: 'slate', primary: 'bg-slate-800', bg: 'bg-slate-50', accent: 'text-slate-800' },
  violet: { name: 'violet', primary: 'bg-violet-600', bg: 'bg-violet-50', accent: 'text-violet-600' },
};
