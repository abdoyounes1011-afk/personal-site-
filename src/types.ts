export type HoverTheme = 'yellow' | 'orange' | 'baby-blue';

export interface GemTool {
  id: string;
  name: string;
  arabicTitle: string;
  arabicName?: string;
  role: string;
  arabicRole: string;
  url: string;
  hoverColor: HoverTheme;
  category: 'Comprehension' | 'Notes' | 'Visuals' | 'Video' | 'Clinical' | 'Data' | 'Exam' | 'Articles' | 'Memory' | 'Slides';
  badge: string;
  features: string[];
  arabicOverview: string;
  arabicBreakdown?: string[];
  whenToUse: string[];
  skillSlug: string;
  skillTitle: string;
  skillDescription: string;
  skillInstructions: string;
  skillQuickCommand: string;
  locked?: boolean;
}

export interface CourseFeedback {
  id: string;
  author: string;
  title: string;
  text: string;
  avatarBg: string;
  rating: number;
}

export interface Article {
  id: string;
  title: string;
  arabicTitle: string;
  category: string;
  readTime: string;
  summary: string;
  content: string[];
  featured?: boolean;
}
