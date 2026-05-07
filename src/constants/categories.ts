import { TipCategoryMeta } from '../types';

export const TipCategories: TipCategoryMeta[] = [
  { id: 'diet', label: '饮食调理', icon: '🥬', color: '#E8A87C' },
  { id: 'exercise', label: '运动保健', icon: '🧘', color: '#8FB8A0' },
  { id: 'lifestyle', label: '生活习惯', icon: '🌿', color: '#A8B8D4' },
  { id: 'prevention', label: '预防措施', icon: '🛡️', color: '#D4A574' },
  { id: 'knowledge', label: '科普知识', icon: '📖', color: '#C4A8D4' },
  { id: 'symptom', label: '症状缓解', icon: '💆', color: '#D4A8A8' },
];

export const CategoryMap = Object.fromEntries(
  TipCategories.map((c) => [c.id, c])
) as Record<string, TipCategoryMeta>;
