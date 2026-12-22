import { useInView } from '../../hooks/useInView'

/**
 * Fades + slides its content in when scrolled into view.
 * Polymorphic via `as`; exposes `data-visible` so children can hook CSS onto it.
 *
 * @param {{
 *   as?: import('react').ElementType,
 *   delay?: number,
 *   className?: string,
 *   style?: import('react').CSSProperties,
 *   children?: import('react').ReactNode,
 *   [attr: string]: unknown,
 * }} props
 */
export default function Reveal({ as = 'div', delay = 0, className = '', style, children, ...rest }) {
  const Tag = as
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      data-visible={inView}
      style={delay ? { '--delay': `${delay}s`, ...style } : style}
      {...rest}
    >
      {children}
    </Tag>
  )
}
