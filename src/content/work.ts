/**
 * The setlist: every project on the site, in order. Side A are full case studies,
 * side B are shorter pages. Lines are plain statements of what the project is.
 */
/** fit 'contain' sits a logo on a plain panel (bg) instead of cropping it; ratio is the floating card's shape. */
export type Cover = {kind: 'image'; src: string; alt: string; fit?: 'cover' | 'contain'; bg?: 'white' | 'black'; ratio?: string; scale?: number} | {kind: 'poster'; lines: string[]; bg: string; ink: string; accent: string}

export type WorkItem = {
  to: string
  name: string
  side: 'A' | 'B'
  line: string
  discipline: string
  role?: string  // shown only where the role is confirmed
  cover: Cover
}

export const work: WorkItem[] = [
  {to: '/work/making-waves', name: 'Making Waves', side: 'A',
    line: 'A wearable that starts a friendship with a wave.',
    discipline: 'Research, physical computing', role: 'Team lead',
    cover: {kind: 'image', src: 'making-waves/board.webp', alt: 'The Making Waves circuit board with its display and button', ratio: '1 / 1'}},
  {to: '/work/the-voyage', name: 'The Voyage', side: 'A',
    line: 'A film festival identity, from wordmark to mobile app.',
    discipline: 'Brand identity, UI', role: 'Solo',
    cover: {kind: 'image', src: 'the-voyage/logo-white.webp', alt: 'The Voyage Film Festival logo', fit: 'contain', bg: 'black'}},
  {to: '/work/thinkwise', name: 'ThinkWise', side: 'A',
    line: 'A media literacy app that teaches judgement, not verdicts.',
    discipline: 'UX research, UI', role: 'Solo',
    cover: {kind: 'poster', lines: ['Pause.', 'Question.', 'Learn.'], bg: '#020B85', ink: '#ffffff', accent: '#00EEE2'}},
  {to: '/bus-stop', name: 'Bus Stop Satisfaction', side: 'B',
    line: 'What makes a bus stop feel safe enough to wait at. 424 survey responses.',
    discipline: 'Field research',
    cover: {kind: 'image', src: 'bus-stop/observation-1.webp', alt: 'A bus shelter at night'}},
  {to: '/lab', name: 'Prototyping Lab', side: 'B',
    line: 'Six ways of making, from circuits to film.',
    discipline: 'Physical prototyping',
    cover: {kind: 'image', src: 'prototype-gallery/laser-parts.webp', alt: 'Laser-cut cardboard parts laid out before assembly', ratio: '3 / 2'}},
  {to: '/archive', name: 'Graphic Archive', side: 'B',
    line: 'Posters, band identities and characters, kept like a record shop.',
    discipline: 'Visual design',
    cover: {kind: 'image', src: 'graphic-archive/kkanmaneul-logo.webp', alt: 'The Kkanmaneul logo', ratio: '1 / 1', scale: 0.72}},
]
