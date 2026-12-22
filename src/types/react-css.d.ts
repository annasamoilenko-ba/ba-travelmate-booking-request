// Allow CSS custom properties (e.g. style={{ '--i': 2 }}) in React's style prop.
import 'react'

declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined
  }
}
