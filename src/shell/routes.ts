/** Every page of the site, which surface it sits on, and what the header links to. */
export type Surface = 'black' | 'white'

export const nav = [
  {label: 'Work', to: '/work'},
  {label: 'Archive', to: '/archive'},
  {label: 'About', to: '/about'},
  {label: 'Contact', to: '/contact'},
] as const

/** Case studies on side A, in setlist order. Old ids still resolve. */
export const sideA = [
  {slug: 'making-waves', name: 'Making Waves', oldIds: [] as string[]},
  {slug: 'the-voyage', name: 'The Voyage', oldIds: ['movie-festival']},
  {slug: 'thinkwise', name: 'ThinkWise', oldIds: ['misinformation']},
] as const

export const blackPaths = ['/', '/work', '/archive', '/about', '/contact']

export function surfaceFor(pathname: string): Surface {
  return blackPaths.includes(pathname) ? 'black' : 'white'
}

/** Which header item is current for a path: /work/thinkwise belongs to Work. */
export function sectionFor(pathname: string): string | null {
  if (pathname.startsWith('/work') || pathname === '/lab' || pathname === '/bus-stop') return '/work'
  const hit = nav.find(n => pathname === n.to)
  return hit ? hit.to : null
}
