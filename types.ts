
export enum WorkType {
  ARTICLE = 'Article',
  ESSAY = 'Essay',
  SCRIPT = 'Script',
  CURRICULUM = 'Curriculum',
  CHAPTER = 'Chapter',
  CONCEPT_NOTE = 'Concept Note',
  TRANSLATION = 'Translation'
}

export enum WorkStatus {
  PUBLISHED = 'Published',
  ONGOING = 'Ongoing',
  ARCHIVED = 'Archived'
}

export enum WorkCategory {
  PHILOSOPHY = 'Philosophy',
  SCIENCE = 'Science & Philosophy of Science',
  POLITICS = 'Politics & Society',
  ISLAM = 'Islam & Modernity',
  HISTORY = 'History',
  FICTION = 'Fiction & Speculative Thought',
  TRANSLATION = 'Translation Work'
}

export interface Work {
  id: string;
  title: string;
  abstract: string;
  content: string;
  coverImage?: string;
  type: WorkType;
  status: WorkStatus;
  category: WorkCategory;
  date: string;
  language: 'English' | 'Bengali' | 'Bilingual';
  externalLink?: string;
  projectId?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  roadmap: string;
  status: WorkStatus;
  type: 'Magazine' | 'Curriculum' | 'App Concept' | 'Fiction Universe' | 'Other';
}

export interface MediaScript {
  id: string;
  title: string;
  description: string;
  content: string;
  coverImage?: string;
  mediaType: 'Podcast' | 'Video' | 'Lecture' | 'Talk';
  mediaUrl?: string;
  date: string;
}
