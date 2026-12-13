/** The one graphic mark of the site: a small eight-armed star. Marks the current item. */
export default function Star({size = 12, className = ''}: {size?: number; className?: string}) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M12 0l2.1 7.5L21 3l-4.5 6.9L24 12l-7.5 2.1L21 21l-6.9-4.5L12 24l-2.1-7.5L3 21l4.5-6.9L0 12l7.5-2.1L3 3l6.9 4.5z"/>
  </svg>
}
