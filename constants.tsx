
import { Work, Project, WorkType, WorkStatus, WorkCategory, MediaScript } from './types';

export const INITIAL_WORKS: Work[] = [
  {
    id: '1',
    title: 'Epistemological Boundaries in Modern Science',
    abstract: 'An investigation into the limits of empirical observation and the role of metaphysical presuppositions in scientific revolution.',
    content: '<p>The nature of scientific inquiry has always been tethered to our philosophical frameworks...</p><p>As we examine the boundaries of knowledge, we must confront the reality that observation is never neutral. Every "fact" is filtered through a prism of structural assumptions.</p>',
    coverImage: 'https://images.unsplash.com/photo-1532012197367-e338101975ae?auto=format&fit=crop&q=80&w=1600',
    type: WorkType.ESSAY,
    status: WorkStatus.PUBLISHED,
    category: WorkCategory.SCIENCE,
    date: '2023-10-15',
    language: 'English'
  },
  {
    id: '2',
    title: 'ইবনে রুশদ ও যুক্তিবাদ (Ibn Rushd and Rationalism)',
    abstract: 'A rigorous translation and commentary on Averroes\' influence on Western Scholasticism and the contemporary Islamic response.',
    content: '<p>ইবনে রুশদ মধ্যযুগীয় দর্শনে এক অত্যন্ত প্রভাবশালী ব্যক্তিত্ব। তার চিন্তাধারা পশ্চিমের আধুনিক দর্শনের ভিত্তি গঠনে উল্লেখযোগ্য ভূমিকা রেখেছে...</p>',
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=1600',
    type: WorkType.TRANSLATION,
    status: WorkStatus.ONGOING,
    category: WorkCategory.TRANSLATION,
    date: '2024-01-20',
    language: 'Bengali'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'The Al-Ghazali Curriculum Project',
    description: 'A comprehensive educational framework integrating classical Islamic ethics with modern pedagogical techniques.',
    roadmap: 'Phase 1: Foundations (Complete). Phase 2: Implementation (In Progress). Phase 3: Global Review.',
    status: WorkStatus.ONGOING,
    type: 'Curriculum'
  }
];

export const INITIAL_SCRIPTS: MediaScript[] = [
  {
    id: 's1',
    title: 'Crisis of Meaning: A Dialogue',
    description: 'Podcast recording exploring the paradox of abundance in the digital age.',
    content: '<p><strong>Show Notes:</strong> In this episode, we discuss how technological connection often leads to ontological isolation.</p><ul><li>00:00 - Introduction</li><li>05:30 - The Digital Void</li><li>15:00 - Reclaiming Attention</li></ul>',
    coverImage: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=1600',
    mediaType: 'Podcast',
    mediaUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    date: '2023-11-05'
  },
  {
    id: 's2',
    title: 'The Architecture of Sacred Space',
    description: 'Video essay analyzing the geometric principles of Ottoman architecture.',
    content: '<p>Visual analysis of the Blue Mosque and its relationship to the concept of Tawhid (Unity).</p>',
    coverImage: 'https://images.unsplash.com/photo-1548625361-12e616112526?auto=format&fit=crop&q=80&w=1600',
    mediaType: 'Video',
    mediaUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?si=Sc_K2hM8qgqXj', // Example Embed
    date: '2024-02-14'
  }
];
