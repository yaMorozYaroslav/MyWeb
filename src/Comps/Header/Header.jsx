import React from 'react'
import { Container, First, Text, FontIcon, Second } from './Header.styled.js'
import { faGear } from '@fortawesome/free-solid-svg-icons'

export const Header = () => {
  const clouds = new URL('/header/clouds.jpg', import.meta.url).href
  const [hidden, setHidden] = React.useState(false)

  React.useEffect(() => {
    let previous = Math.max(0, window.scrollY)
    let frame = 0
    const update = () => {
      frame = 0
      const next = Math.max(0, window.scrollY)
      if (next <= 80) {
        setHidden(false)
        previous = next
      } else if (Math.abs(next - previous) >= 6) {
        setHidden(next > previous)
        previous = next
      }
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const onFocus = (event) => {
      if (event.target instanceof Element && event.target.closest('header, nav[aria-label="Primary navigation"]')) {
        setHidden(false)
        previous = Math.max(0, window.scrollY)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('focusin', onFocus)
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('focusin', onFocus)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <Container data-testid="container" data-header-hidden={hidden ? 'true' : 'false'}>
      <First data-testid="first">
        <Text>Development</Text>
        <FontIcon icon={faGear} aria-hidden="true" />
      </First>
      <Second src={clouds} alt="" data-testid="second" />
    </Container>
  )
}
