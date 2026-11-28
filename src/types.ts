export type KnowledgeCategory =
  | 'Science'
  | 'Technology'
  | 'History'
  | 'Space'
  | 'Nature'
  | 'Inventions'
  | 'World';

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  'Science',
  'Technology',
  'History',
  'Space',
  'Nature',
  'Inventions',
  'World',
];

export type KnowledgeKind = 'daily' | 'fact' | 'trend';

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface KnowledgeItem {
  id: string;
  kind: KnowledgeKind;
  category: KnowledgeCategory;
  title: string;
  summary: string;
  details: string;
  imageUrl?: string;
  sourceLabel: string;
  sourceUrls?: GroundingSource[];
  readTime: string;
  audienceAngle?: string;
  creatorHook?: string;
  isGroundedLive?: boolean;
  createdAt: string;
}

export type ToolId = 'idea' | 'script' | 'title' | 'seo' | 'thumbnail' | 'videoPrompt';

export type SavedEntryType =
  | 'fact'
  | 'knowledge'
  | 'trend'
  | 'idea'
  | 'script'
  | 'title'
  | 'seo'
  | 'thumbnail'
  | 'prompt';

export interface SavedEntry {
  id: string;
  type: SavedEntryType;
  title: string;
  subtitle: string;
  copyText: string;
  payload: unknown;
  savedAt: string;
}

export interface IdeaItem {
  title: string;
  hook: string;
  angle: string;
  visualCue: string;
  estimatedDuration: string;
}

export interface ScriptResult {
  title: string;
  format: string;
  estimatedRuntime: string;
  hook: string;
  introduction: string;
  mainContent: Array<{
    beatTitle: string;
    spokenLine: string;
    visualDirection: string;
  }>;
  ending: string;
  callToAction: string;
}

export interface TitleItem {
  text: string;
  style: string;
  whyItWorks: string;
}

export interface SeoResult {
  description: string;
  keywords: string[];
  hashtags: string[];
  seoTags: string[];
  titleSuggestions: string[];
}

export interface ThumbnailConcept {
  conceptName: string;
  overlayText: string;
  visualElements: string[];
  layoutGuide: string;
  colorPalette: string;
  focalPosition: string;
}

export interface VideoPromptItem {
  sceneLabel: string;
  fullPrompt: string;
  cameraMovement: string;
  lightingAndMood: string;
  durationAndPacing: string;
}

export type NavTab = 'home' | 'explore' | 'ai-tools' | 'saved' | 'profile';

export type AppTheme = 'dark' | 'light';

export interface UserProfile {
  displayName: string;
  creatorNiche: string;
  preferredFormat: string;
}

export interface FeedbackEntry {
  id: string;
  rating: number;
  category: string;
  message: string;
  submittedAt: string;
}
